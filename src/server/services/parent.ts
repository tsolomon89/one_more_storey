import crypto from 'node:crypto';
import { and, asc, desc, eq, inArray, sql } from 'drizzle-orm';
import type { AppDatabase, AppTransaction, DbOrTx } from '@/db';
import {
  accounts,
  auditLogs,
  editions,
  families,
  familySettings,
  pointLedger,
  readerTreasures,
  readerWorks,
  readingAttempts,
  roomUnlocks,
  visitPolicies,
  wordCountContributions,
  works,
} from '@/db/schema';
import {
  DIFFICULTY_ORDER,
  computeBalanceChangeImpact,
  computeNewMilestoneGrants,
  findWordBandIndex,
  getMilestoneSummary,
  normalizeAuthorKey,
  normalizeSeriesKey,
  resolveWorkBandIndex,
  settlePendingAttempts,
  validateBalanceSettings,
  validatePassword,
  validateUsername,
  type BalanceSettings,
  type Difficulty,
  type RoomId,
} from '@/domain';
import {
  generatePlayerId,
  hashPassword,
  revokeAllAccountSessions,
  revokeAllOwnerGuestGrants,
  stablePayloadHash,
  type AuthenticatedAccount,
} from '@/server/auth';
import { sanitizeCoverUrl } from '@/server/catalogue/covers';
import { ServiceError } from './errors';
import { withFamilyLock } from './lock';
import {
  computeReaderWallet,
  initializeNewReaderInTx,
  syncReaderTreasuresInTx,
} from './reader-state';
import { getFamilySettings, toEditableBalanceSettings } from './settings';

function assertParent(actor: AuthenticatedAccount): void {
  if (actor.role !== 'parent') {
    throw new ServiceError(403, 'PARENT_REQUIRED', 'Only a parent account can perform this action.');
  }
}

async function recordAuditLog(
  tx: AppTransaction,
  params: {
    familyId: string;
    actorId: string;
    action: string;
    targetType: string;
    targetId: string;
    details?: Record<string, unknown>;
  },
): Promise<void> {
  await tx.insert(auditLogs).values({
    id: crypto.randomUUID(),
    familyId: params.familyId,
    actorId: params.actorId,
    action: params.action,
    targetType: params.targetType,
    targetId: params.targetId,
    detailsJson: params.details ?? {},
    createdAt: new Date(),
  });
}

/**
 * Returns family overview for the parent console: readers, wallets, room counts, pending items,
 * and visit statuses (NEVER credentials or visit secrets).
 */
export async function getParentFamilyOverview(db: DbOrTx, parent: AuthenticatedAccount) {
  assertParent(parent);

  const [familyRows, familyCfg, readerRows, pendingRows, familyWorksRows] = await Promise.all([
    db.select().from(families).where(eq(families.id, parent.familyId)).limit(1),
    getFamilySettings(db, parent.familyId),
    db
      .select({
        id: accounts.id,
        username: accounts.username,
        displayName: accounts.displayName,
        playerId: accounts.playerId,
        defaultDifficulty: accounts.defaultDifficulty,
        active: accounts.active,
        createdAt: accounts.createdAt,
      })
      .from(accounts)
      .where(and(eq(accounts.familyId, parent.familyId), eq(accounts.role, 'reader')))
      .orderBy(asc(accounts.createdAt)),
    db
      .select({
        attemptId: readingAttempts.id,
        readerId: readingAttempts.readerId,
        workId: readingAttempts.workId,
      })
      .from(readingAttempts)
      .innerJoin(works, eq(readingAttempts.workId, works.id))
      .where(
        and(
          eq(works.familyId, parent.familyId),
          eq(readingAttempts.status, 'completed'),
          eq(readingAttempts.pricingStatus, 'pending'),
        ),
      ),
    db
      .select({ id: works.id, wordCount: works.wordCount })
      .from(works)
      .where(eq(works.familyId, parent.familyId)),
  ]);

  const readers = await Promise.all(
    readerRows.map(async (r) => {
      const [wallet, unlocks, policyRows, completedRows] = await Promise.all([
        computeReaderWallet(db, r.id),
        db.select().from(roomUnlocks).where(eq(roomUnlocks.readerId, r.id)),
        db
          .select({
            enabled: visitPolicies.enabled,
            shareFinishedBooks: visitPolicies.shareFinishedBooks,
          })
          .from(visitPolicies)
          .where(eq(visitPolicies.ownerId, r.id))
          .limit(1),
        db
          .select({ workId: readingAttempts.workId })
          .from(readingAttempts)
          .where(and(eq(readingAttempts.readerId, r.id), eq(readingAttempts.status, 'completed'))),
      ]);

      const milestones = getMilestoneSummary({
        lifetimePoints: wallet.lifetimePoints,
        unlocks: unlocks.map((u) => ({
          milestoneOrdinal: u.milestoneOrdinal,
          roomId: (u.roomId as RoomId | null) ?? null,
        })),
        thresholds: familyCfg.settings.roomUnlocks.thresholds,
      });

      const distinctFinishedWorks = new Set(completedRows.map((c) => c.workId)).size;
      const pendingCount = pendingRows.filter((p) => p.readerId === r.id).length;

      return {
        id: r.id,
        username: r.username,
        displayName: r.displayName,
        playerId: r.playerId,
        defaultDifficulty: r.defaultDifficulty,
        active: r.active,
        createdAt: r.createdAt.toISOString(),
        wallet,
        openRoomsCount: milestones.openRoomsCount,
        unclaimedKeysCount: milestones.unclaimedKeysCount,
        distinctFinishedWorks,
        pendingCount,
        visitsEnabled: policyRows[0]?.enabled ?? false,
        shareFinishedBooks: policyRows[0]?.shareFinishedBooks ?? false,
      };
    }),
  );

  return {
    family: {
      id: parent.familyId,
      name: familyRows[0]?.name ?? 'Family',
    },
    settingsRevision: familyCfg.revision,
    readers,
    pendingAttemptsCount: pendingRows.length,
    totalWorksCount: familyWorksRows.length,
    worksMissingExactCount: familyWorksRows.filter((w) => w.wordCount === null).length,
  };
}

/**
 * Creates a new reader account inside the signed-in parent's family with starter Living Room,
 * free starter decor, closed visit policy, and unique shareable player ID (never OWL-27).
 */
