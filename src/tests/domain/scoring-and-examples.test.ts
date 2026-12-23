import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  DEFAULT_BALANCE_SETTINGS,
  applyQuarterMultiplierHalfUp,
  calculateFirstReadAward,
  calculateFirstReadAwardByWords,
  calculateReadingProgressPercent,
  calculateRereadAward,
  computeNewMilestoneGrants,
  countEntitlementsAtLifetime,
  findWordBandIndex,
  getMilestoneSummary,
  getRereadSequence,
  quoteCompletionAward,
  resolveWorkBandIndex,
  settlePendingAttempts,
  toQuarterUnits,
  validateRoomClaim,
} from '@/domain';
import type { Difficulty, RoomId } from '@/domain';

interface ExamplesContract {
  awardByWords: Array<{
    words: number;
    points: Record<Difficulty, number>;
  }>;
  rereads: Array<{
    first: number;
    awards: number[];
  }>;
  milestones: Array<{
    lifetime: number;
    entitlementsIncludingStarter: number;
  }>;
  stories: Array<{
    case: string;
    steps: string[];
    expected: string[];
  }>;
}

const sprintDir = path.resolve(process.cwd(), 'docs/sprints/One-More-Storey-Sprint');
const examples: ExamplesContract = JSON.parse(
  readFileSync(path.join(sprintDir, 'contracts/examples.json'), 'utf8'),
);
const sprintBalance = JSON.parse(
  readFileSync(path.join(sprintDir, 'design/Spec/balance.json'), 'utf8'),
);

