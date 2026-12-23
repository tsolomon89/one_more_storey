import crypto from 'node:crypto';
import { and, asc, eq } from 'drizzle-orm';
import type { AppDatabase } from '@/db';
import {
  accounts,
  editions,
  pointLedger,
  readerWorks,
  readingAttempts,
  roomUnlocks,
  wordCountContributions,
  works,
} from '@/db/schema';
import {
  calculateReadingProgressPercent,
  computeNewMilestoneGrants,
  getMilestoneSummary,
  quoteCompletionAward,
  resolveWorkBandIndex,
  type AwardQuote,
  type Difficulty,
  type ReadingFormat,
  type RoomId,
} from '@/domain';
import { stablePayloadHash } from '@/server/auth';
import { ServiceError } from './errors';
import { executeIdempotent, withReaderLock } from './lock';
import { computeReaderWallet, syncReaderTreasuresInTx } from './reader-state';
import { getFamilySettings } from './settings';

export interface StartReadingInput {
  workId: string;
  format?: ReadingFormat;
  editionId?: string | null;
  totalPages?: number | null;
  operationId?: string | null;
}

/**
 * Starts a reading attempt (or reread) for a reader on a work.
 * Enforces at most ONE active attempt per (reader, work): an accidental double-tap
 * returns the existing active attempt cleanly instead of starting a second attempt.
 */
export async function startReadingAttempt(
  db: AppDatabase,
  readerId: string,
  input: StartReadingInput,
) {
  return withReaderLock(db, readerId, async (tx) => {
    const [reader] = await tx
      .select({
        id: accounts.id,
        familyId: accounts.familyId,
        defaultDifficulty: accounts.defaultDifficulty,
      })
      .from(accounts)
      .where(eq(accounts.id, readerId))
      .limit(1);
    if (!reader) throw new ServiceError(404, 'READER_NOT_FOUND', 'Reader not found.');

    const [work] = await tx
      .select()
      .from(works)
      .where(and(eq(works.id, input.workId), eq(works.familyId, reader.familyId)))
      .limit(1);
    if (!work) throw new ServiceError(404, 'BOOK_NOT_FOUND', 'Book not found.');

    const [familyCfg, existingActiveRows, completedRows, rwRows, editionRows] = await Promise.all([
      getFamilySettings(tx, reader.familyId),
      tx
        .select()
        .from(readingAttempts)
        .where(
          and(
            eq(readingAttempts.readerId, readerId),
            eq(readingAttempts.workId, input.workId),
            eq(readingAttempts.status, 'active'),
          ),
        )
        .limit(1),
      tx
        .select()
        .from(readingAttempts)
        .where(
          and(
            eq(readingAttempts.readerId, readerId),
            eq(readingAttempts.workId, input.workId),
            eq(readingAttempts.status, 'completed'),
          ),
        )
        .orderBy(asc(readingAttempts.ordinalForWork)),
      tx
        .select()
        .from(readerWorks)
        .where(and(eq(readerWorks.readerId, readerId), eq(readerWorks.workId, input.workId)))
        .limit(1),
      tx.select().from(editions).where(eq(editions.workId, input.workId)),
    ]);

    const rw = rwRows[0] ?? null;
    const difficulty = (rw?.difficulty ?? reader.defaultDifficulty) as Difficulty;
    const bandIndex = resolveWorkBandIndex(
      {
        wordCount: work.wordCount,
        wordBandIndex: work.wordBandIndex,
        isConfirmedWordless: work.isConfirmedWordless,
      },
      familyCfg.settings.wordBands,
    );
    const quote = quoteCompletionAward({
      bandIndex,
      difficulty,
      priorSettledAwards: completedRows
        .filter((a) => a.pricingStatus === 'settled' && a.pointsAwarded !== null)
        .map((a) => a.pointsAwarded!),
      priorPendingCount: completedRows.filter((a) => a.pricingStatus === 'pending').length,
      settings: familyCfg.settings,
    });

    const existingActive = existingActiveRows[0];
    if (existingActive) {
      return {
        alreadyActive: true,
        attempt: {
          id: existingActive.id,
          workId: existingActive.workId,
          editionId: existingActive.editionId,
          format: existingActive.format,
          currentPage: existingActive.currentPage,
          totalPages: existingActive.totalPages,
          percentRead: existingActive.percentRead,
          startedAt: existingActive.createdAt.toISOString(),
        },
        quote,
      };
    }

    const format: ReadingFormat = input.format === 'kindle' ? 'kindle' : 'paper';
    let editionId: string | null = null;
    let defaultTotalPages: number | null = input.totalPages ?? null;

    if (input.editionId) {
      const matched = editionRows.find((e) => e.id === input.editionId);
      if (!matched) {
        throw new ServiceError(400, 'INVALID_EDITION', 'Selected edition does not belong to this book.');
      }
      editionId = matched.id;
      if (defaultTotalPages === null && matched.pageCount) {
        defaultTotalPages = matched.pageCount;
      }
    } else {
      const formatMatch = editionRows.find((e) => e.format === format) ?? editionRows[0] ?? null;
      if (formatMatch) {
        editionId = formatMatch.id;
        if (format === 'paper' && defaultTotalPages === null && formatMatch.pageCount) {
          defaultTotalPages = formatMatch.pageCount;
        }
      }
    }

    const now = new Date();
    const attemptId = crypto.randomUUID();
    await tx.insert(readingAttempts).values({
      id: attemptId,
      readerId,
      workId: input.workId,
      editionId,
      format,
      status: 'active',
      currentPage: format === 'paper' ? 0 : null,
      totalPages: format === 'paper' ? defaultTotalPages : null,
      percentRead: 0,
      pricingStatus: 'unpriced',
      createdAt: now,
      updatedAt: now,
    });

    if (!rw) {
      await tx.insert(readerWorks).values({
        id: crypto.randomUUID(),
        readerId,
        workId: input.workId,
        status: 'reading',
        difficulty,
        isFavourite: false,
        activeAttemptId: attemptId,
        updatedAt: now,
      });
    } else {
      await tx
        .update(readerWorks)
        .set({ status: 'reading', activeAttemptId: attemptId, updatedAt: now })
        .where(eq(readerWorks.id, rw.id));
    }

    return {
      alreadyActive: false,
      attempt: {
        id: attemptId,
        workId: input.workId,
        editionId,
        format,
        currentPage: format === 'paper' ? 0 : null,
        totalPages: format === 'paper' ? defaultTotalPages : null,
        percentRead: 0,
        startedAt: now.toISOString(),
      },
      quote,
    };
  });
}