export async function createReaderAccount(
  db: AppDatabase,
  parent: AuthenticatedAccount,
  input: {
    username: string;
    displayName: string;
    password: string;
    defaultDifficulty?: Difficulty;
  },
) {
  assertParent(parent);

  const usernameCheck = validateUsername(input.username ?? '');
  if (!usernameCheck.valid) {
    throw new ServiceError(400, 'INVALID_USERNAME', usernameCheck.errors[0]!);
  }
  const displayName = (input.displayName ?? '').trim();
  if (!displayName || displayName.length > 60) {
    throw new ServiceError(400, 'INVALID_DISPLAY_NAME', 'Enter a display name up to 60 characters.');
  }
  const passCheck = validatePassword(input.password ?? '', {
    minLength: 6,
    username: usernameCheck.value,
  });
  if (!passCheck.valid) {
    throw new ServiceError(400, 'INVALID_PASSWORD', passCheck.errors[0]!);
  }

  const defaultDifficulty: Difficulty =
    input.defaultDifficulty && DIFFICULTY_ORDER.includes(input.defaultDifficulty)
      ? input.defaultDifficulty
      : 'atLevel';

  const passwordHash = await hashPassword(passCheck.value);

  return withFamilyLock(db, parent.familyId, async (tx) => {
    const existingUsername = await tx
      .select({ id: accounts.id })
      .from(accounts)
      .where(sql`lower(${accounts.username}) = ${usernameCheck.value}`)
      .limit(1);

    if (existingUsername.length > 0) {
      throw new ServiceError(409, 'USERNAME_TAKEN', 'That username is already in use.');
    }

    const existingPlayerRows = await tx.select({ playerId: accounts.playerId }).from(accounts);
    const existingIds = new Set(existingPlayerRows.map((r) => r.playerId));
    const playerId = generatePlayerId(existingIds);

    const readerId = crypto.randomUUID();
    const now = new Date();
    await tx.insert(accounts).values({
      id: readerId,
      familyId: parent.familyId,
      role: 'reader',
      username: usernameCheck.value,
      displayName,
      passwordHash,
      playerId,
      defaultDifficulty,
      active: true,
      createdAt: now,
      updatedAt: now,
    });

    await initializeNewReaderInTx(tx, readerId);

    await recordAuditLog(tx, {
      familyId: parent.familyId,
      actorId: parent.id,
      action: 'reader.created',
      targetType: 'account',
      targetId: readerId,
      details: { username: usernameCheck.value, displayName, playerId, defaultDifficulty },
    });

    return {
      id: readerId,
      username: usernameCheck.value,
      displayName,
      playerId,
      defaultDifficulty,
      role: 'reader' as const,
    };
  });
}

/**
 * Resets a child reader's login password and invalidates all active sessions for that reader.
 */
export async function resetReaderPassword(
  db: AppDatabase,
  parent: AuthenticatedAccount,
  input: { readerId: string; newPassword: string },
) {
  assertParent(parent);

  return withFamilyLock(db, parent.familyId, async (tx) => {
    const [target] = await tx
      .select()
      .from(accounts)
      .where(
        and(
          eq(accounts.id, input.readerId),
          eq(accounts.familyId, parent.familyId),
          eq(accounts.role, 'reader'),
        ),
      )
      .limit(1);

    if (!target) {
      throw new ServiceError(404, 'READER_NOT_FOUND', 'Reader not found in your family.');
    }

    const passCheck = validatePassword(input.newPassword ?? '', {
      minLength: 6,
      username: target.username,
    });
    if (!passCheck.valid) {
      throw new ServiceError(400, 'INVALID_PASSWORD', passCheck.errors[0]!);
    }

    const passwordHash = await hashPassword(passCheck.value);
    await tx
      .update(accounts)
      .set({ passwordHash, updatedAt: new Date() })
      .where(eq(accounts.id, target.id));

    await revokeAllAccountSessions(target.id, tx as unknown as AppDatabase);

    await recordAuditLog(tx, {
      familyId: parent.familyId,
      actorId: parent.id,
      action: 'reader.password_reset',
      targetType: 'account',
      targetId: target.id,
      details: { username: target.username },
    });

    return { readerId: target.id, reset: true };
  });
}

/**
 * Closes a child reader's visits immediately without exposing or needing their visit secret.
 */
export async function closeReaderVisitsByParent(
  db: AppDatabase,
  parent: AuthenticatedAccount,
  readerId: string,
) {
  assertParent(parent);

  return withFamilyLock(db, parent.familyId, async (tx) => {
    const [target] = await tx
      .select({ id: accounts.id, displayName: accounts.displayName })
      .from(accounts)
      .where(
        and(
          eq(accounts.id, readerId),
          eq(accounts.familyId, parent.familyId),
          eq(accounts.role, 'reader'),
        ),
      )
      .limit(1);

    if (!target) {
      throw new ServiceError(404, 'READER_NOT_FOUND', 'Reader not found in your family.');
    }

    const [policy] = await tx
      .select()
      .from(visitPolicies)
      .where(eq(visitPolicies.ownerId, readerId))
      .limit(1);

    const nextVersion = (policy?.accessVersion ?? 1) + 1;
    const now = new Date();

    if (!policy) {
      await tx.insert(visitPolicies).values({
        ownerId: readerId,
        enabled: false,
        secretHash: null,
        accessVersion: nextVersion,
        shareFinishedBooks: false,
        updatedAt: now,
      });
    } else {
      await tx
        .update(visitPolicies)
        .set({ enabled: false, accessVersion: nextVersion, updatedAt: now })
        .where(eq(visitPolicies.ownerId, readerId));
    }

    await revokeAllOwnerGuestGrants(readerId, tx as unknown as AppDatabase);

    await recordAuditLog(tx, {
      familyId: parent.familyId,
      actorId: parent.id,
      action: 'reader.visits_closed',
      targetType: 'account',
      targetId: readerId,
      details: { displayName: target.displayName },
    });

    return { readerId, enabled: false, accessVersion: nextVersion };
  });
}

/**
 * Sets per-reader default difficulty or per-reader/per-work challenge level.
 * Never alters already-settled awards.
 */