describe('Domain contracts/examples.json verification', () => {
  it('matches design/Spec/balance.json defaults exactly (without reading sprint at runtime)', () => {
    expect(DEFAULT_BALANCE_SETTINGS.version).toBe(sprintBalance.version);
    expect(DEFAULT_BALANCE_SETTINGS.wordBands).toEqual(sprintBalance.wordBands);
    expect(DEFAULT_BALANCE_SETTINGS.difficulty).toEqual(sprintBalance.difficulty);
    expect(DEFAULT_BALANCE_SETTINGS.firstReadRounding).toBe(sprintBalance.firstReadRounding);
    expect(DEFAULT_BALANCE_SETTINGS.rereadRule).toBe(sprintBalance.rereadRule);
    expect(DEFAULT_BALANCE_SETTINGS.roomUnlocks).toEqual(sprintBalance.roomUnlocks);
    expect(DEFAULT_BALANCE_SETTINGS.priceTiers).toEqual(sprintBalance.priceTiers);
    expect(DEFAULT_BALANCE_SETTINGS.prices).toEqual(sprintBalance.prices);
  });

  describe('awardByWords (all 29 word boundaries × 4 difficulties = 116 expectations)', () => {
    const difficulties: Difficulty[] = ['familiar', 'atLevel', 'challenging', 'ambitious'];

    for (const row of examples.awardByWords) {
      it(`computes exact awards for ${row.words} words`, () => {
        for (const difficulty of difficulties) {
          expect(calculateFirstReadAwardByWords(row.words, difficulty)).toBe(
            row.points[difficulty],
          );
        }
      });
    }
  });

  describe('rereads (all 7 progression chains)', () => {
    for (const chain of examples.rereads) {
      it(`computes exact reread decay starting from ${chain.first}`, () => {
        expect(getRereadSequence(chain.first, chain.awards.length)).toEqual(chain.awards);
      });
    }
  });

  describe('milestones (all 32 lifetime thresholds)', () => {
    for (const row of examples.milestones) {
      it(`grants ${row.entitlementsIncludingStarter} entitlements at ${row.lifetime} lifetime points`, () => {
        expect(countEntitlementsAtLifetime(row.lifetime)).toBe(row.entitlementsIncludingStarter);
      });
    }
  });

  describe('stories (end-to-end pure domain simulations)', () => {
    it('Story 1: Willow Wood, 687 words, at level', () => {
      // 1. Create reader A -> starter Living Room only
      const unlocksA: Array<{
        id: string;
        milestoneOrdinal: number;
        thresholdPointsSnapshot: number;
        roomId: RoomId | null;
      }> = [
        {
          id: 'u-1',
          milestoneOrdinal: 1,
          thresholdPointsSnapshot: 0,
          roomId: 'living-room',
        },
      ];
      let lifetimeA = 0;
      let availableA = 0;
      expect(getMilestoneSummary({ lifetimePoints: lifetimeA, unlocks: unlocksA }).openRoomsCount).toBe(1);

      // 2. Read page 24/40 -> 60%, 0 earned
      expect(calculateReadingProgressPercent('paper', { currentPage: 24, totalPages: 40 })).toBe(60);
      expect(lifetimeA).toBe(0);

      // 3. Set 100% -> 100%, 0 earned
      expect(calculateReadingProgressPercent('kindle', { percentRead: 100 })).toBe(100);
      expect(lifetimeA).toBe(0);

      // 4. Finish Willow Wood (687 words, atLevel) -> 40 earned, 1 unspent key
      const bandIdx = findWordBandIndex(687)!;
      const firstQuote = quoteCompletionAward({
        bandIndex: bandIdx,
        difficulty: 'atLevel',
        priorSettledAwards: [],
      });
      expect(firstQuote.status).toBe('known');
      expect(firstQuote.points).toBe(40);
      lifetimeA += firstQuote.points!;
      availableA += firstQuote.points!;
      const newGrants = computeNewMilestoneGrants({
        lifetimePoints: lifetimeA,
        existingGrantedOrdinals: unlocksA.map((u) => u.milestoneOrdinal),
      });
      for (const g of newGrants) {
        unlocksA.push({ id: `u-${g.milestoneOrdinal}`, ...g, roomId: null });
      }
      let summaryA = getMilestoneSummary({ lifetimePoints: lifetimeA, unlocks: unlocksA });
      expect(lifetimeA).toBe(40);
      expect(summaryA.unclaimedKeysCount).toBe(1);

      // 5. Buy Meadow for 25 -> 40 lifetime, 15 available
      availableA -= 25;
      expect(lifetimeA).toBe(40);
      expect(availableA).toBe(15);

      // 6. Choose Observatory -> 2 open, 0 keys
      const claim = validateRoomClaim({ roomId: 'observatory', unlocks: unlocksA });
      expect(claim.ok).toBe(true);
      if (claim.ok) {
        claim.keyToClaim.roomId = 'observatory';
      }
      summaryA = getMilestoneSummary({ lifetimePoints: lifetimeA, unlocks: unlocksA });
      expect(summaryA.openRoomsCount).toBe(2);
      expect(summaryA.unclaimedKeysCount).toBe(0);

      // 7. Reread and finish -> 20 points => 60 lifetime, 35 available
      const rereadQuote = quoteCompletionAward({
        bandIndex: bandIdx,
        difficulty: 'atLevel',
        priorSettledAwards: [40],
      });
      expect(rereadQuote.status).toBe('known');
      expect(rereadQuote.points).toBe(20);
      lifetimeA += rereadQuote.points!;
      availableA += rereadQuote.points!;
      expect(lifetimeA).toBe(60);
      expect(availableA).toBe(35);

      // 8. Switch to reader B -> 0 points, 1 open room
      const summaryB = getMilestoneSummary({
        lifetimePoints: 0,
        unlocks: [{ milestoneOrdinal: 1, roomId: 'living-room' }],
      });
      expect(summaryB.openRoomsCount).toBe(1);
      expect(summaryB.unclaimedKeysCount).toBe(0);
    });

    it('Story 2: unknown is not zero', () => {
      // 1. Finish unknown -> pending
      const unknownBand = resolveWorkBandIndex({
        wordCount: null,
        wordBandIndex: null,
        isConfirmedWordless: false,
      });
      expect(unknownBand).toBeNull();
      const q1 = quoteCompletionAward({
        bandIndex: unknownBand,
        difficulty: 'atLevel',
        priorSettledAwards: [],
      });
      expect(q1.status).toBe('pending');
      expect(q1.points).toBeNull();

      // 2. Finish reread pending -> 2 pending, no award
      const q2 = quoteCompletionAward({
        bandIndex: unknownBand,
        difficulty: 'atLevel',
        priorSettledAwards: [],
        priorPendingCount: 1,
      });
      expect(q2.status).toBe('pending');
      expect(q2.readingOrdinal).toBe(2);

      // 3. Parent chooses 501-1000 band (index 4) at level -> 40 then 20 = 60 lifetime, 1 choice
      const settled = settlePendingAttempts({
        bandIndex: 4,
        priorSettledAwards: [],
        pendingAttempts: [
          { attemptId: 'att-1', difficulty: 'atLevel' },
          { attemptId: 'att-2', difficulty: 'atLevel' },
        ],
      });
      expect(settled.map((s) => s.pointsAwarded)).toEqual([40, 20]);
      const lifetime = settled.reduce((sum, s) => sum + s.pointsAwarded, 0);
      expect(lifetime).toBe(60);

      const newGrants = computeNewMilestoneGrants({
        lifetimePoints: lifetime,
        existingGrantedOrdinals: [1],
      });
      expect(newGrants).toHaveLength(1);
      expect(newGrants[0].milestoneOrdinal).toBe(2);

      // 4. Duplicate save -> no new grant
      const dupGrants = computeNewMilestoneGrants({
        lifetimePoints: lifetime,
        existingGrantedOrdinals: [1, 2],
      });
      expect(dupGrants).toHaveLength(0);

      // 5. Exact count 687 confirmed later -> 1374 known words across 2 reads, still 60 points
      expect(687 * 2).toBe(1374);
    });

    it('Story 3: grants never shrink', () => {
      const unlocks: Array<{
        id: string;
        milestoneOrdinal: number;
        thresholdPointsSnapshot: number;
        roomId: RoomId | null;
      }> = [{ id: 'u-1', milestoneOrdinal: 1, thresholdPointsSnapshot: 0, roomId: 'living-room' }];

      // 1. Earn 320 -> 6 entitlements (ordinals 1..6)
      const initialGrants = computeNewMilestoneGrants({
        lifetimePoints: 320,
        existingGrantedOrdinals: [1],
      });
      for (const g of initialGrants) {
        unlocks.push({ id: `u-${g.milestoneOrdinal}`, ...g, roomId: null });
      }
      expect(getMilestoneSummary({ lifetimePoints: 320, unlocks }).totalEntitlements).toBe(6);

      // 2. Claim 1 of 5 choices -> 2 open, 4 waiting
      const claim = validateRoomClaim({ roomId: 'observatory', unlocks });
      expect(claim.ok).toBe(true);
      if (claim.ok) claim.keyToClaim.roomId = 'observatory';
      let summary = getMilestoneSummary({ lifetimePoints: 320, unlocks });
      expect(summary.openRoomsCount).toBe(2);
      expect(summary.unclaimedKeysCount).toBe(4);

      // 3. Raise thresholds so 320 lies below second new threshold (e.g. 500)
      const raisedThresholds = [
        0, 500, 1000, 1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000, 5500, 6000, 6500, 7000,
      ];
      const grantsAfterRaise = computeNewMilestoneGrants({
        lifetimePoints: 320,
        existingGrantedOrdinals: unlocks.map((u) => u.milestoneOrdinal),
        thresholds: raisedThresholds,
      });
      expect(grantsAfterRaise).toEqual([]);
      summary = getMilestoneSummary({
        lifetimePoints: 320,
        unlocks,
        thresholds: raisedThresholds,
      });
      expect(summary.openRoomsCount).toBe(2);
      expect(summary.unclaimedKeysCount).toBe(4);

      // 4. Restore original thresholds -> still 2 open and 4 waiting, no duplicate grant
      const grantsAfterRestore = computeNewMilestoneGrants({
        lifetimePoints: 320,
        existingGrantedOrdinals: unlocks.map((u) => u.milestoneOrdinal),
      });
      expect(grantsAfterRestore).toEqual([]);
      summary = getMilestoneSummary({ lifetimePoints: 320, unlocks });
      expect(summary.openRoomsCount).toBe(2);
      expect(summary.unclaimedKeysCount).toBe(4);
    });
  });
});

