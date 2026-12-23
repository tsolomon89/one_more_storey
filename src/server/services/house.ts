import crypto from 'node:crypto';
import { and, eq, isNull } from 'drizzle-orm';
import type { AppDatabase } from '@/db';
import { accounts, ownedItems, roomLayouts, roomUnlocks } from '@/db/schema';
import {
  getMilestoneSummary,
  isValidRoomId,
  validateRoomClaim,
  type RoomId,
} from '@/domain';
import {
  getStarterLayoutForRoom,
  getStarterOwnedItemIdsForRoom,
} from './catalogue-adapter';
import { ServiceError } from './errors';
import { executeIdempotent, withReaderLock } from './lock';
import { computeReaderWallet } from './reader-state';
import { getFamilySettings } from './settings';

export interface UnlockRoomInput {
  roomId: string;
  operationId?: string | null;
}

export interface UnlockRoomResult {
  replayed: boolean;
  roomId: RoomId;
  claimedMilestoneOrdinal: number;
  layout: {
    roomId: RoomId;
    revision: number;
    equipped: Record<string, string>;
  };
  starterItemsGranted: string[];
  milestones: ReturnType<typeof getMilestoneSummary>;
}

/**
 * Atomically claims the reader's oldest unclaimed milestone key to open their chosen room.
 * Serialised + idempotent: prevents consuming two keys on one room or using one key on two rooms.
 * Seeds starter layout & starter items for the newly unlocked room.
 */
export async function unlockRoom(
  db: AppDatabase,
  readerId: string,
  input: UnlockRoomInput,
): Promise<UnlockRoomResult> {
  if (!isValidRoomId(input.roomId)) {
    throw new ServiceError(400, 'INVALID_ROOM', `Unknown room "${input.roomId}".`);
  }
  const targetRoomId: RoomId = input.roomId;

  return withReaderLock(db, readerId, async (tx) => {
    const idemp = await executeIdempotent<Omit<UnlockRoomResult, 'replayed'>>(tx, {
      actorId: readerId,
      operationId: input.operationId,
      action: 'house.unlock',
      payload: { roomId: targetRoomId },
      execute: async () => {
        const [reader] = await tx
          .select({ id: accounts.id, familyId: accounts.familyId })
          .from(accounts)
          .where(eq(accounts.id, readerId))
          .limit(1);
        if (!reader) {
          throw new ServiceError(404, 'READER_NOT_FOUND', 'Reader not found.');
        }

        const familyCfg = await getFamilySettings(tx, reader.familyId);
        const wallet = await computeReaderWallet(tx, readerId);
        const unlocks = await tx
          .select()
          .from(roomUnlocks)
          .where(eq(roomUnlocks.readerId, readerId));

        const decision = validateRoomClaim({
          roomId: targetRoomId,
          unlocks: unlocks.map((u) => ({
            id: u.id,
            milestoneOrdinal: u.milestoneOrdinal,
            roomId: (u.roomId as RoomId | null) ?? null,
          })),
        });

        if (!decision.ok) {
          const status =
            decision.code === 'INVALID_ROOM'
              ? 400
              : decision.code === 'ROOM_ALREADY_OPEN'
                ? 409
                : 403;
          throw new ServiceError(status, decision.code, decision.message);
        }

        const now = new Date();
        const updatedRows = await tx
          .update(roomUnlocks)
          .set({
            roomId: targetRoomId,
            claimedAt: now,
          })
          .where(and(eq(roomUnlocks.id, decision.keyToClaim.id), isNull(roomUnlocks.roomId)))
          .returning();

        if (updatedRows.length === 0) {
          throw new ServiceError(
            409,
            'UNLOCK_CONFLICT',
            'That room choice was already used. Reload your house to see the latest rooms.',
          );
        }

        const starterLayout = getStarterLayoutForRoom(targetRoomId);
        const starterOwned = getStarterOwnedItemIdsForRoom(targetRoomId);

        await tx
          .insert(roomLayouts)
          .values({
            id: crypto.randomUUID(),
            readerId,
            roomId: targetRoomId,
            equippedJson: starterLayout,
            revision: 1,
            updatedAt: now,
          })
          .onConflictDoNothing();

        for (const itemId of starterOwned) {
          await tx
            .insert(ownedItems)
            .values({
              id: crypto.randomUUID(),
              readerId,
              itemId,
              source: 'starter',
              acquiredAt: now,
            })
            .onConflictDoNothing();
        }

        const refreshedUnlocks = await tx
          .select()
          .from(roomUnlocks)
          .where(eq(roomUnlocks.readerId, readerId));

        const milestones = getMilestoneSummary({
          lifetimePoints: wallet.lifetimePoints,
          unlocks: refreshedUnlocks.map((u) => ({
            milestoneOrdinal: u.milestoneOrdinal,
            roomId: (u.roomId as RoomId | null) ?? null,
          })),
          thresholds: familyCfg.settings.roomUnlocks.thresholds,
        });

        return {
          roomId: targetRoomId,
          claimedMilestoneOrdinal: decision.keyToClaim.milestoneOrdinal,
          layout: {
            roomId: targetRoomId,
            revision: 1,
            equipped: starterLayout,
          },
          starterItemsGranted: starterOwned,
          milestones,
        };
      },
    });

    return {
      replayed: idemp.replayed,
      ...idemp.data,
    };
  });
}