export interface UpdateProgressInput {
  workId: string;
  attemptId?: string | null;
  format?: ReadingFormat;
  currentPage?: number | null;
  totalPages?: number | null;
  percentRead?: number | null;
}

/**
 * Saves optional reading progress for Paper or Kindle.
 * NEVER completes the book and NEVER grants points — even at 100%.
 */
export async function updateReadingProgress(
  db: AppDatabase,
  readerId: string,
  input: UpdateProgressInput,
) {
  return withReaderLock(db, readerId, async (tx) => {
    const [active] = await tx
      .select()
      .from(readingAttempts)
      .where(
        and(
          eq(readingAttempts.readerId, readerId),
          eq(readingAttempts.workId, input.workId),
          eq(readingAttempts.status, 'active'),
        ),
      )
      .limit(1);

    if (!active) {
      throw new ServiceError(
        404,
        'NO_ACTIVE_ATTEMPT',
        'Start reading this book before logging progress.',
      );
    }

    if (input.attemptId && input.attemptId !== active.id) {
      throw new ServiceError(
        409,
        'ATTEMPT_MISMATCH',
        'That reading session is no longer active.',
      );
    }

    const format: ReadingFormat =
      input.format === 'kindle' ? 'kindle' : input.format === 'paper' ? 'paper' : active.format;

    let currentPage: number | null = active.currentPage;
    let totalPages: number | null = active.totalPages;
    let percentRead: number | null = active.percentRead;

    if (format === 'paper') {
      currentPage = input.currentPage !== undefined ? input.currentPage : active.currentPage;
      totalPages = input.totalPages !== undefined ? input.totalPages : active.totalPages;
      if (currentPage !== null && totalPages !== null) {
        try {
          percentRead = calculateReadingProgressPercent('paper', { currentPage, totalPages });
        } catch (err) {
          throw new ServiceError(
            400,
            'INVALID_PROGRESS',
            err instanceof Error ? err.message : 'Check the page numbers entered.',
          );
        }
      } else if (currentPage !== null && (!Number.isInteger(currentPage) || currentPage < 0)) {
        throw new ServiceError(400, 'INVALID_PROGRESS', 'Current page must be zero or positive.');
      } else if (totalPages !== null && (!Number.isInteger(totalPages) || totalPages <= 0)) {
        throw new ServiceError(400, 'INVALID_PROGRESS', 'Total pages must be a positive whole number.');
      }
    } else {
      currentPage = null;
      totalPages = null;
      const rawPct = input.percentRead !== undefined ? input.percentRead : active.percentRead;
      if (rawPct !== null) {
        try {
          percentRead = calculateReadingProgressPercent('kindle', { percentRead: rawPct });
        } catch (err) {
          throw new ServiceError(
            400,
            'INVALID_PROGRESS',
            err instanceof Error ? err.message : 'Kindle progress must be between 0% and 100%.',
          );
        }
      }
    }

    const now = new Date();
    await tx
      .update(readingAttempts)
      .set({
        format,
        currentPage,
        totalPages,
        percentRead,
        updatedAt: now,
      })
      .where(eq(readingAttempts.id, active.id));

    return {
      attempt: {
        id: active.id,
        workId: active.workId,
        format,
        currentPage,
        totalPages,
        percentRead,
        status: 'active' as const,
        updatedAt: now.toISOString(),
      },
      pointsAwarded: 0,
    };
  });
}

