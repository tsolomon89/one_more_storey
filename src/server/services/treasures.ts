import { and, eq } from 'drizzle-orm';
import type { AppDatabase, DbOrTx } from '@/db';
import { readerTreasures, roomUnlocks } from '@/db/schema';
import {
  PROTECTED_LIVING_ROOM_SLOT_ID,
  TREASURE_DEFINITIONS,
  TREASURE_MAP,
  isValidRoomId,
  isValidTreasureId,
  type RoomId,
  type TreasureId,
} from '@/domain';
import { ServiceError } from './errors';
import { withReaderLock } from './lock';
import { computeReaderTreasuresEvaluation } from './reader-state';

/**
 * Returns all 8 Reading Treasures with earned state, live progress, qualified "Known words" note,
 * display placement, and compatible unlocked rooms.
 */
export async function getReaderTreasuresView(db: DbOrTx, readerId: string) {
  const [{ evaluation, earnedRows }, unlockRows] = await Promise.all([
    computeReaderTreasuresEvaluation(db, readerId),
    db.select().from(roomUnlocks).where(eq(roomUnlocks.readerId, readerId)),
  ]);

  const earnedById = new Map(earnedRows.map((r) => [r.treasureId, r]));
  const openRoomSet = new Set<RoomId>(
    unlockRows.filter((u) => u.roomId !== null).map((u) => u.roomId as RoomId),
  );

  const treasures = TREASURE_DEFINITIONS.map((def) => {
    const progress = evaluation.progressByTreasure[def.id];
    const row = earnedById.get(def.id) ?? null;
    return {
      id: def.id,
      name: def.name,
      assetId: def.assetId,
      requirementLabel: def.requirementLabel,
      description: def.description,
      metricType: def.metricType,
      earned: progress.earned,
      earnedAt: row?.earnedAt?.toISOString() ?? null,
      current: progress.current,
      target: progress.target,
      percent: progress.percent,
      progressText: progress.progressText,
      qualifiedWordNote: progress.qualifiedWordNote,
      displayedRoomId: (row?.displayedRoomId as RoomId | null) ?? null,
      displayedSlotId: row?.displayedSlotId ?? null,
      compatibleRooms: def.compatibleRooms.map((roomId) => ({
        roomId,
        open: openRoomSet.has(roomId),
      })),
    };
  });

  return {
    treasures,
    stats: evaluation.stats,
  };
}

/**
 * Places (or stows) an earned Reading Treasure in an unlocked compatible room for FREE.
 * Earned treasures targeting a still-locked room remain safely stored in My Treasures.
 * Never removes or obstructs the Living Room functional bookshelf.
 */
export async function updateTreasureDisplay(
  db: AppDatabase,
  readerId: string,
  input: {
    treasureId: string;
    roomId: string | null;
    slotId?: string | null;
  },
) {
  if (!isValidTreasureId(input.treasureId)) {
    throw new ServiceError(404, 'INVALID_TREASURE', 'Unknown reading treasure.');
  }
  const treasureId: TreasureId = input.treasureId;

  return withReaderLock(db, readerId, async (tx) => {
    const [earned] = await tx
      .select()
      .from(readerTreasures)
      .where(
        and(
          eq(readerTreasures.readerId, readerId),
          eq(readerTreasures.treasureId, treasureId),
        ),
      )
      .limit(1);

    if (!earned) {
      throw new ServiceError(
        403,
        'TREASURE_NOT_EARNED',
        'Keep reading to earn this treasure before displaying it.',
      );
    }

    let targetRoomId: RoomId | null = null;
    let targetSlotId: string | null = null;

    if (input.roomId !== null && input.roomId !== '') {
      if (!isValidRoomId(input.roomId)) {
        throw new ServiceError(400, 'INVALID_ROOM', 'Choose a valid room to display your treasure.');
      }
      targetRoomId = input.roomId;

      if (input.slotId === PROTECTED_LIVING_ROOM_SLOT_ID) {
        throw new ServiceError(
          403,
          'SLOT_PROTECTED',
          'The Living Room working bookshelf stays clear so you can always reach your books.',
        );
      }

      const [unlock] = await tx
        .select()
        .from(roomUnlocks)
        .where(and(eq(roomUnlocks.readerId, readerId), eq(roomUnlocks.roomId, targetRoomId)))
        .limit(1);

      if (!unlock) {
        throw new ServiceError(
          403,
          'ROOM_LOCKED',
          'That room is still closed. Your treasure stays safe in My Treasures until you open it.',
        );
      }

      const def = TREASURE_MAP[treasureId];
      if (!def.compatibleRooms.includes(targetRoomId)) {
        throw new ServiceError(
          400,
          'ROOM_INCOMPATIBLE',
          `${def.name} cannot be displayed in that room.`,
        );
      }

      targetSlotId = input.slotId?.trim() || 'trophy-ledge';
    }

    await tx
      .update(readerTreasures)
      .set({
        displayedRoomId: targetRoomId,
        displayedSlotId: targetSlotId,
      })
      .where(eq(readerTreasures.id, earned.id));

    return {
      treasureId,
      displayedRoomId: targetRoomId,
      displayedSlotId: targetSlotId,
      cost: 0,
    };
  });
}