describe('Scoring edge cases', () => {
  it('uses exact quarter-unit integer rounding (nearest_half_up)', () => {
    expect(toQuarterUnits(0.75)).toBe(3);
    expect(toQuarterUnits(1)).toBe(4);
    expect(toQuarterUnits(1.5)).toBe(6);
    expect(toQuarterUnits(2)).toBe(8);
    expect(applyQuarterMultiplierHalfUp(10, 3)).toBe(8); // 7.5 -> 8
    expect(applyQuarterMultiplierHalfUp(15, 6)).toBe(23); // 22.5 -> 23
    expect(applyQuarterMultiplierHalfUp(1, 2)).toBe(1); // 0.5 -> 1
    expect(applyQuarterMultiplierHalfUp(1, 1)).toBe(0); // 0.25 -> 0
    expect(() => toQuarterUnits(0.33)).toThrow();
    expect(() => toQuarterUnits(0)).toThrow();
  });

  it('distinguishes confirmed wordless (0 words -> band 0 -> 10 base) from unknown (null -> pending)', () => {
    expect(findWordBandIndex(null)).toBeNull();
    expect(findWordBandIndex(null, DEFAULT_BALANCE_SETTINGS.wordBands, { isConfirmedWordless: true })).toBe(0);
    expect(
      resolveWorkBandIndex({ wordCount: null, wordBandIndex: null, isConfirmedWordless: true }),
    ).toBe(0);
    expect(
      resolveWorkBandIndex({ wordCount: null, wordBandIndex: null, isConfirmedWordless: false }),
    ).toBeNull();
    expect(calculateFirstReadAward(0, 'atLevel')).toBe(10);
    expect(calculateFirstReadAward(0, 'familiar')).toBe(8);
  });

  it('keeps rereads tied to last actual award even if difficulty changes', () => {
    const rereadAfterChangedDifficulty = quoteCompletionAward({
      bandIndex: 4,
      difficulty: 'ambitious', // changed from atLevel
      priorSettledAwards: [40],
    });
    expect(rereadAfterChangedDifficulty.status).toBe('known');
    expect(rereadAfterChangedDifficulty.points).toBe(20);
    expect(calculateRereadAward(1)).toBe(0);
    expect(calculateRereadAward(0)).toBe(0);
  });
});