/**
 * Cancels the active reading attempt without awarding points or discarding prior completions.
 */
export async function cancelReadingAttempt(
  db: AppDatabase,
  readerId: string,
  workId: string,
) {
  return withReaderLock(db, readerId, async (tx) => {
    const [active] = await tx
      .select()
      .from(readingAttempts)
      .where(
        and(
          eq(readingAttempts.readerId, readerId),
          eq(readingAttempts.workId, workId),
          eq(readingAttempts.status, 'active'),
        ),
      )
      .limit(1);

    if (!active) {
      return { cancelled: false };
    }

    const now = new Date();
    await tx
      .update(readingAttempts)
      .set({ status: 'cancelled', updatedAt: now })
      .where(eq(readingAttempts.id, active.id));

    const completedRows = await tx
      .select({ id: readingAttempts.id })
      .from(readingAttempts)
      .where(
        and(
          eq(readingAttempts.readerId, readerId),
          eq(readingAttempts.workId, workId),
          eq(readingAttempts.status, 'completed'),
        ),
      )
      .limit(1);

    const restoredStatus = completedRows.length > 0 ? 'finished' : 'want_to_read';
    await tx
      .update(readerWorks)
      .set({ status: restoredStatus, activeAttemptId: null, updatedAt: now })
      .where(and(eq(readerWorks.readerId, readerId), eq(readerWorks.workId, workId)));

    return { cancelled: true, restoredStatus };
  });
}

export interface ConfirmFinishInput {
  workId: string;
  attemptId?: string | null;
  operationId?: string | null;
  expectedQuote?: {
    status: 'known' | 'pending';
    points: number | null;
    bandIndex?: number | null;
    settingsVersion?: number;
  };
}

export interface ConfirmFinishResult {
  replayed: boolean;
  attemptId: string;
  workId: string;
  ordinalForWork: number;
  completedAt: string;
  pricingStatus: 'settled' | 'pending';
  pointsAwarded: number | null;
  quote: AwardQuote;
  wallet: { lifetimePoints: number; availablePoints: number };
  newlyGrantedMilestones: Array<{ milestoneOrdinal: number; thresholdPointsSnapshot: number }>;
  milestones: ReturnType<typeof getMilestoneSummary>;
  newlyEarnedTreasures: string[];
}

/**
 * Atomic, serialised, idempotent finish confirmation:
 * 1. Locks reader transaction & checks idempotency record (same opId+payload -> replay; diff payload -> 409).
 * 2. Verifies active attempt (a concurrent second call with a different opId sees no active attempt -> 409).
 * 3. Recomputes live AwardQuote and rejects with 409 STALE_QUOTE (carrying updatedQuote) if quote changed.
 * 4. Marks attempt completed with permanent ordinal, awards points or marks pending, inserts ledger,
 *    records known word contribution once, grants all crossed ordinal milestones, and evaluates all 8 treasures.
 */
