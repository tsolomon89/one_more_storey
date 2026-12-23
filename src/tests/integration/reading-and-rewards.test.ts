import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createIsolatedTestDb, type DbConnectionHandle } from '@/db';
import { seedFixtureWorks, seedSyntheticFamily, type SeededFamilyResult, type SeededFixtureWorks } from '@/db/fixtures';
import {
  ServiceError,
  confirmFinishReading,
  getReaderBookDetail,
  getReaderHouseState,
  listReaderBooks,
  resolveWorkWordMetadata,
  startReadingAttempt,
  updateReadingProgress,
} from '@/server/services';
import type { AuthenticatedAccount } from '@/server/auth';

describe('Integration: Reading, scoring, pending backfill, concurrency & idempotency', () => {
  let handle: DbConnectionHandle;
  let family: SeededFamilyResult;
  let works: SeededFixtureWorks;
  let parentAccount: AuthenticatedAccount;

  beforeEach(async () => {
    handle = await createIsolatedTestDb();
    family = await seedSyntheticFamily(handle.db);
    works = await seedFixtureWorks(handle.db, family.familyId);
    parentAccount = {
      id: family.parent.id,
      familyId: family.familyId,
      role: 'parent',
      username: family.parent.username,
      displayName: family.parent.displayName,
      playerId: family.parent.playerId,
      defaultDifficulty: 'atLevel',
      active: true,
    };
  });

  afterEach(async () => {
    await handle.close();
  });

  it('proves first-login state, 60%/100% non-paying progress, alternating print/Kindle reread decay, and two-reader isolation', async () => {
    // 1. Fresh account: only Living Room open, 0 points, empty shelf
    const initialA = await getReaderHouseState(handle.db, family.readerA.id);
    expect(initialA.milestones.openRoomIds).toEqual(['living-room']);
    expect(initialA.milestones.unclaimedKeysCount).toBe(0);
    expect(initialA.wallet).toEqual({ lifetimePoints: 0, availablePoints: 0 });
    expect(initialA.shelf.totalDistinctFinished).toBe(0);

    // 2. Start Willow Wood (687 words, atLevel -> 40 pts), log page 24/40 = 60% -> 0 pts
    const started = await startReadingAttempt(handle.db, family.readerA.id, {
      workId: works.willowWoodId,
      format: 'paper',
      totalPages: 40,
    });
    expect(started.alreadyActive).toBe(false);
    expect(started.quote).toMatchObject({ status: 'known', points: 40 });

    // Accidental double-tap returns same active attempt without creating duplicate
    const doubleTap = await startReadingAttempt(handle.db, family.readerA.id, {
      workId: works.willowWoodId,
      format: 'paper',
    });
    expect(doubleTap.alreadyActive).toBe(true);
    expect(doubleTap.attempt.id).toBe(started.attempt.id);

    const p60 = await updateReadingProgress(handle.db, family.readerA.id, {
      workId: works.willowWoodId,
      format: 'paper',
      currentPage: 24,
      totalPages: 40,
    });
    expect(p60.attempt.percentRead).toBe(60);
    expect(p60.pointsAwarded).toBe(0);

    // Kindle 100% STILL earns 0 until explicit finish confirmation
    const p100 = await updateReadingProgress(handle.db, family.readerA.id, {
      workId: works.willowWoodId,
      format: 'kindle',
      percentRead: 100,
    });
    expect(p100.attempt.percentRead).toBe(100);
    expect(p100.pointsAwarded).toBe(0);
    expect((await getReaderHouseState(handle.db, family.readerA.id)).wallet.lifetimePoints).toBe(0);

    // 3. Confirm finish 1 + alternating print & Kindle rereads -> 40, 20, 10, 5, 2, 1, 0, 0
    const expectedDecay = [40, 20, 10, 5, 2, 1, 0, 0];
    const formats: Array<'paper' | 'kindle'> = [
      'paper',
      'kindle',
      'paper',
      'kindle',
      'paper',
      'kindle',
      'paper',
      'kindle',
    ];

    let runningTotal = 0;
    for (let i = 0; i < expectedDecay.length; i++) {
      if (i > 0) {
        await startReadingAttempt(handle.db, family.readerA.id, {
          workId: works.willowWoodId,
          format: formats[i]!,
        });
      }
      const fin = await confirmFinishReading(handle.db, family.readerA.id, {
        workId: works.willowWoodId,
        operationId: `ww-finish-${i}`,
        expectedQuote: { status: 'known', points: expectedDecay[i]! },
      });
      runningTotal += expectedDecay[i]!;
      expect(fin.pointsAwarded).toBe(expectedDecay[i]);
      expect(fin.ordinalForWork).toBe(i + 1);
      expect(fin.wallet.lifetimePoints).toBe(runningTotal);
      if (i === 0) {
        expect(fin.newlyEarnedTreasures).toContain('golden-bookmark');
      } else {
        expect(fin.newlyEarnedTreasures).not.toContain('golden-bookmark');
      }
    }

    // One spine remains on shelf with 8 dated completions
    const houseA = await getReaderHouseState(handle.db, family.readerA.id);
    expect(houseA.shelf.totalDistinctFinished).toBe(1);
    const detailA = await getReaderBookDetail(handle.db, family.readerA.id, works.willowWoodId);
    expect(detailA.history).toHaveLength(8);
    expect(detailA.history.map((h) => h.pointsAwarded)).toEqual(expectedDecay);

    // 4. Reader B is completely isolated and earns their own full first-read 40 points
    const houseB = await getReaderHouseState(handle.db, family.readerB.id);
    expect(houseB.wallet).toEqual({ lifetimePoints: 0, availablePoints: 0 });
    expect(houseB.shelf.totalDistinctFinished).toBe(0);

    await startReadingAttempt(handle.db, family.readerB.id, {
      workId: works.willowWoodId,
      format: 'paper',
    });
    const finB = await confirmFinishReading(handle.db, family.readerB.id, {
      workId: works.willowWoodId,
      operationId: 'b-ww-1',
    });
    expect(finB.pointsAwarded).toBe(40);
    expect(finB.newlyEarnedTreasures).toContain('golden-bookmark');
  });

  it('handles unknown length (pending) + reread pending -> parent band resolution once -> later exact word count backfill', async () => {
    // Finish unknown length twice (first + reread)
    await startReadingAttempt(handle.db, family.readerA.id, {
      workId: works.unknownLengthId,
      format: 'paper',
    });
    const f1 = await confirmFinishReading(handle.db, family.readerA.id, {
      workId: works.unknownLengthId,
      operationId: 'unk-1',
      expectedQuote: { status: 'pending', points: null },
    });
    expect(f1.pricingStatus).toBe('pending');
    expect(f1.pointsAwarded).toBeNull();
    expect(f1.wallet.lifetimePoints).toBe(0);
    expect(f1.newlyEarnedTreasures).toContain('golden-bookmark');

    await startReadingAttempt(handle.db, family.readerA.id, {
      workId: works.unknownLengthId,
      format: 'kindle',
    });
    const f2 = await confirmFinishReading(handle.db, family.readerA.id, {
      workId: works.unknownLengthId,
      operationId: 'unk-2',
      expectedQuote: { status: 'pending', points: null },
    });
    expect(f2.pricingStatus).toBe('pending');
    expect(f2.ordinalForWork).toBe(2);

    // Confirmed wordless (0 words) is DISTINCT from unknown -> pays band 0 (10 pts) immediately!
    await startReadingAttempt(handle.db, family.readerB.id, {
      workId: works.wordlessBookId,
      format: 'paper',
    });
    const wordlessFinish = await confirmFinishReading(handle.db, family.readerB.id, {
      workId: works.wordlessBookId,
      operationId: 'wordless-1',
    });
    expect(wordlessFinish.pricingStatus).toBe('settled');
    expect(wordlessFinish.pointsAwarded).toBe(10);

    // Parent sets band index 4 (501-1000 words -> 40 base atLevel) -> resolves 40 then 20 ONCE
    const res1 = await resolveWorkWordMetadata(handle.db, parentAccount, {
      workId: works.unknownLengthId,
      wordBandIndex: 4,
    });
    expect(res1.settledAttempts.map((s) => s.pointsAwarded)).toEqual([40, 20]);

    const afterSettle = await getReaderHouseState(handle.db, family.readerA.id);
    expect(afterSettle.wallet).toEqual({ lifetimePoints: 60, availablePoints: 60 });
    expect(afterSettle.milestones.unclaimedKeysCount).toBe(1);
    expect(afterSettle.treasures.stats.totalKnownWords).toBe(0); // Band NEVER invents known words!
    expect(afterSettle.treasures.stats.hasQualifiedWordCount).toBe(true);

    // Duplicate parent save grants NOTHING new
    const resDup = await resolveWorkWordMetadata(handle.db, parentAccount, {
      workId: works.unknownLengthId,
      wordBandIndex: 4,
    });
    expect(resDup.settledAttempts).toHaveLength(0);
    expect((await getReaderHouseState(handle.db, family.readerA.id)).wallet.lifetimePoints).toBe(60);

    // Parent confirms exact word count 687 later -> 1,374 known words across 2 reads, points STILL 60!
    await resolveWorkWordMetadata(handle.db, parentAccount, {
      workId: works.unknownLengthId,
      wordCount: 687,
    });
    const afterExact = await getReaderHouseState(handle.db, family.readerA.id);
    expect(afterExact.wallet.lifetimePoints).toBe(60);
    expect(afterExact.treasures.stats.totalKnownWords).toBe(1374);
    expect(afterExact.treasures.stats.hasQualifiedWordCount).toBe(false);

    // Re-updating exact word count adjusts contribution once (not adding on top!)
    await resolveWorkWordMetadata(handle.db, parentAccount, {
      workId: works.unknownLengthId,
      wordCount: 700,
    });
    const afterCorrection = await getReaderHouseState(handle.db, family.readerA.id);
    expect(afterCorrection.treasures.stats.totalKnownWords).toBe(1400);
    expect(afterCorrection.wallet.lifetimePoints).toBe(60);
  });

  it('enforces stale-quote rejection (409), idempotency replay/conflict, and concurrent dual-device finish serialization', async () => {
    await startReadingAttempt(handle.db, family.readerA.id, {
      workId: works.willowWoodId,
      format: 'paper',
    });

    // Stale quote mismatch returns 409 STALE_QUOTE with live quote and does NOT commit!
    await expect(
      confirmFinishReading(handle.db, family.readerA.id, {
        workId: works.willowWoodId,
        operationId: 'stale-op',
        expectedQuote: { status: 'known', points: 999 },
      }),
    ).rejects.toMatchObject({
      status: 409,
      code: 'STALE_QUOTE',
      details: { updatedQuote: expect.objectContaining({ status: 'known', points: 40 }) },
    });

    // Two concurrent finish calls with DIFFERENT operation IDs (simulating two devices racing!)
    const [r1, r2] = await Promise.allSettled([
      confirmFinishReading(handle.db, family.readerA.id, {
        workId: works.willowWoodId,
        operationId: 'device-1-op',
        expectedQuote: { status: 'known', points: 40 },
      }),
      confirmFinishReading(handle.db, family.readerA.id, {
        workId: works.willowWoodId,
        operationId: 'device-2-op',
        expectedQuote: { status: 'known', points: 40 },
      }),
    ]);

    const fulfilled = [r1, r2].filter((r) => r.status === 'fulfilled');
    const rejected = [r1, r2].filter((r) => r.status === 'rejected');
    expect(fulfilled).toHaveLength(1);
    expect(rejected).toHaveLength(1);
    expect((rejected[0] as PromiseRejectedResult).reason).toMatchObject({
      status: 409,
      code: 'NO_ACTIVE_ATTEMPT',
    });

    const winningOpId =
      r1.status === 'fulfilled' ? 'device-1-op' : 'device-2-op';

    // Exact idempotency replay with same opId + same payload succeeds and returns cached result
    const replay = await confirmFinishReading(handle.db, family.readerA.id, {
      workId: works.willowWoodId,
      operationId: winningOpId,
      expectedQuote: { status: 'known', points: 40 },
    });
    expect(replay.replayed).toBe(true);
    expect(replay.pointsAwarded).toBe(40);

    // Same opId with DIFFERENT payload -> 409 IDEMPOTENCY_CONFLICT
    await expect(
      confirmFinishReading(handle.db, family.readerA.id, {
        workId: works.willowLakeId,
        operationId: winningOpId,
      }),
    ).rejects.toThrow(ServiceError);

    // Authoritative wallet has EXACTLY 40 points, never 80!
    const state = await getReaderHouseState(handle.db, family.readerA.id);
    expect(state.wallet).toEqual({ lifetimePoints: 40, availablePoints: 40 });
    const shelf = await listReaderBooks(handle.db, family.readerA.id, { tab: 'finished' });
    expect(shelf).toHaveLength(1);
  });
});
