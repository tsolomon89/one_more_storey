import crypto from 'node:crypto';
import { and, eq } from 'drizzle-orm';
import type { AppDatabase, DbOrTx } from '@/db';
import {
  accounts,
  ownedItems,
  pointLedger,
  roomLayouts,
  roomUnlocks,
} from '@/db/schema';
import {
  PROTECTED_LIVING_ROOM_SLOT_ID,
  isItemCompatibleWithSlot,
  isValidRoomId,
  quoteShopItem,
  validateLayoutMutation,
  type RoomId,
} from '@/domain';
import { stablePayloadHash } from '@/server/auth';
import {
  findRoomSlot,
  getAllCatalogueItems,
  getCatalogueItemById,
  getRoomSlotsForRoom,
  getStarterLayoutForRoom,
  toDomainCatalogueItemSpec,
  toDomainSlotSpec,
} from './catalogue-adapter';
import { ServiceError } from './errors';
import { executeIdempotent, withReaderLock } from './lock';
import { computeReaderWallet } from './reader-state';
import { getFamilySettings } from './settings';

/**
 * Loads live decorating context for a room: slots, current layout & revision, wallet balance,
 * and every compatible item with live price, ownership, shortfall, and collections.
 */
export async function getRoomDecoratingContext(
  db: DbOrTx,
  readerId: string,
  rawRoomId: string,
) {
  if (!isValidRoomId(rawRoomId)) {
    throw new ServiceError(404, 'INVALID_ROOM', `Unknown room "${rawRoomId}".`);
  }
  const roomId: RoomId = rawRoomId;

  const [reader] = await db
    .select({ id: accounts.id, familyId: accounts.familyId })
    .from(accounts)
    .where(eq(accounts.id, readerId))
    .limit(1);
  if (!reader) throw new ServiceError(404, 'READER_NOT_FOUND', 'Reader not found.');

  const [familyCfg, wallet, unlockRows, layoutRows, ownedRows] = await Promise.all([
    getFamilySettings(db, reader.familyId),
    computeReaderWallet(db, readerId),
    db
      .select()
      .from(roomUnlocks)
      .where(and(eq(roomUnlocks.readerId, readerId), eq(roomUnlocks.roomId, roomId)))
      .limit(1),
    db
      .select()
      .from(roomLayouts)
      .where(and(eq(roomLayouts.readerId, readerId), eq(roomLayouts.roomId, roomId)))
      .limit(1),
    db
      .select({ itemId: ownedItems.itemId })
      .from(ownedItems)
      .where(eq(ownedItems.readerId, readerId)),
  ]);

  const isOpen = unlockRows.length > 0;
  const ownedSet = new Set(ownedRows.map((o) => o.itemId));
  const layoutRow = layoutRows[0];
  const equipped = layoutRow?.equippedJson ?? getStarterLayoutForRoom(roomId);
  const revision = layoutRow?.revision ?? 1;

  const slots = getRoomSlotsForRoom(roomId);
  const allItems = getAllCatalogueItems();

  const slotsWithOptions = slots.map((slot) => {
    const domainSlot = toDomainSlotSpec(slot);
    const compatibleItems = slot.editable && !slot.protected
      ? allItems
          .filter((item) => isItemCompatibleWithSlot(toDomainCatalogueItemSpec(item), roomId, domainSlot))
          .map((item) => {
            const isFreeStarter = item.starter || item.freeStarterAlt;
            const isOwned = ownedSet.has(item.id) || isFreeStarter;
            const quote = quoteShopItem({
              itemId: item.id,
              category: item.category,
              tier: item.tier,
              isFreeStarter,
              isOwned,
              availablePoints: wallet.availablePoints,
              settings: familyCfg.settings,
            });
            return {
              id: item.id,
              assetId: item.assetId,
              name: item.name,
              ariaLabel: item.ariaLabel,
              category: item.category,
              tier: item.tier,
              collections: item.collections,
              nativeRoomId: item.nativeRoomId,
              crossRoomCompatible: item.crossRoomCompatible,
              isEquipped: equipped[slot.slotId] === item.id,
              ...quote,
            };
          })
      : [];

    return {
      slotId: slot.slotId,
      label: slot.label,
      slotType: slot.slotType,
      editable: slot.editable,
      protected: Boolean(slot.protected),
      equippedItemId: equipped[slot.slotId] ?? null,
      options: compatibleItems,
    };
  });

  return {
    roomId,
    open: isOpen,
    revision,
    equipped,
    wallet,
    settingsRevision: familyCfg.revision,
    slots: slotsWithOptions,
  };
}