export async function confirmFinishReading(
  db: AppDatabase,
  readerId: string,
  input: ConfirmFinishInput,
): Promise<ConfirmFinishResult> {
  return withReaderLock(db, readerId, async (tx) => {
    const idemp = await executeIdempotent<Omit<ConfirmFinishResult, 'replayed'>>(tx, {
      actorId: readerId,
      operationId: input.operationId,
      action: 'reading.finish',
      payload: {
        workId: input.workId,
        attemptId: input.attemptId ?? null,
        expectedQuote: input.expectedQuote ?? null,
      },
      execute: async () => {
        const [reader] = await tx
          .select({
            id: accounts.id,
            familyId: accounts.familyId,
            defaultDifficulty: accounts.defaultDifficulty,
          })
          .from(accounts)
          .where(eq(accounts.id, readerId))
          .limit(1);
        if (!reader) {
          throw new ServiceError(404, 'READER_NOT_FOUND', 'Reader not found.');
        }

        const [work] = await tx
          .select()
          .from(works)
          .where(and(eq(works.id, input.workId), eq(works.familyId, reader.familyId)))
          .limit(1);
        if (!work) {
          throw new ServiceError(404, 'BOOK_NOT_FOUND', 'Book not found.');
        }

        const [active] = await tx
          .select()
          .from(readingAttempts)
          .where(
            and(
              eq(readingAttempts.readerId, readerId),
              eq(readingAttempts.workId, input.workId),
              eq(readingAttempts.status, 'active'),
            ),
          )
          .limit(1);

        if (!active) {
          throw new ServiceError(
            409,
            'NO_ACTIVE_ATTEMPT',
            'This book has already been finished or is not currently being read.',
          );
        }

        if (input.attemptId && input.attemptId !== active.id) {
          throw new ServiceError(
            409,
            'ATTEMPT_MISMATCH',
            'This reading session has already been completed or replaced.',
          );
        }

        const [familyCfg, rwRows, priorCompleted] = await Promise.all([
          getFamilySettings(tx, reader.familyId),
          tx
            .select()
            .from(readerWorks)
            .where(and(eq(readerWorks.readerId, readerId), eq(readerWorks.workId, input.workId)))
            .limit(1),
          tx
            .select()
            .from(readingAttempts)
            .where(
              and(
                eq(readingAttempts.readerId, readerId),
                eq(readingAttempts.workId, input.workId),
                eq(readingAttempts.status, 'completed'),
              ),
            )
            .orderBy(asc(readingAttempts.ordinalForWork)),
        ]);

        const rw = rwRows[0] ?? null;
        const difficulty = (rw?.difficulty ?? reader.defaultDifficulty) as Difficulty;
        const bandIndex = resolveWorkBandIndex(
          {
            wordCount: work.wordCount,
            wordBandIndex: work.wordBandIndex,
            isConfirmedWordless: work.isConfirmedWordless,
          },
          familyCfg.settings.wordBands,
        );

        const priorSettledAwards = priorCompleted
          .filter((a) => a.pricingStatus === 'settled' && a.pointsAwarded !== null)
          .map((a) => a.pointsAwarded!);
        const priorPendingCount = priorCompleted.filter((a) => a.pricingStatus === 'pending').length;

        const liveQuote = quoteCompletionAward({
          bandIndex,
          difficulty,
          priorSettledAwards,
          priorPendingCount,
          settings: familyCfg.settings,
        });

        // Validate displayed quote against live calculation (stale-quote guard)
        if (input.expectedQuote) {
          const statusMismatch = input.expectedQuote.status !== liveQuote.status;
          const pointsMismatch = input.expectedQuote.points !== liveQuote.points;
          const bandMismatch =
            input.expectedQuote.bandIndex !== undefined &&
            input.expectedQuote.bandIndex !== liveQuote.bandIndex;
          if (statusMismatch || pointsMismatch || bandMismatch) {
            throw new ServiceError(
              409,
              'STALE_QUOTE',
              'The reward for this book has changed. Please check the updated reward before confirming.',
              { updatedQuote: liveQuote },
            );
          }
        }

        const now = new Date();
        const ordinalForWork = priorCompleted.length + 1;
        const pricingStatus = liveQuote.status === 'known' ? 'settled' : 'pending';
        const effectiveOpId = input.operationId?.trim() || `finish:${active.id}`;

        await tx
          .update(readingAttempts)
          .set({
            status: 'completed',
            ordinalForWork,
            completedAt: now,
            pricingStatus,
            difficultySnapshot: difficulty,
            settingsVersionSnapshot: familyCfg.revision,
            wordBandSnapshot: liveQuote.bandIndex,
            exactWordCountSnapshot: work.wordCount,
            pointsAwarded: liveQuote.points,
            operationId: effectiveOpId,
            updatedAt: now,
          })
          .where(eq(readingAttempts.id, active.id));

        if (!rw) {
          await tx.insert(readerWorks).values({
            id: crypto.randomUUID(),
            readerId,
            workId: input.workId,
            status: 'finished',
            difficulty,
            isFavourite: false,
            activeAttemptId: null,
            updatedAt: now,
          });
        } else {
          await tx
            .update(readerWorks)
            .set({
              status: 'finished',
              activeAttemptId: null,
              updatedAt: now,
            })
            .where(eq(readerWorks.id, rw.id));
        }

        if (liveQuote.status === 'known') {
          await tx.insert(pointLedger).values({
            id: crypto.randomUUID(),
            readerId,
            deltaLifetime: liveQuote.points,
            deltaAvailable: liveQuote.points,
            reason: 'book_finish',
            referenceId: active.id,
            operationId: effectiveOpId,
            payloadHash: stablePayloadHash({
              attemptId: active.id,
              points: liveQuote.points,
              ordinalForWork,
            }),
            createdAt: now,
          });
        }

        // Record known exact word contribution once (NEVER estimated from word bands!)
        if (work.wordCount !== null && Number.isInteger(work.wordCount) && work.wordCount >= 0) {
          await tx
            .insert(wordCountContributions)
            .values({
              id: crypto.randomUUID(),
              readerId,
              attemptId: active.id,
              countedWords: work.wordCount,
              updatedAt: now,
            })
            .onConflictDoNothing();
        }

        const wallet = await computeReaderWallet(tx, readerId);

        // Grant all newly crossed ordinal milestones (durable, never revoked)
        const existingUnlocks = await tx
          .select()
          .from(roomUnlocks)
          .where(eq(roomUnlocks.readerId, readerId));

        const newlyGrantedMilestones = computeNewMilestoneGrants({
          lifetimePoints: wallet.lifetimePoints,
          existingGrantedOrdinals: existingUnlocks.map((u) => u.milestoneOrdinal),
          thresholds: familyCfg.settings.roomUnlocks.thresholds,
        });

        for (const grant of newlyGrantedMilestones) {
          await tx
            .insert(roomUnlocks)
            .values({
              id: crypto.randomUUID(),
              readerId,
              milestoneOrdinal: grant.milestoneOrdinal,
              thresholdPointsSnapshot: grant.thresholdPointsSnapshot,
              earnedAt: now,
              roomId: null,
              claimedAt: null,
            })
            .onConflictDoNothing();
        }

        const allUnlocks = await tx
          .select()
          .from(roomUnlocks)
          .where(eq(roomUnlocks.readerId, readerId));

        const milestones = getMilestoneSummary({
          lifetimePoints: wallet.lifetimePoints,
          unlocks: allUnlocks.map((u) => ({
            milestoneOrdinal: u.milestoneOrdinal,
            roomId: (u.roomId as RoomId | null) ?? null,
          })),
          thresholds: familyCfg.settings.roomUnlocks.thresholds,
        });

        // Evaluate & grant all 8 Reading Treasures
        const treasureEval = await syncReaderTreasuresInTx(tx, readerId);

        return {
          attemptId: active.id,
          workId: input.workId,
          ordinalForWork,
          completedAt: now.toISOString(),
          pricingStatus,
          pointsAwarded: liveQuote.points,
          quote: liveQuote,
          wallet,
          newlyGrantedMilestones,
          milestones,
          newlyEarnedTreasures: treasureEval.newlyEarnedIds,
        };
      },
    });

    return {
      replayed: idemp.replayed,
      ...idemp.data,
    };
  });
}
