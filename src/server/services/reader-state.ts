import crypto from 'node:crypto';
import { and, desc, eq } from 'drizzle-orm';
import type { AppTransaction, DbOrTx } from '@/db';
import {
  accounts,
  ownedItems,
  pointLedger,
  readerTreasures,
  readingAttempts,
  roomLayouts,
  roomUnlocks,
  visitPolicies,
  wordCountContributions,
  works,
} from '@/db/schema';
import {
  STARTER_ROOM_ID,
  computeWalletFromLedger,
  evaluateTreasures,
  getMilestoneSummary,
  type CompletedWorkSnapshot,
  type RoomId,
  type TreasureId,
} from '@/domain';
import { deriveBookColourSeed } from '@/server/catalogue/covers';
import {
  getStarterLayoutForRoom,
  getStarterOwnedItemIdsForRoom,
} from './catalogue-adapter';
import { ServiceError } from './errors';
import { getFamilySettings } from './settings';

/**
 * Initialises starter house records for a newly created reader inside an active transaction:
 * - Living Room starter milestone (ordinal 1, threshold 0, already claimed)
 * - Starter Living Room layout (revision 1)
 * - Living Room starter + free alternate owned items
 * - Closed default visit policy
 */
export async function initializeNewReaderInTx(
  tx: AppTransaction,
  readerId: string,
): Promise<void> {
  const now = new Date();

  await tx
    .insert(roomUnlocks)
    .values({
      id: crypto.randomUUID(),
      readerId,
      milestoneOrdinal: 1,
      thresholdPointsSnapshot: 0,
      earnedAt: now,
      roomId: STARTER_ROOM_ID,
      claimedAt: now,
    })
    .onConflictDoNothing();

  const starterItems = getStarterOwnedItemIdsForRoom(STARTER_ROOM_ID);
  for (const itemId of starterItems) {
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

  await tx
    .insert(roomLayouts)
    .values({
      id: crypto.randomUUID(),
      readerId,
      roomId: STARTER_ROOM_ID,
      equippedJson: getStarterLayoutForRoom(STARTER_ROOM_ID),
      revision: 1,
      updatedAt: now,
    })
    .onConflictDoNothing();

  await tx
    .insert(visitPolicies)
    .values({
      ownerId: readerId,
      enabled: false,
      secretHash: null,
      accessVersion: 1,
      shareFinishedBooks: false,
      updatedAt: now,
    })
    .onConflictDoNothing();
}

export async function computeReaderWallet(db: DbOrTx, readerId: string) {
  const entries = await db
    .select({
      deltaLifetime: pointLedger.deltaLifetime,
      deltaAvailable: pointLedger.deltaAvailable,
    })
    .from(pointLedger)
    .where(eq(pointLedger.readerId, readerId));

  return computeWalletFromLedger(entries);
}

/**
 * Loads all data needed for treasure evaluation and returns the full TreasureEvaluationResult.
 */
export async function computeReaderTreasuresEvaluation(db: DbOrTx, readerId: string) {
  const [completedRows, contribRows, earnedRows] = await Promise.all([
    db
      .select({
        attemptId: readingAttempts.id,
        workId: readingAttempts.workId,
        authorKey: works.authorKey,
        authorName: works.author,
        seriesKey: works.seriesKey,
        seriesName: works.seriesName,
        seriesTotalVolumes: works.seriesTotalVolumes,
      })
      .from(readingAttempts)
      .innerJoin(works, eq(readingAttempts.workId, works.id))
      .where(and(eq(readingAttempts.readerId, readerId), eq(readingAttempts.status, 'completed'))),
    db
      .select({
        attemptId: wordCountContributions.attemptId,
        countedWords: wordCountContributions.countedWords,
      })
      .from(wordCountContributions)
      .where(eq(wordCountContributions.readerId, readerId)),
    db
      .select()
      .from(readerTreasures)
      .where(eq(readerTreasures.readerId, readerId)),
  ]);

  const contribMap = new Map<string, number>();
  for (const c of contribRows) {
    contribMap.set(c.attemptId, c.countedWords);
  }

  const worksById: Record<string, CompletedWorkSnapshot> = {};
  const completedAttempts = completedRows.map((row) => {
    if (!worksById[row.workId]) {
      worksById[row.workId] = {
        workId: row.workId,
        authorKey: row.authorKey,
        authorName: row.authorName,
        seriesKey: row.seriesKey,
        seriesName: row.seriesName,
        seriesTotalVolumes: row.seriesTotalVolumes,
      };
    }
    return {
      attemptId: row.attemptId,
      workId: row.workId,
      countedExactWords: contribMap.has(row.attemptId) ? contribMap.get(row.attemptId)! : null,
    };
  });

  const evaluation = evaluateTreasures({
    completedAttempts,
    worksById,
    alreadyEarnedIds: earnedRows.map((r) => r.treasureId as TreasureId),
  });

  return { evaluation, earnedRows };
}

/**
 * Evaluates treasures inside a transaction and inserts any newly earned reader_treasures rows.
 */
export async function syncReaderTreasuresInTx(tx: AppTransaction, readerId: string) {
  const { evaluation } = await computeReaderTreasuresEvaluation(tx, readerId);
  const now = new Date();
  for (const treasureId of evaluation.newlyEarnedIds) {
    await tx
      .insert(readerTreasures)
      .values({
        id: crypto.randomUUID(),
        readerId,
        treasureId,
        earnedAt: now,
        displayedRoomId: null,
        displayedSlotId: null,
      })
      .onConflictDoNothing();
  }
  return evaluation;
}

export interface LivingRoomShelfSpine {
  workId: string;
  title: string;
  author: string;
  coverUrl: string | null;
  colourSeed: string;
  completedCount: number;
  lastCompletedAt: string;
  hasPending: boolean;
}

export async function getRecentFinishedShelfSpines(
  db: DbOrTx,
  readerId: string,
  limit = 8,
): Promise<{ spines: LivingRoomShelfSpine[]; totalDistinctFinished: number }> {
  const rows = await db
    .select({
      workId: readingAttempts.workId,
      completedAt: readingAttempts.completedAt,
      pricingStatus: readingAttempts.pricingStatus,
      title: works.canonicalTitle,
      author: works.author,
      coverUrl: works.coverUrl,
    })
    .from(readingAttempts)
    .innerJoin(works, eq(readingAttempts.workId, works.id))
    .where(and(eq(readingAttempts.readerId, readerId), eq(readingAttempts.status, 'completed')))
    .orderBy(desc(readingAttempts.completedAt));

  const byWork = new Map<string, LivingRoomShelfSpine>();
  for (const row of rows) {
    const existing = byWork.get(row.workId);
    if (!existing) {
      byWork.set(row.workId, {
        workId: row.workId,
        title: row.title,
        author: row.author,
        coverUrl: row.coverUrl,
        colourSeed: deriveBookColourSeed(row.title, row.author),
        completedCount: 1,
        lastCompletedAt: (row.completedAt ?? new Date()).toISOString(),
        hasPending: row.pricingStatus === 'pending',
      });
    } else {
      existing.completedCount += 1;
      if (row.pricingStatus === 'pending') {
        existing.hasPending = true;
      }
    }
  }

  const allDistinct = Array.from(byWork.values());
  return {
    spines: allDistinct.slice(0, limit),
    totalDistinctFinished: allDistinct.length,
  };
}

/**
 * Loads the complete authoritative house state for a signed-in reader.
 */
export async function getReaderHouseState(db: DbOrTx, readerId: string) {
  const accountRows = await db
    .select({
      id: accounts.id,
      familyId: accounts.familyId,
      role: accounts.role,
      displayName: accounts.displayName,
      playerId: accounts.playerId,
      defaultDifficulty: accounts.defaultDifficulty,
    })
    .from(accounts)
    .where(eq(accounts.id, readerId))
    .limit(1);

  const account = accountRows[0];
  if (!account) {
    throw new ServiceError(404, 'READER_NOT_FOUND', 'Reader account not found.');
  }

  const [familyCfg, wallet, unlockRows, layoutRows, ownedRows, treasureData, shelfData, policyRows] =
    await Promise.all([
      getFamilySettings(db, account.familyId),
      computeReaderWallet(db, readerId),
      db.select().from(roomUnlocks).where(eq(roomUnlocks.readerId, readerId)),
      db.select().from(roomLayouts).where(eq(roomLayouts.readerId, readerId)),
      db.select({ itemId: ownedItems.itemId }).from(ownedItems).where(eq(ownedItems.readerId, readerId)),
      computeReaderTreasuresEvaluation(db, readerId),
      getRecentFinishedShelfSpines(db, readerId, 8),
      db
        .select({
          enabled: visitPolicies.enabled,
          shareFinishedBooks: visitPolicies.shareFinishedBooks,
          accessVersion: visitPolicies.accessVersion,
        })
        .from(visitPolicies)
        .where(eq(visitPolicies.ownerId, readerId))
        .limit(1),
    ]);

  const milestones = getMilestoneSummary({
    lifetimePoints: wallet.lifetimePoints,
    unlocks: unlockRows.map((u) => ({
      milestoneOrdinal: u.milestoneOrdinal,
      roomId: (u.roomId as RoomId | null) ?? null,
    })),
    thresholds: familyCfg.settings.roomUnlocks.thresholds,
  });

  const rooms: Record<
    string,
    {
      roomId: RoomId;
      open: boolean;
      revision: number;
      equipped: Record<string, string>;
      displayedTreasures: Array<{ treasureId: TreasureId; slotId: string | null }>;
    }
  > = {};

  const openSet = new Set<RoomId>(milestones.openRoomIds);
  for (const layout of layoutRows) {
    const rid = layout.roomId as RoomId;
    rooms[rid] = {
      roomId: rid,
      open: openSet.has(rid),
      revision: layout.revision,
      equipped: layout.equippedJson ?? {},
      displayedTreasures: [],
    };
  }

  for (const openId of milestones.openRoomIds) {
    if (!rooms[openId]) {
      rooms[openId] = {
        roomId: openId,
        open: true,
        revision: 1,
        equipped: getStarterLayoutForRoom(openId),
        displayedTreasures: [],
      };
    }
  }

  for (const tr of treasureData.earnedRows) {
    if (tr.displayedRoomId && rooms[tr.displayedRoomId]) {
      rooms[tr.displayedRoomId].displayedTreasures.push({
        treasureId: tr.treasureId as TreasureId,
        slotId: tr.displayedSlotId ?? null,
      });
    }
  }

  return {
    reader: {
      id: account.id,
      displayName: account.displayName,
      playerId: account.playerId,
      defaultDifficulty: account.defaultDifficulty,
    },
    wallet,
    milestones,
    settingsRevision: familyCfg.revision,
    thresholds: familyCfg.settings.roomUnlocks.thresholds,
    rooms,
    ownedItemIds: ownedRows.map((o) => o.itemId),
    shelf: shelfData,
    treasures: {
      earnedCount: treasureData.evaluation.allEarnedIds.length,
      totalCount: 8,
      earnedIds: treasureData.evaluation.allEarnedIds,
      stats: treasureData.evaluation.stats,
    },
    visits: policyRows[0] ?? {
      enabled: false,
      shareFinishedBooks: false,
      accessVersion: 1,
    },
  };
}