export interface MutateRoomLayoutInput {
  roomId: string;
  slotId: string;
  itemId: string;
  expectedRevision: number;
  intent: 'equip' | 'buy-and-equip';
  expectedPrice?: number;
  operationId?: string | null;
}

export interface MutateRoomLayoutResult {
  replayed: boolean;
  roomId: RoomId;
  slotId: string;
  itemId: string;
  equipped: Record<string, string>;
  revision: number;
  purchased: boolean;
  cost: number;
  wallet: { lifetimePoints: number; availablePoints: number };
  ownedItemIds: string[];
}

/**
 * Atomic shop purchase + equip (or free swap) in a single serialised transaction:
 * - Verifies room open, layout revision (409 STALE_REVISION), slot editable/unprotected,
 *   item compatibility, live price match (409 STALE_QUOTE), already-owned guard (409 ALREADY_OWNED),
 *   and sufficient balance (400 INSUFFICIENT_POINTS).
 * - Debits available points ONLY (never lifetime points), inserts owned_items, and bumps room layout revision.
 */
export async function mutateRoomLayout(
  db: AppDatabase,
  readerId: string,
  input: MutateRoomLayoutInput,
): Promise<MutateRoomLayoutResult> {
  if (!isValidRoomId(input.roomId)) {
    throw new ServiceError(404, 'INVALID_ROOM', `Unknown room "${input.roomId}".`);
  }
  const roomId: RoomId = input.roomId;

  return withReaderLock(db, readerId, async (tx) => {
    const idemp = await executeIdempotent<Omit<MutateRoomLayoutResult, 'replayed'>>(tx, {
      actorId: readerId,
      operationId: input.operationId,
      action: 'house.layout.mutate',
      payload: {
        roomId,
        slotId: input.slotId,
        itemId: input.itemId,
        expectedRevision: input.expectedRevision,
        intent: input.intent,
        expectedPrice: input.expectedPrice ?? null,
      },
      execute: async () => {
        if (
          input.slotId === PROTECTED_LIVING_ROOM_SLOT_ID ||
          (roomId === 'living-room' && input.slotId === 'bookshelf')
        ) {
          throw new ServiceError(
            403,
            'SLOT_PROTECTED',
            'The Living Room bookshelf is permanent and cannot be removed or covered.',
          );
        }

        const [reader] = await tx
          .select({ id: accounts.id, familyId: accounts.familyId })
          .from(accounts)
          .where(eq(accounts.id, readerId))
          .limit(1);
        if (!reader) {
          throw new ServiceError(404, 'READER_NOT_FOUND', 'Reader not found.');
        }

        const [familyCfg, wallet, unlockRows, layoutRows, ownedRows] = await Promise.all([
          getFamilySettings(tx, reader.familyId),
          computeReaderWallet(tx, readerId),
          tx
            .select()
            .from(roomUnlocks)
            .where(and(eq(roomUnlocks.readerId, readerId), eq(roomUnlocks.roomId, roomId)))
            .limit(1),
          tx
            .select()
            .from(roomLayouts)
            .where(and(eq(roomLayouts.readerId, readerId), eq(roomLayouts.roomId, roomId)))
            .limit(1),
          tx
            .select({ itemId: ownedItems.itemId })
            .from(ownedItems)
            .where(eq(ownedItems.readerId, readerId)),
        ]);

        const isRoomOpen = unlockRows.length > 0;
        const ownedSet = new Set(ownedRows.map((o) => o.itemId));
        const layoutRow = layoutRows[0];
        const currentRevision = layoutRow?.revision ?? 1;
        const currentEquipped = { ...(layoutRow?.equippedJson ?? getStarterLayoutForRoom(roomId)) };

        const slot = findRoomSlot(roomId, input.slotId);
        const item = getCatalogueItemById(input.itemId);

        const decision = validateLayoutMutation({
          roomId,
          slotId: slot?.slotId ?? input.slotId,
          item: item ? toDomainCatalogueItemSpec(item) : null,
          slot: slot ? toDomainSlotSpec(slot) : null,
          isRoomOpen,
          isOwned: item ? ownedSet.has(item.id) : false,
          availablePoints: wallet.availablePoints,
          currentRevision,
          expectedRevision: input.expectedRevision,
          intent: input.intent,
          expectedPrice: input.expectedPrice,
          settings: familyCfg.settings,
        });

        if (!decision.ok) {
          const statusByCode: Record<typeof decision.code, number> = {
            ROOM_LOCKED: 403,
            SLOT_PROTECTED: 403,
            SLOT_NOT_FOUND: 400,
            ITEM_INCOMPATIBLE: 400,
            STALE_REVISION: 409,
            STALE_QUOTE: 409,
            ALREADY_OWNED: 409,
            INSUFFICIENT_POINTS: 400,
          };
          throw new ServiceError(statusByCode[decision.code], decision.code, decision.message, {
            ...(decision.currentRevision !== undefined
              ? { currentRevision: decision.currentRevision, currentEquipped }
              : {}),
            ...(decision.livePrice !== undefined ? { livePrice: decision.livePrice } : {}),
            ...(decision.shortfall !== undefined
              ? { shortfall: decision.shortfall, availablePoints: wallet.availablePoints }
              : {}),
          });
        }

        const now = new Date();
        const canonicalSlotId = slot!.slotId;
        const canonicalItemId = item!.id;

        if (decision.requiresPurchase) {
          const ledgerId = crypto.randomUUID();
          const effectiveOpId =
            input.operationId?.trim() || `purchase:${roomId}:${canonicalItemId}:${now.getTime()}`;

          await tx.insert(pointLedger).values({
            id: ledgerId,
            readerId,
            deltaLifetime: 0,
            deltaAvailable: -decision.cost,
            reason: 'shop_purchase',
            referenceId: canonicalItemId,
            operationId: effectiveOpId,
            payloadHash: stablePayloadHash({
              roomId,
              slotId: canonicalSlotId,
              itemId: canonicalItemId,
              cost: decision.cost,
            }),
            createdAt: now,
          });

          await tx.insert(ownedItems).values({
            id: crypto.randomUUID(),
            readerId,
            itemId: canonicalItemId,
            source: 'purchase',
            purchaseLedgerId: ledgerId,
            acquiredAt: now,
          });
          ownedSet.add(canonicalItemId);
        } else if (!ownedSet.has(canonicalItemId) && (item!.starter || item!.freeStarterAlt)) {
          await tx
            .insert(ownedItems)
            .values({
              id: crypto.randomUUID(),
              readerId,
              itemId: canonicalItemId,
              source: 'starter',
              acquiredAt: now,
            })
            .onConflictDoNothing();
          ownedSet.add(canonicalItemId);
        }

        // Keep canonical slot key aligned cleanly across legacy floor/flooring aliases
        if (canonicalSlotId === 'floor' && 'flooring' in currentEquipped) {
          delete currentEquipped.flooring;
        } else if (canonicalSlotId === 'flooring' && 'floor' in currentEquipped) {
          delete currentEquipped.floor;
        }
        currentEquipped[canonicalSlotId] = canonicalItemId;

        if (layoutRow) {
          const updated = await tx
            .update(roomLayouts)
            .set({
              equippedJson: currentEquipped,
              revision: decision.nextRevision,
              updatedAt: now,
            })
            .where(
              and(
                eq(roomLayouts.id, layoutRow.id),
                eq(roomLayouts.revision, currentRevision),
              ),
            )
            .returning();

          if (updated.length === 0) {
            throw new ServiceError(
              409,
              'STALE_REVISION',
              'This room changed on another device. Please reload and try again.',
            );
          }
        } else {
          await tx.insert(roomLayouts).values({
            id: crypto.randomUUID(),
            readerId,
            roomId,
            equippedJson: currentEquipped,
            revision: decision.nextRevision,
            updatedAt: now,
          });
        }

        const updatedWallet = await computeReaderWallet(tx, readerId);

        return {
          roomId,
          slotId: canonicalSlotId,
          itemId: canonicalItemId,
          equipped: currentEquipped,
          revision: decision.nextRevision,
          purchased: decision.requiresPurchase,
          cost: decision.cost,
          wallet: updatedWallet,
          ownedItemIds: Array.from(ownedSet),
        };
      },
    });

    return {
      replayed: idemp.replayed,
      ...idemp.data,
    };
  });
}