export async function updateReaderDifficultyByParent(
  db: AppDatabase,
  parent: AuthenticatedAccount,
  input: {
    readerId: string;
    defaultDifficulty?: Difficulty;
    workId?: string;
    workDifficulty?: Difficulty;
  },
) {
  assertParent(parent);

  return withFamilyLock(db, parent.familyId, async (tx) => {
    const [target] = await tx
      .select()
      .from(accounts)
      .where(
        and(
          eq(accounts.id, input.readerId),
          eq(accounts.familyId, parent.familyId),
          eq(accounts.role, 'reader'),
        ),
      )
      .limit(1);

    if (!target) {
      throw new ServiceError(404, 'READER_NOT_FOUND', 'Reader not found in your family.');
    }

    const now = new Date();
    if (input.defaultDifficulty) {
      if (!DIFFICULTY_ORDER.includes(input.defaultDifficulty)) {
        throw new ServiceError(400, 'INVALID_DIFFICULTY', 'Invalid difficulty setting.');
      }
      await tx
        .update(accounts)
        .set({ defaultDifficulty: input.defaultDifficulty, updatedAt: now })
        .where(eq(accounts.id, target.id));
    }

    if (input.workId && input.workDifficulty) {
      if (!DIFFICULTY_ORDER.includes(input.workDifficulty)) {
        throw new ServiceError(400, 'INVALID_DIFFICULTY', 'Invalid difficulty setting.');
      }
      const [workRow] = await tx
        .select({ id: works.id })
        .from(works)
        .where(and(eq(works.id, input.workId), eq(works.familyId, parent.familyId)))
        .limit(1);
      if (!workRow) {
        throw new ServiceError(404, 'BOOK_NOT_FOUND', 'Book not found in your family library.');
      }

      const [existingRw] = await tx
        .select()
        .from(readerWorks)
        .where(and(eq(readerWorks.readerId, target.id), eq(readerWorks.workId, input.workId)))
        .limit(1);

      if (existingRw) {
        await tx
          .update(readerWorks)
          .set({ difficulty: input.workDifficulty, updatedAt: now })
          .where(eq(readerWorks.id, existingRw.id));
      } else {
        await tx.insert(readerWorks).values({
          id: crypto.randomUUID(),
          readerId: target.id,
          workId: input.workId,
          status: 'want_to_read',
          difficulty: input.workDifficulty,
          isFavourite: false,
          activeAttemptId: null,
          updatedAt: now,
        });
      }
    }

    await recordAuditLog(tx, {
      familyId: parent.familyId,
      actorId: parent.id,
      action: 'reader.difficulty_updated',
      targetType: input.workId ? 'reader_work' : 'account',
      targetId: input.workId ? `${target.id}:${input.workId}` : target.id,
      details: {
        defaultDifficulty: input.defaultDifficulty ?? null,
        workId: input.workId ?? null,
        workDifficulty: input.workDifficulty ?? null,
      },
    });

    return { ok: true };
  });
}

/**
 * Lists all family works with pending completions, missing exact counts, editions, and reader difficulties.
 */
export async function getParentCatalogueQueue(db: DbOrTx, parent: AuthenticatedAccount) {
  assertParent(parent);

  const [familyCfg, familyWorks, familyReaders] = await Promise.all([
    getFamilySettings(db, parent.familyId),
    db
      .select()
      .from(works)
      .where(eq(works.familyId, parent.familyId))
      .orderBy(desc(works.updatedAt)),
    db
      .select({ id: accounts.id, displayName: accounts.displayName, defaultDifficulty: accounts.defaultDifficulty })
      .from(accounts)
      .where(and(eq(accounts.familyId, parent.familyId), eq(accounts.role, 'reader'))),
  ]);

  const workIds = familyWorks.map((w) => w.id);
  const [allEditions, allAttempts, allReaderWorks] =
    workIds.length > 0
      ? await Promise.all([
          db.select().from(editions).where(inArray(editions.workId, workIds)),
          db
            .select()
            .from(readingAttempts)
            .where(inArray(readingAttempts.workId, workIds))
            .orderBy(asc(readingAttempts.ordinalForWork), asc(readingAttempts.createdAt)),
          db.select().from(readerWorks).where(inArray(readerWorks.workId, workIds)),
        ])
      : [[], [], []];

  const readerNameById = new Map(familyReaders.map((r) => [r.id, r.displayName]));

  const items = familyWorks.map((w) => {
    const wEditions = allEditions.filter((e) => e.workId === w.id);
    const wAttempts = allAttempts.filter((a) => a.workId === w.id && a.status === 'completed');
    const pendingAttempts = wAttempts.filter((a) => a.pricingStatus === 'pending');
    const rwList = allReaderWorks.filter((rw) => rw.workId === w.id);

    const effectiveBandIndex = resolveWorkBandIndex(
      {
        wordCount: w.wordCount,
        wordBandIndex: w.wordBandIndex,
        isConfirmedWordless: w.isConfirmedWordless,
      },
      familyCfg.settings.wordBands,
    );

    return {
      id: w.id,
      title: w.canonicalTitle,
      author: w.author,
      authorKey: w.authorKey,
      seriesName: w.seriesName,
      seriesKey: w.seriesKey,
      seriesOrder: w.seriesOrder,
      seriesTotalVolumes: w.seriesTotalVolumes,
      coverUrl: w.coverUrl,
      wordCount: w.wordCount,
      wordBandIndex: effectiveBandIndex,
      isConfirmedWordless: w.isConfirmedWordless,
      wordSource: w.wordSource,
      wordVerified: w.wordVerified,
      completedAttemptsCount: wAttempts.length,
      pendingAttemptsCount: pendingAttempts.length,
      pendingByReader: pendingAttempts.map((p) => ({
        attemptId: p.id,
        readerId: p.readerId,
        readerName: readerNameById.get(p.readerId) ?? 'Reader',
        ordinal: p.ordinalForWork ?? 1,
        completedAt: (p.completedAt ?? p.updatedAt).toISOString(),
        difficulty: p.difficultySnapshot ?? 'atLevel',
      })),
      readerDifficulties: familyReaders.map((r) => {
        const rw = rwList.find((x) => x.readerId === r.id);
        return {
          readerId: r.id,
          displayName: r.displayName,
          difficulty: (rw?.difficulty ?? r.defaultDifficulty) as Difficulty,
        };
      }),
      editions: wEditions.map((e) => ({
        id: e.id,
        format: e.format,
        isbn: e.isbn,
        provider: e.provider,
        pageCount: e.pageCount,
        publisher: e.publisher,
      })),
    };
  });

  return {
    wordBands: familyCfg.settings.wordBands,
    pendingWorks: items.filter((i) => i.pendingAttemptsCount > 0),
    missingExactWordCountWorks: items.filter(
      (i) => i.wordCount === null && !i.isConfirmedWordless && i.completedAttemptsCount > 0,
    ),
    allWorks: items,
  };
}

export interface ResolveWorkWordInput {
  workId: string;
  wordBandIndex?: number | null;
  wordCount?: number | null;
  isConfirmedWordless?: boolean;
  wordSource?: string | null;
  wordVerified?: boolean;
}

/**
 * Parent updates a work's word band or exact known word count:
 * 1. If a band is resolved, settles ALL pending completions on this work per reader in chronological
 *    order ONCE (using each attempt's preserved difficulty & floor(prev/2) reread chain),
 *    grants crossed ordinal room milestones, and avoids duplicate settlement on repeated saves.
 * 2. If an exact word count is supplied, backfills `word_count_contributions` ONCE per completed
 *    attempt (adjusting rather than duplicating on corrections) WITHOUT altering settled points,
 *    and re-evaluates all 8 Reading Treasures.
 */
export async function resolveWorkWordMetadata(
  db: AppDatabase,
  parent: AuthenticatedAccount,
  input: ResolveWorkWordInput,
) {
  assertParent(parent);

  return withFamilyLock(db, parent.familyId, async (tx) => {
    const [work] = await tx
      .select()
      .from(works)
      .where(and(eq(works.id, input.workId), eq(works.familyId, parent.familyId)))
      .limit(1);

    if (!work) {
      throw new ServiceError(404, 'BOOK_NOT_FOUND', 'Book not found in your family library.');
    }

    const familyCfg = await getFamilySettings(tx, parent.familyId);
    const bands = familyCfg.settings.wordBands;

    let nextWordCount: number | null = work.wordCount;
    let nextWordBandIndex: number | null = work.wordBandIndex;
    let nextConfirmedWordless: boolean = work.isConfirmedWordless;

    if (input.isConfirmedWordless === true) {
      nextConfirmedWordless = true;
      nextWordCount = 0;
      nextWordBandIndex = 0;
    } else if (input.wordCount !== undefined && input.wordCount !== null) {
      if (!Number.isInteger(input.wordCount) || input.wordCount < 0) {
        throw new ServiceError(400, 'INVALID_WORD_COUNT', 'Word count must be zero or a positive whole number.');
      }
      nextWordCount = input.wordCount;
      nextConfirmedWordless = input.wordCount === 0;
      nextWordBandIndex = findWordBandIndex(input.wordCount, bands);
    } else if (input.wordBandIndex !== undefined && input.wordBandIndex !== null) {
      if (!Number.isInteger(input.wordBandIndex) || input.wordBandIndex < 0 || input.wordBandIndex >= bands.length) {
        throw new ServiceError(400, 'INVALID_WORD_BAND', 'Selected word band is out of range.');
      }
      nextWordBandIndex = input.wordBandIndex;
      nextConfirmedWordless = false;
    }

    const now = new Date();
    const nextWordSource =
      input.wordSource !== undefined
        ? input.wordSource
        : nextWordCount !== null
          ? 'Parent confirmed exact count'
          : nextWordBandIndex !== null
            ? 'Parent selected word band'
            : work.wordSource;

    const nextWordVerified =
      input.wordVerified !== undefined ? input.wordVerified : nextWordCount !== null;

    await tx
      .update(works)
      .set({
        wordCount: nextWordCount,
        wordBandIndex: nextWordBandIndex,
        isConfirmedWordless: nextConfirmedWordless,
        wordSource: nextWordSource,
        wordVerified: nextWordVerified,
        updatedAt: now,
      })
      .where(eq(works.id, work.id));

    const resolvedBandIndex = resolveWorkBandIndex(
      {
        wordCount: nextWordCount,
        wordBandIndex: nextWordBandIndex,
        isConfirmedWordless: nextConfirmedWordless,
      },
      bands,
    );

    const allCompletedForWork = await tx
      .select()
      .from(readingAttempts)
      .where(and(eq(readingAttempts.workId, work.id), eq(readingAttempts.status, 'completed')))
      .orderBy(asc(readingAttempts.ordinalForWork), asc(readingAttempts.completedAt));

    const settledResults: Array<{
      readerId: string;
      attemptId: string;
      pointsAwarded: number;
    }> = [];
    const affectedReaderIds = new Set<string>();

    // 1. Settle pending attempts per reader in chronological order
    if (resolvedBandIndex !== null) {
      const byReader = new Map<string, (typeof allCompletedForWork)[number][]>();
      for (const att of allCompletedForWork) {
        const arr = byReader.get(att.readerId) ?? [];
        arr.push(att);
        byReader.set(att.readerId, arr);
      }

      for (const [readerId, readerAttempts] of byReader.entries()) {
        const pending = readerAttempts.filter((a) => a.pricingStatus === 'pending');
        if (pending.length === 0) continue;

        affectedReaderIds.add(readerId);

        const priorSettledAwards = readerAttempts
          .filter((a) => a.pricingStatus === 'settled' && a.pointsAwarded !== null)
          .map((a) => a.pointsAwarded!);

        const settlements = settlePendingAttempts({
          bandIndex: resolvedBandIndex,
          priorSettledAwards,
          pendingAttempts: pending.map((p) => ({
            attemptId: p.id,
            difficulty: (p.difficultySnapshot ?? 'atLevel') as Difficulty,
            settings: familyCfg.settings,
          })),
          fallbackSettings: familyCfg.settings,
        });

        for (const s of settlements) {
          const updated = await tx
            .update(readingAttempts)
            .set({
              pricingStatus: 'settled',
              pointsAwarded: s.pointsAwarded,
              wordBandSnapshot: s.bandIndex,
              updatedAt: now,
            })
            .where(
              and(
                eq(readingAttempts.id, s.attemptId),
                eq(readingAttempts.pricingStatus, 'pending'),
              ),
            )
            .returning({ id: readingAttempts.id });

          if (updated.length > 0) {
            await tx
              .insert(pointLedger)
              .values({
                id: crypto.randomUUID(),
                readerId,
                deltaLifetime: s.pointsAwarded,
                deltaAvailable: s.pointsAwarded,
                reason: 'pending_settle',
                referenceId: s.attemptId,
                operationId: `pending_settle:${s.attemptId}`,
                payloadHash: stablePayloadHash({
                  attemptId: s.attemptId,
                  pointsAwarded: s.pointsAwarded,
                  bandIndex: s.bandIndex,
                }),
                createdAt: now,
              })
              .onConflictDoNothing();

            settledResults.push({
              readerId,
              attemptId: s.attemptId,
              pointsAwarded: s.pointsAwarded,
            });
          }
        }

        // Grant any newly crossed ordinal room milestones for this reader
        const wallet = await computeReaderWallet(tx, readerId);
        const existingUnlocks = await tx
          .select({ milestoneOrdinal: roomUnlocks.milestoneOrdinal })
          .from(roomUnlocks)
          .where(eq(roomUnlocks.readerId, readerId));

        const newGrants = computeNewMilestoneGrants({
          lifetimePoints: wallet.lifetimePoints,
          existingGrantedOrdinals: existingUnlocks.map((u) => u.milestoneOrdinal),
          thresholds: familyCfg.settings.roomUnlocks.thresholds,
        });

        for (const grant of newGrants) {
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
      }
    }

    // 2. Backfill exact known word count contributions ONCE per completed attempt (never changes settled points!)
    if (nextWordCount !== null && nextWordCount >= 0) {
      for (const att of allCompletedForWork) {
        affectedReaderIds.add(att.readerId);
        await tx
          .insert(wordCountContributions)
          .values({
            id: crypto.randomUUID(),
            readerId: att.readerId,
            attemptId: att.id,
            countedWords: nextWordCount,
            updatedAt: now,
          })
          .onConflictDoUpdate({
            target: wordCountContributions.attemptId,
            set: {
              countedWords: nextWordCount,
              updatedAt: now,
            },
          });

        await tx
          .update(readingAttempts)
          .set({ exactWordCountSnapshot: nextWordCount, updatedAt: now })
          .where(eq(readingAttempts.id, att.id));
      }
    }

    // 3. Re-evaluate Reading Treasures for every affected reader
    for (const readerId of affectedReaderIds) {
      await syncReaderTreasuresInTx(tx, readerId);
    }

    await recordAuditLog(tx, {
      familyId: parent.familyId,
      actorId: parent.id,
      action: 'work.word_metadata_resolved',
      targetType: 'work',
      targetId: work.id,
      details: {
        title: work.canonicalTitle,
        wordCount: nextWordCount,
        wordBandIndex: resolvedBandIndex,
        isConfirmedWordless: nextConfirmedWordless,
        settledCount: settledResults.length,
      },
    });

    return {
      workId: work.id,
      wordCount: nextWordCount,
      wordBandIndex: resolvedBandIndex,
      isConfirmedWordless: nextConfirmedWordless,
      settledAttempts: settledResults,
      affectedReaderIds: Array.from(affectedReaderIds),
    };
  });
}

/**
 * Updates a work's metadata, author key, or series definition, and re-evaluates
 * author & series Reading Treasures for all readers who finished it.
 */
export async function updateWorkMetadataAndSeries(
  db: AppDatabase,
  parent: AuthenticatedAccount,
  input: {
    workId: string;
    canonicalTitle?: string;
    author?: string;
    authorKey?: string | null;
    seriesName?: string | null;
    seriesKey?: string | null;
    seriesOrder?: number | null;
    seriesTotalVolumes?: number | null;
    coverUrl?: string | null;
  },
) {
  assertParent(parent);

  return withFamilyLock(db, parent.familyId, async (tx) => {
    const [work] = await tx
      .select()
      .from(works)
      .where(and(eq(works.id, input.workId), eq(works.familyId, parent.familyId)))
      .limit(1);

    if (!work) {
      throw new ServiceError(404, 'BOOK_NOT_FOUND', 'Book not found in your family library.');
    }

    const nextTitle = input.canonicalTitle !== undefined ? input.canonicalTitle.trim() : work.canonicalTitle;
    if (!nextTitle) throw new ServiceError(400, 'INVALID_TITLE', 'Book title cannot be blank.');

    const nextAuthor = input.author !== undefined ? input.author.trim() : work.author;
    if (!nextAuthor) throw new ServiceError(400, 'INVALID_AUTHOR', 'Author name cannot be blank.');

    const nextAuthorKey =
      input.authorKey !== undefined
        ? input.authorKey?.trim() || null
        : input.author !== undefined
          ? normalizeAuthorKey(nextAuthor)
          : work.authorKey;

    const nextSeriesName =
      input.seriesName !== undefined ? input.seriesName?.trim() || null : work.seriesName;
    const nextSeriesKey =
      input.seriesKey !== undefined
        ? input.seriesKey?.trim() || null
        : input.seriesName !== undefined
          ? normalizeSeriesKey(nextSeriesName)
          : work.seriesKey;

    if (
      input.seriesTotalVolumes !== undefined &&
      input.seriesTotalVolumes !== null &&
      (!Number.isInteger(input.seriesTotalVolumes) || input.seriesTotalVolumes <= 0)
    ) {
      throw new ServiceError(
        400,
        'INVALID_SERIES_TOTAL',
        'Total books in series must be a positive whole number.',
      );
    }

    const nextCoverUrl =
      input.coverUrl !== undefined ? sanitizeCoverUrl(input.coverUrl) : work.coverUrl;

    await tx
      .update(works)
      .set({
        canonicalTitle: nextTitle,
        author: nextAuthor,
        authorKey: nextAuthorKey,
        seriesName: nextSeriesName,
        seriesKey: nextSeriesKey,
        seriesOrder: input.seriesOrder !== undefined ? input.seriesOrder : work.seriesOrder,
        seriesTotalVolumes:
          input.seriesTotalVolumes !== undefined
            ? input.seriesTotalVolumes
            : work.seriesTotalVolumes,
        coverUrl: nextCoverUrl,
        updatedAt: new Date(),
      })
      .where(eq(works.id, work.id));

    // Re-evaluate treasures for all readers who have finished this work
    const completedReaders = await tx
      .select({ readerId: readingAttempts.readerId })
      .from(readingAttempts)
      .where(and(eq(readingAttempts.workId, work.id), eq(readingAttempts.status, 'completed')));
    const uniqueReaderIds = Array.from(new Set(completedReaders.map((r) => r.readerId)));
    for (const rid of uniqueReaderIds) {
      await syncReaderTreasuresInTx(tx, rid);
    }

    await recordAuditLog(tx, {
      familyId: parent.familyId,
      actorId: parent.id,
      action: 'work.metadata_updated',
      targetType: 'work',
      targetId: work.id,
      details: {
        title: nextTitle,
        author: nextAuthor,
        seriesName: nextSeriesName,
        seriesTotalVolumes: input.seriesTotalVolumes ?? work.seriesTotalVolumes,
      },
    });

    const [updated] = await tx.select().from(works).where(eq(works.id, work.id)).limit(1);
    return { work: updated! };
  });
}

/**
 * Previews the impact of merging duplicate work `sourceWorkId` into `targetWorkId`.
 */
export async function previewMergeWorks(
  db: DbOrTx,
  parent: AuthenticatedAccount,
  input: { sourceWorkId: string; targetWorkId: string },
) {
  assertParent(parent);

  if (input.sourceWorkId === input.targetWorkId) {
    throw new ServiceError(400, 'SAME_WORK', 'Choose two different books to merge.');
  }

  const [sourceWork] = await db
    .select()
    .from(works)
    .where(and(eq(works.id, input.sourceWorkId), eq(works.familyId, parent.familyId)))
    .limit(1);
  const [targetWork] = await db
    .select()
    .from(works)
    .where(and(eq(works.id, input.targetWorkId), eq(works.familyId, parent.familyId)))
    .limit(1);

  if (!sourceWork || !targetWork) {
    throw new ServiceError(404, 'BOOK_NOT_FOUND', 'Both books must belong to your family library.');
  }

  const [sourceEditions, attempts, readers] = await Promise.all([
    db.select().from(editions).where(eq(editions.workId, sourceWork.id)),
    db
      .select()
      .from(readingAttempts)
      .where(inArray(readingAttempts.workId, [sourceWork.id, targetWork.id])),
    db
      .select({ id: accounts.id, displayName: accounts.displayName })
      .from(accounts)
      .where(and(eq(accounts.familyId, parent.familyId), eq(accounts.role, 'reader'))),
  ]);

  const readerImpacts = readers
    .map((r) => {
      const rAttempts = attempts.filter((a) => a.readerId === r.id);
      const sourceCompleted = rAttempts.filter(
        (a) => a.workId === sourceWork.id && a.status === 'completed',
      ).length;
      const targetCompleted = rAttempts.filter(
        (a) => a.workId === targetWork.id && a.status === 'completed',
      ).length;
      const bothActive =
        rAttempts.some((a) => a.workId === sourceWork.id && a.status === 'active') &&
        rAttempts.some((a) => a.workId === targetWork.id && a.status === 'active');

      return {
        readerId: r.id,
        displayName: r.displayName,
        sourceCompletionsPreserved: sourceCompleted,
        targetCompletionsPreserved: targetCompleted,
        combinedCompletions: sourceCompleted + targetCompleted,
        duplicateActiveAttemptToMerge: bothActive,
        pastPointsRevoked: 0,
      };
    })
    .filter((i) => i.sourceCompletionsPreserved > 0 || i.targetCompletionsPreserved > 0 || i.duplicateActiveAttemptToMerge);

  return {
    sourceWork: { id: sourceWork.id, title: sourceWork.canonicalTitle, author: sourceWork.author },
    targetWork: { id: targetWork.id, title: targetWork.canonicalTitle, author: targetWork.author },
    editionsToMove: sourceEditions.length,
    readerImpacts,
    summary:
      'All dated completions and historic point awards are preserved. Future finishes of either edition will share one reading history and count as rereads.',
  };
}

/**
 * Atomically merges duplicate work `sourceWorkId` into `targetWorkId`, preserving all dated
 * completions and historic grants while unifying future reread history.
 */
export async function mergeWorks(
  db: AppDatabase,
  parent: AuthenticatedAccount,
  input: { sourceWorkId: string; targetWorkId: string },
) {
  assertParent(parent);

  if (input.sourceWorkId === input.targetWorkId) {
    throw new ServiceError(400, 'SAME_WORK', 'Choose two different books to merge.');
  }

  return withFamilyLock(db, parent.familyId, async (tx) => {
    const [sourceWork] = await tx
      .select()
      .from(works)
      .where(and(eq(works.id, input.sourceWorkId), eq(works.familyId, parent.familyId)))
      .limit(1);
    const [targetWork] = await tx
      .select()
      .from(works)
      .where(and(eq(works.id, input.targetWorkId), eq(works.familyId, parent.familyId)))
      .limit(1);

    if (!sourceWork || !targetWork) {
      throw new ServiceError(404, 'BOOK_NOT_FOUND', 'Both books must belong to your family library.');
    }

    // 1. Move non-colliding editions to targetWork
    const [srcEditions, tgtEditions] = await Promise.all([
      tx.select().from(editions).where(eq(editions.workId, sourceWork.id)),
      tx.select().from(editions).where(eq(editions.workId, targetWork.id)),
    ]);
    const tgtEdKeys = new Set(tgtEditions.map((e) => `${e.provider}:${e.providerId}`));

    for (const ed of srcEditions) {
      const k = `${ed.provider}:${ed.providerId}`;
      if (tgtEdKeys.has(k)) {
        await tx
          .update(readingAttempts)
          .set({ editionId: null })
          .where(eq(readingAttempts.editionId, ed.id));
        await tx.delete(editions).where(eq(editions.id, ed.id));
      } else {
        await tx
          .update(editions)
          .set({ workId: targetWork.id })
          .where(eq(editions.id, ed.id));
      }
    }

    // 2. Merge reading attempts per reader preserving chronological ordinals without unique collision
    const allAttempts = await tx
      .select()
      .from(readingAttempts)
      .where(inArray(readingAttempts.workId, [sourceWork.id, targetWork.id]))
      .orderBy(asc(readingAttempts.completedAt), asc(readingAttempts.createdAt));

    const affectedReaders = new Set<string>(allAttempts.map((a) => a.readerId));
    const now = new Date();

    for (const readerId of affectedReaders) {
      const rAttempts = allAttempts.filter((a) => a.readerId === readerId);
      const tgtActive = rAttempts.find((a) => a.workId === targetWork.id && a.status === 'active');
      const srcActive = rAttempts.find((a) => a.workId === sourceWork.id && a.status === 'active');

      if (srcActive) {
        if (tgtActive) {
          await tx
            .update(readingAttempts)
            .set({ status: 'cancelled', workId: targetWork.id, updatedAt: now })
            .where(eq(readingAttempts.id, srcActive.id));
        } else {
          await tx
            .update(readingAttempts)
            .set({ workId: targetWork.id, updatedAt: now })
            .where(eq(readingAttempts.id, srcActive.id));
        }
      }

      // Move cancelled attempts
      for (const att of rAttempts.filter((a) => a.workId === sourceWork.id && a.status === 'cancelled')) {
        await tx
          .update(readingAttempts)
          .set({ workId: targetWork.id, updatedAt: now })
          .where(eq(readingAttempts.id, att.id));
      }

      // Re-index completed attempts cleanly without hitting (readerId, workId, ordinalForWork) unique conflict
      const combinedCompleted = rAttempts.filter((a) => a.status === 'completed');
      for (let idx = 0; idx < combinedCompleted.length; idx++) {
        await tx
          .update(readingAttempts)
          .set({
            workId: targetWork.id,
            ordinalForWork: 100000 + idx,
            updatedAt: now,
          })
          .where(eq(readingAttempts.id, combinedCompleted[idx]!.id));
      }
      for (let idx = 0; idx < combinedCompleted.length; idx++) {
        await tx
          .update(readingAttempts)
          .set({
            ordinalForWork: idx + 1,
            updatedAt: now,
          })
          .where(eq(readingAttempts.id, combinedCompleted[idx]!.id));
      }
    }

    // 3. Merge reader_works rows
    const srcRws = await tx
      .select()
      .from(readerWorks)
      .where(eq(readerWorks.workId, sourceWork.id));
    for (const srcRw of srcRws) {
      affectedReaders.add(srcRw.readerId);
      const [tgtRw] = await tx
        .select()
        .from(readerWorks)
        .where(and(eq(readerWorks.readerId, srcRw.readerId), eq(readerWorks.workId, targetWork.id)))
        .limit(1);

      if (!tgtRw) {
        await tx
          .update(readerWorks)
          .set({ workId: targetWork.id, updatedAt: now })
          .where(eq(readerWorks.id, srcRw.id));
      } else {
        const mergedFav = tgtRw.isFavourite || srcRw.isFavourite;
        const mergedActive = tgtRw.activeAttemptId ?? srcRw.activeAttemptId;
        const mergedStatus = mergedActive
          ? 'reading'
          : tgtRw.status === 'finished' || srcRw.status === 'finished'
            ? 'finished'
            : 'want_to_read';
        await tx
          .update(readerWorks)
          .set({
            isFavourite: mergedFav,
            activeAttemptId: mergedActive,
            status: mergedStatus,
            updatedAt: now,
          })
          .where(eq(readerWorks.id, tgtRw.id));
        await tx.delete(readerWorks).where(eq(readerWorks.id, srcRw.id));
      }
    }

    // 4. Fill missing metadata on targetWork from sourceWork if helpful
    await tx
      .update(works)
      .set({
        coverUrl: targetWork.coverUrl ?? sourceWork.coverUrl,
        wordCount: targetWork.wordCount ?? sourceWork.wordCount,
        wordBandIndex: targetWork.wordBandIndex ?? sourceWork.wordBandIndex,
        updatedAt: now,
      })
      .where(eq(works.id, targetWork.id));

    // 5. Delete merged source work
    await tx.delete(works).where(eq(works.id, sourceWork.id));

    for (const rid of affectedReaders) {
      await syncReaderTreasuresInTx(tx, rid);
    }

    await recordAuditLog(tx, {
      familyId: parent.familyId,
      actorId: parent.id,
      action: 'work.merged',
      targetType: 'work',
      targetId: targetWork.id,
      details: {
        sourceWorkId: sourceWork.id,
        sourceTitle: sourceWork.canonicalTitle,
        targetTitle: targetWork.canonicalTitle,
      },
    });

    return { merged: true, targetWorkId: targetWork.id, deletedSourceWorkId: sourceWork.id };
  });
}

/**
 * Validates proposed balance settings and computes a clear non-destructive impact preview.
 */
export async function previewFamilyBalanceSettingsUpdate(
  db: DbOrTx,
  parent: AuthenticatedAccount,
  proposedRaw: unknown,
) {
  assertParent(parent);

  const validated = validateBalanceSettings(proposedRaw);
  if (!validated.valid) {
    throw new ServiceError(400, 'INVALID_BALANCE_SETTINGS', validated.errors[0]!, {
      errors: validated.errors,
    });
  }

  const currentCfg = await getFamilySettings(db, parent.familyId);
  const readers = await db
    .select({ id: accounts.id, displayName: accounts.displayName })
    .from(accounts)
    .where(and(eq(accounts.familyId, parent.familyId), eq(accounts.role, 'reader')));

  const readerStates = await Promise.all(
    readers.map(async (r) => {
      const [wallet, unlocks] = await Promise.all([
        computeReaderWallet(db, r.id),
        db
          .select({ milestoneOrdinal: roomUnlocks.milestoneOrdinal })
          .from(roomUnlocks)
          .where(eq(roomUnlocks.readerId, r.id)),
      ]);
      return {
        readerId: r.id,
        displayName: r.displayName,
        lifetimePoints: wallet.lifetimePoints,
        existingGrantedOrdinals: unlocks.map((u) => u.milestoneOrdinal),
      };
    }),
  );

  const impact = computeBalanceChangeImpact(
    currentCfg.settings,
    validated.value,
    readerStates,
  );

  return {
    currentRevision: currentCfg.revision,
    validatedSettings: validated.value,
    impact,
  };
}

/**
 * Saves validated balance settings for the family and grants any newly crossed missing ordinal
 * milestones (lowering thresholds grants missing choices once; raising never revokes anything).
 */
export async function updateFamilyBalanceSettings(
  db: AppDatabase,
  parent: AuthenticatedAccount,
  proposedRaw: unknown,
  expectedRevision?: number,
) {
  assertParent(parent);

  const validated = validateBalanceSettings(proposedRaw);
  if (!validated.valid) {
    throw new ServiceError(400, 'INVALID_BALANCE_SETTINGS', validated.errors[0]!, {
      errors: validated.errors,
    });
  }
  const newSettings: BalanceSettings = validated.value;

  return withFamilyLock(db, parent.familyId, async (tx) => {
    const currentCfg = await getFamilySettings(tx, parent.familyId);
    if (expectedRevision !== undefined && expectedRevision !== currentCfg.revision) {
      throw new ServiceError(
        409,
        'STALE_REVISION',
        'Balance settings were updated elsewhere. Reload to review the latest version.',
        { currentRevision: currentCfg.revision },
      );
    }

    const nextRevision = currentCfg.revision + 1;
    const now = new Date();

    await tx
      .update(familySettings)
      .set({
        revision: nextRevision,
        settingsJson: toEditableBalanceSettings(newSettings),
        updatedBy: parent.id,
        updatedAt: now,
      })
      .where(eq(familySettings.familyId, parent.familyId));

    // Grant any newly crossed missing ordinal milestones for every reader in the family
    const readers = await tx
      .select({ id: accounts.id, displayName: accounts.displayName })
      .from(accounts)
      .where(and(eq(accounts.familyId, parent.familyId), eq(accounts.role, 'reader')));

    const newlyGrantedByReader: Array<{ readerId: string; ordinals: number[] }> = [];
    for (const r of readers) {
      const [wallet, unlocks] = await Promise.all([
        computeReaderWallet(tx, r.id),
        tx
          .select({ milestoneOrdinal: roomUnlocks.milestoneOrdinal })
          .from(roomUnlocks)
          .where(eq(roomUnlocks.readerId, r.id)),
      ]);

      const grants = computeNewMilestoneGrants({
        lifetimePoints: wallet.lifetimePoints,
        existingGrantedOrdinals: unlocks.map((u) => u.milestoneOrdinal),
        thresholds: newSettings.roomUnlocks.thresholds,
      });

      for (const g of grants) {
        await tx
          .insert(roomUnlocks)
          .values({
            id: crypto.randomUUID(),
            readerId: r.id,
            milestoneOrdinal: g.milestoneOrdinal,
            thresholdPointsSnapshot: g.thresholdPointsSnapshot,
            earnedAt: now,
            roomId: null,
            claimedAt: null,
          })
          .onConflictDoNothing();
      }

      if (grants.length > 0) {
        newlyGrantedByReader.push({
          readerId: r.id,
          ordinals: grants.map((g) => g.milestoneOrdinal),
        });
      }
    }

    await recordAuditLog(tx, {
      familyId: parent.familyId,
      actorId: parent.id,
      action: 'settings.balance_updated',
      targetType: 'family_settings',
      targetId: parent.familyId,
      details: {
        previousRevision: currentCfg.revision,
        newRevision: nextRevision,
        newlyGrantedByReader,
      },
    });

    return {
      revision: nextRevision,
      settings: newSettings,
      newlyGrantedByReader,
    };
  });
}

export async function getFamilyAuditLogs(
  db: DbOrTx,
  parent: AuthenticatedAccount,
  limit = 50,
) {
  assertParent(parent);

  const rows = await db
    .select({
      id: auditLogs.id,
      action: auditLogs.action,
      targetType: auditLogs.targetType,
      targetId: auditLogs.targetId,
      details: auditLogs.detailsJson,
      createdAt: auditLogs.createdAt,
      actorDisplayName: accounts.displayName,
    })
    .from(auditLogs)
    .innerJoin(accounts, eq(auditLogs.actorId, accounts.id))
    .where(eq(auditLogs.familyId, parent.familyId))
    .orderBy(desc(auditLogs.createdAt))
    .limit(Math.min(Math.max(limit, 1), 200));

  return rows.map((r) => ({
    id: r.id,
    action: r.action,
    targetType: r.targetType,
    targetId: r.targetId,
    details: r.details,
    actorDisplayName: r.actorDisplayName,
    createdAt: r.createdAt.toISOString(),
  }));
}

/**
 * Exports ONLY the signed-in family's reading history, catalogue, settings, and rewards as JSON.
 * Strictly strips ALL credentials, password hashes, session tokens, and visit secrets!
 */
export async function exportFamilyReadingData(
  db: DbOrTx,
  parent: AuthenticatedAccount,
) {
  assertParent(parent);

  const [familyRows, familyCfg, readerRows, workRows] = await Promise.all([
    db.select().from(families).where(eq(families.id, parent.familyId)).limit(1),
    getFamilySettings(db, parent.familyId),
    db
      .select({
        id: accounts.id,
        displayName: accounts.displayName,
        playerId: accounts.playerId,
        defaultDifficulty: accounts.defaultDifficulty,
        createdAt: accounts.createdAt,
      })
      .from(accounts)
      .where(and(eq(accounts.familyId, parent.familyId), eq(accounts.role, 'reader')))
      .orderBy(asc(accounts.createdAt)),
    db
      .select()
      .from(works)
      .where(eq(works.familyId, parent.familyId))
      .orderBy(asc(works.canonicalTitle)),
  ]);

  const workIds = workRows.map((w) => w.id);
  const editionRows =
    workIds.length > 0
      ? await db.select().from(editions).where(inArray(editions.workId, workIds))
      : [];

  const readerExports = await Promise.all(
    readerRows.map(async (r) => {
      const [wallet, rwRows, attemptRows, unlockRows, treasureRows, contribRows] =
        await Promise.all([
          computeReaderWallet(db, r.id),
          db.select().from(readerWorks).where(eq(readerWorks.readerId, r.id)),
          db
            .select()
            .from(readingAttempts)
            .where(eq(readingAttempts.readerId, r.id))
            .orderBy(asc(readingAttempts.createdAt)),
          db
            .select()
            .from(roomUnlocks)
            .where(eq(roomUnlocks.readerId, r.id))
            .orderBy(asc(roomUnlocks.milestoneOrdinal)),
          db.select().from(readerTreasures).where(eq(readerTreasures.readerId, r.id)),
          db
            .select()
            .from(wordCountContributions)
            .where(eq(wordCountContributions.readerId, r.id)),
        ]);

      return {
        readerId: r.id,
        displayName: r.displayName,
        playerId: r.playerId,
        defaultDifficulty: r.defaultDifficulty,
        createdAt: r.createdAt.toISOString(),
        wallet,
        knownWordsTotal: contribRows.reduce((sum, c) => sum + c.countedWords, 0),
        books: rwRows.map((rw) => ({
          workId: rw.workId,
          status: rw.status,
          difficulty: rw.difficulty,
          isFavourite: rw.isFavourite,
        })),
        readingHistory: attemptRows.map((a) => ({
          attemptId: a.id,
          workId: a.workId,
          format: a.format,
          status: a.status,
          ordinalForWork: a.ordinalForWork,
          completedAt: a.completedAt?.toISOString() ?? null,
          pricingStatus: a.pricingStatus,
          difficultySnapshot: a.difficultySnapshot,
          wordBandSnapshot: a.wordBandSnapshot,
          exactWordCountSnapshot: a.exactWordCountSnapshot,
          pointsAwarded: a.pointsAwarded,
        })),
        roomUnlocks: unlockRows.map((u) => ({
          milestoneOrdinal: u.milestoneOrdinal,
          thresholdPointsSnapshot: u.thresholdPointsSnapshot,
          roomId: u.roomId,
          earnedAt: u.earnedAt.toISOString(),
          claimedAt: u.claimedAt?.toISOString() ?? null,
        })),
        treasures: treasureRows.map((t) => ({
          treasureId: t.treasureId,
          earnedAt: t.earnedAt.toISOString(),
          displayedRoomId: t.displayedRoomId,
          displayedSlotId: t.displayedSlotId,
        })),
      };
    }),
  );

  return {
    exportedAt: new Date().toISOString(),
    exportVersion: 1,
    family: {
      id: parent.familyId,
      name: familyRows[0]?.name ?? 'Family',
    },
    balanceSettings: {
      revision: familyCfg.revision,
      settings: familyCfg.settings,
    },
    catalogue: workRows.map((w) => ({
      id: w.id,
      title: w.canonicalTitle,
      author: w.author,
      authorKey: w.authorKey,
      seriesName: w.seriesName,
      seriesKey: w.seriesKey,
      seriesOrder: w.seriesOrder,
      seriesTotalVolumes: w.seriesTotalVolumes,
      wordCount: w.wordCount,
      wordBandIndex: w.wordBandIndex,
      isConfirmedWordless: w.isConfirmedWordless,
      wordSource: w.wordSource,
      wordVerified: w.wordVerified,
      editions: editionRows
        .filter((e) => e.workId === w.id)
        .map((e) => ({
          id: e.id,
          format: e.format,
          isbn: e.isbn,
          provider: e.provider,
          pageCount: e.pageCount,
          publisher: e.publisher,
        })),
    })),
    readers: readerExports,
  };
}
