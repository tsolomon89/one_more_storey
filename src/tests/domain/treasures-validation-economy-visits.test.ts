import { describe, expect, it } from 'vitest';
import {
  DEFAULT_BALANCE_SETTINGS,
  TREASURE_IDS,
  computeBalanceChangeImpact,
  computeNewMilestoneGrants,
  computeWalletFromLedger,
  evaluateTreasures,
  generateShareablePlayerId,
  getItemPrice,
  isValidIsbn,
  projectGuestHouse,
  quoteShopItem,
  suggestVisitSecretPhrases,
  validateBalanceSettings,
  validateLayoutMutation,
  validateRoomClaim,
  validateVisitSecret,
} from '@/domain';
import type { BalanceSettings, CompletedWorkSnapshot } from '@/domain';

function cloneSettings(): BalanceSettings {
  return JSON.parse(JSON.stringify(DEFAULT_BALANCE_SETTINGS)) as BalanceSettings;
}

describe('Reading Treasures (all 8 achievements)', () => {
  it('awards Golden Bookmark on 1st finished work (even without exact word count) and does not double-count rereads for 10 works', () => {
    const worksById: Record<string, CompletedWorkSnapshot> = {
      w1: {
        workId: 'w1',
        authorKey: 'ol:a1',
        authorName: 'A. Writer',
        seriesKey: null,
        seriesName: null,
        seriesTotalVolumes: null,
      },
    };
    const attempts = Array.from({ length: 12 }, (_, i) => ({
      attemptId: `a-${i}`,
      workId: 'w1',
      countedExactWords: null,
    }));

    const res = evaluateTreasures({
      completedAttempts: attempts,
      worksById,
      alreadyEarnedIds: [],
    });

    expect(res.newlyEarnedIds).toEqual(['golden-bookmark']);
    expect(res.stats.distinctFinishedWorks).toBe(1);
    expect(res.stats.totalKnownWords).toBe(0);
    expect(res.stats.hasQualifiedWordCount).toBe(true);
    expect(res.progressByTreasure['reading-chair'].qualifiedWordNote).toContain('Known words only');
    expect(res.progressByTreasure['reading-trophy'].earned).toBe(false);
  });

  it('awards Reading Trophy at 10 distinct works and Golden Library Collection at 100 distinct works', () => {
    const worksById: Record<string, CompletedWorkSnapshot> = {};
    const attempts = [];
    for (let i = 1; i <= 10; i++) {
      const id = `w${i}`;
      worksById[id] = {
        workId: id,
        authorKey: `ol:author-${i}`,
        authorName: `Author ${i}`,
        seriesKey: null,
        seriesName: null,
        seriesTotalVolumes: null,
      };
      attempts.push({ attemptId: `att-${i}`, workId: id, countedExactWords: 500 });
    }

    const at10 = evaluateTreasures({
      completedAttempts: attempts,
      worksById,
      alreadyEarnedIds: ['golden-bookmark'],
    });
    expect(at10.newlyEarnedIds).toEqual(['reading-trophy']);
    expect(at10.stats.totalKnownWords).toBe(5000);

    for (let i = 11; i <= 100; i++) {
      const id = `w${i}`;
      worksById[id] = {
        workId: id,
        authorKey: `ol:author-${i}`,
        authorName: `Author ${i}`,
        seriesKey: null,
        seriesName: null,
        seriesTotalVolumes: null,
      };
      attempts.push({ attemptId: `att-${i}`, workId: id, countedExactWords: 50 });
    }

    const at100 = evaluateTreasures({
      completedAttempts: attempts,
      worksById,
      alreadyEarnedIds: ['golden-bookmark', 'reading-trophy'],
    });
    expect(at100.newlyEarnedIds).toEqual(['golden-library-collection']);
    expect(at100.stats.distinctFinishedWorks).toBe(100);
  });

  it('counts confirmed exact words including rereads toward 10k, 100k, and 1M word treasures — never estimates from bands', () => {
    const worksById: Record<string, CompletedWorkSnapshot> = {
      novel: {
        workId: 'novel',
        authorKey: 'ol:n1',
        authorName: 'Novelist',
        seriesKey: null,
        seriesName: null,
        seriesTotalVolumes: null,
      },
    };

    const at10k = evaluateTreasures({
      completedAttempts: [
        { attemptId: 'a1', workId: 'novel', countedExactWords: 6000 },
        { attemptId: 'a2', workId: 'novel', countedExactWords: 4000 }, // reread counts!
      ],
      worksById,
      alreadyEarnedIds: ['golden-bookmark'],
    });
    expect(at10k.stats.totalKnownWords).toBe(10_000);
    expect(at10k.newlyEarnedIds).toEqual(['reading-chair']);

    const at100k = evaluateTreasures({
      completedAttempts: [
        { attemptId: 'a1', workId: 'novel', countedExactWords: 50_000 },
        { attemptId: 'a2', workId: 'novel', countedExactWords: 50_000 },
      ],
      worksById,
      alreadyEarnedIds: ['golden-bookmark', 'reading-chair'],
    });
    expect(at100k.newlyEarnedIds).toEqual(['grandfather-clock']);

    const at1M = evaluateTreasures({
      completedAttempts: [
        { attemptId: 'a1', workId: 'novel', countedExactWords: 600_000 },
        { attemptId: 'a2', workId: 'novel', countedExactWords: 400_000 },
      ],
      worksById,
      alreadyEarnedIds: ['golden-bookmark', 'reading-chair', 'grandfather-clock'],
    });
    expect(at1M.newlyEarnedIds).toEqual(['luxury-furniture-collection']);
  });

  it("awards Author's Writing Desk for 5 distinct works by one known author_key (ignores blank author_key)", () => {
    const worksById: Record<string, CompletedWorkSnapshot> = {};
    const attempts = [];
    // 5 works with null authorKey should NOT trigger
    for (let i = 1; i <= 5; i++) {
      worksById[`blank-${i}`] = {
        workId: `blank-${i}`,
        authorKey: null,
        authorName: null,
        seriesKey: null,
        seriesName: null,
        seriesTotalVolumes: null,
      };
      attempts.push({ attemptId: `b-${i}`, workId: `blank-${i}`, countedExactWords: 100 });
    }
    const noAuthorRes = evaluateTreasures({
      completedAttempts: attempts,
      worksById,
      alreadyEarnedIds: ['golden-bookmark'],
    });
    expect(noAuthorRes.progressByTreasure['authors-writing-desk'].earned).toBe(false);

    // 5 distinct works with same authorKey triggers
    for (let i = 1; i <= 5; i++) {
      worksById[`dahl-${i}`] = {
        workId: `dahl-${i}`,
        authorKey: 'OL34184A',
        authorName: 'Roald Dahl',
        seriesKey: null,
        seriesName: null,
        seriesTotalVolumes: null,
      };
      attempts.push({ attemptId: `d-${i}`, workId: `dahl-${i}`, countedExactWords: 100 });
    }
    const withAuthorRes = evaluateTreasures({
      completedAttempts: attempts,
      worksById,
      alreadyEarnedIds: ['golden-bookmark', 'reading-trophy'],
    });
    expect(withAuthorRes.newlyEarnedIds).toEqual(['authors-writing-desk']);
  });

  it('awards Special Bookcase only when all volumes of a defined series (seriesTotalVolumes > 0) are finished', () => {
    const worksById: Record<string, CompletedWorkSnapshot> = {
      s1: {
        workId: 's1',
        authorKey: 'a1',
        authorName: 'Author',
        seriesKey: 'willow-trilogy',
        seriesName: 'Willow Trilogy',
        seriesTotalVolumes: 3,
      },
      s2: {
        workId: 's2',
        authorKey: 'a1',
        authorName: 'Author',
        seriesKey: 'willow-trilogy',
        seriesName: 'Willow Trilogy',
        seriesTotalVolumes: 3,
      },
      s3: {
        workId: 's3',
        authorKey: 'a1',
        authorName: 'Author',
        seriesKey: 'willow-trilogy',
        seriesName: 'Willow Trilogy',
        seriesTotalVolumes: 3,
      },
      undef1: {
        workId: 'undef1',
        authorKey: 'a2',
        authorName: 'Other',
        seriesKey: 'unfinished-series',
        seriesName: 'Unfinished',
        seriesTotalVolumes: null,
      },
    };

    const partial = evaluateTreasures({
      completedAttempts: [
        { attemptId: 'a1', workId: 's1', countedExactWords: 500 },
        { attemptId: 'a2', workId: 's2', countedExactWords: 500 },
        { attemptId: 'a3', workId: 's2', countedExactWords: 500 }, // reread does not finish vol 3
        { attemptId: 'a4', workId: 'undef1', countedExactWords: 500 },
      ],
      worksById,
      alreadyEarnedIds: ['golden-bookmark'],
    });
    expect(partial.progressByTreasure['special-bookcase'].earned).toBe(false);
    expect(partial.progressByTreasure['special-bookcase'].current).toBe(2);
    expect(partial.progressByTreasure['special-bookcase'].target).toBe(3);

    const complete = evaluateTreasures({
      completedAttempts: [
        { attemptId: 'a1', workId: 's1', countedExactWords: 500 },
        { attemptId: 'a2', workId: 's2', countedExactWords: 500 },
        { attemptId: 'a3', workId: 's3', countedExactWords: 500 },
      ],
      worksById,
      alreadyEarnedIds: ['golden-bookmark'],
    });
    expect(complete.newlyEarnedIds).toEqual(['special-bookcase']);
    expect(TREASURE_IDS).toHaveLength(8);
  });

  it('never revokes already-earned treasures', () => {
    const res = evaluateTreasures({
      completedAttempts: [],
      worksById: {},
      alreadyEarnedIds: ['golden-bookmark', 'special-bookcase'],
    });
    expect(res.allEarnedIds).toEqual(['golden-bookmark', 'special-bookcase']);
    expect(res.newlyEarnedIds).toEqual([]);
  });
});

describe('Balance settings validation', () => {
  it('accepts default balance settings', () => {
    const res = validateBalanceSettings(DEFAULT_BALANCE_SETTINGS);
    expect(res.valid).toBe(true);
  });

  it('rejects non-contiguous word bands, non-zero start, or closed last band', () => {
    const gap = cloneSettings();
    gap.wordBands[1].minWords = 52;
    expect(validateBalanceSettings(gap).valid).toBe(false);

    const badStart = cloneSettings();
    badStart.wordBands[0].minWords = 1;
    expect(validateBalanceSettings(badStart).valid).toBe(false);

    const closedEnd = cloneSettings();
    closedEnd.wordBands[closedEnd.wordBands.length - 1].maxWords = 100000;
    expect(validateBalanceSettings(closedEnd).valid).toBe(false);
  });

  it('rejects non-quarter-unit multipliers and wrong threshold configurations', () => {
    const badMult = cloneSettings();
    badMult.difficulty.familiar = 0.8;
    expect(validateBalanceSettings(badMult).valid).toBe(false);

    const nonZeroStarter = cloneSettings();
    nonZeroStarter.roomUnlocks.thresholds[0] = 10;
    expect(validateBalanceSettings(nonZeroStarter).valid).toBe(false);

    const wrongCount = cloneSettings();
    wrongCount.roomUnlocks.thresholds.pop();
    expect(validateBalanceSettings(wrongCount).valid).toBe(false);

    const outOfOrder = cloneSettings();
    outOfOrder.roomUnlocks.thresholds[3] = 90;
    expect(validateBalanceSettings(outOfOrder).valid).toBe(false);
  });

  it('rejects missing shop category or non-monotonic / non-integer prices', () => {
    const badPrices = cloneSettings();
    badPrices.prices.rugs = [50, 25, 100];
    expect(validateBalanceSettings(badPrices).valid).toBe(false);

    const floatPrice = cloneSettings();
    floatPrice.prices.lamps = [15.5, 30, 60];
    expect(validateBalanceSettings(floatPrice).valid).toBe(false);

    const missingCat = cloneSettings();
    delete (missingCat.prices as Record<string, unknown>)['curtains'];
    expect(validateBalanceSettings(missingCat).valid).toBe(false);
  });

  it('computes non-destructive impact preview when lowering thresholds', () => {
    const proposed = cloneSettings();
    proposed.roomUnlocks.thresholds[2] = 80; // lowered from 100
    const impact = computeBalanceChangeImpact(DEFAULT_BALANCE_SETTINGS, proposed, [
      {
        readerId: 'r1',
        displayName: 'Reader A',
        lifetimePoints: 90,
        existingGrantedOrdinals: [1, 2],
      },
    ]);
    expect(impact.thresholdChanges).toEqual([{ ordinal: 3, oldThreshold: 100, newThreshold: 80 }]);
    expect(impact.readerImpacts[0].newlyGrantedOrdinals).toEqual([3]);
    expect(impact.readerImpacts[0].revokedEntitlements).toBe(0);
  });
});

describe('Economy, shop & layout mutation validation', () => {
  it('computes wallet from ledger and validates Meadow rug purchase flow', () => {
    const wallet = computeWalletFromLedger([
      { deltaLifetime: 40, deltaAvailable: 40 },
      { deltaLifetime: 0, deltaAvailable: -25 },
    ]);
    expect(wallet).toEqual({ lifetimePoints: 40, availablePoints: 15 });
    expect(getItemPrice('rugs', 'Standard')).toBe(25);

    const quote = quoteShopItem({
      itemId: 'living-room-rug-a',
      category: 'rugs',
      tier: 'Standard',
      isFreeStarter: false,
      isOwned: false,
      availablePoints: 40,
    });
    expect(quote).toMatchObject({
      price: 25,
      canAfford: true,
      shortfall: 0,
      resultingBalance: 15,
      action: 'buy-and-use',
    });
  });

  it('blocks protected Living Room bookshelf edits, stale revisions, stale quotes, double purchases, and shortfalls', () => {
    const rugItem = {
      itemId: 'living-room-rug-a',
      roomId: 'living-room' as const,
      slotId: 'rug',
      slotType: 'rug',
      category: 'rugs' as const,
      tier: 'Standard' as const,
      isFreeStarter: false,
      crossRoomCompatible: true,
    };
    const rugSlot = {
      slotId: 'rug',
      slotType: 'rug',
      editable: true,
    };

    // Protected bookshelf
    expect(
      validateLayoutMutation({
        roomId: 'living-room',
        slotId: 'working-bookshelf',
        item: rugItem,
        slot: { slotId: 'working-bookshelf', slotType: 'bookshelf', editable: false, protected: true },
        isRoomOpen: true,
        isOwned: true,
        availablePoints: 100,
        currentRevision: 1,
        expectedRevision: 1,
        intent: 'equip',
      }),
    ).toMatchObject({ ok: false, code: 'SLOT_PROTECTED' });

    // Stale revision
    expect(
      validateLayoutMutation({
        roomId: 'living-room',
        slotId: 'rug',
        item: rugItem,
        slot: rugSlot,
        isRoomOpen: true,
        isOwned: false,
        availablePoints: 40,
        currentRevision: 3,
        expectedRevision: 2,
        intent: 'buy-and-equip',
        expectedPrice: 25,
      }),
    ).toMatchObject({ ok: false, code: 'STALE_REVISION', currentRevision: 3 });

    // Stale price quote
    expect(
      validateLayoutMutation({
        roomId: 'living-room',
        slotId: 'rug',
        item: rugItem,
        slot: rugSlot,
        isRoomOpen: true,
        isOwned: false,
        availablePoints: 40,
        currentRevision: 1,
        expectedRevision: 1,
        intent: 'buy-and-equip',
        expectedPrice: 20,
      }),
    ).toMatchObject({ ok: false, code: 'STALE_QUOTE', livePrice: 25 });

    // Already owned double-buy prevention
    expect(
      validateLayoutMutation({
        roomId: 'living-room',
        slotId: 'rug',
        item: rugItem,
        slot: rugSlot,
        isRoomOpen: true,
        isOwned: true,
        availablePoints: 40,
        currentRevision: 1,
        expectedRevision: 1,
        intent: 'buy-and-equip',
        expectedPrice: 25,
      }),
    ).toMatchObject({ ok: false, code: 'ALREADY_OWNED' });

    // Insufficient points
    expect(
      validateLayoutMutation({
        roomId: 'living-room',
        slotId: 'rug',
        item: rugItem,
        slot: rugSlot,
        isRoomOpen: true,
        isOwned: false,
        availablePoints: 10,
        currentRevision: 1,
        expectedRevision: 1,
        intent: 'buy-and-equip',
        expectedPrice: 25,
      }),
    ).toMatchObject({ ok: false, code: 'INSUFFICIENT_POINTS', shortfall: 15 });

    // Valid cross-room reuse once owned (e.g. placing Meadow rug in Bedroom)
    expect(
      validateLayoutMutation({
        roomId: 'bedroom',
        slotId: 'rug',
        item: rugItem,
        slot: rugSlot,
        isRoomOpen: true,
        isOwned: true,
        availablePoints: 0,
        currentRevision: 1,
        expectedRevision: 1,
        intent: 'equip',
      }),
    ).toMatchObject({ ok: true, requiresPurchase: false, cost: 0, nextRevision: 2 });
  });

  it('prevents claiming already-open rooms or claiming without keys, and caps at 15 rooms', () => {
    const unlocks = [
      { id: 'u1', milestoneOrdinal: 1, thresholdPointsSnapshot: 0, roomId: 'living-room' as const },
      { id: 'u2', milestoneOrdinal: 2, thresholdPointsSnapshot: 40, roomId: 'observatory' as const },
    ];
    expect(validateRoomClaim({ roomId: 'observatory', unlocks })).toMatchObject({
      ok: false,
      code: 'ROOM_ALREADY_OPEN',
    });
    expect(validateRoomClaim({ roomId: 'bedroom', unlocks })).toMatchObject({
      ok: false,
      code: 'NO_UNCLAIMED_KEYS',
    });
    const overMax = computeNewMilestoneGrants({
      lifetimePoints: 999999,
      existingGrantedOrdinals: Array.from({ length: 15 }, (_, i) => i + 1),
    });
    expect(overMax).toEqual([]);
  });
});

describe('Visits policy, ISBN & Guest projection privacy', () => {
  it('rejects blank, weak, numeric, single-word, and login-password-reused visit secrets', () => {
    expect(validateVisitSecret('').valid).toBe(false);
    expect(validateVisitSecret('   ').valid).toBe(false);
    expect(validateVisitSecret('password').valid).toBe(false);
    expect(validateVisitSecret('12345678').valid).toBe(false);
    expect(validateVisitSecret('sunshine').valid).toBe(false);
    expect(validateVisitSecret('OWL-27').valid).toBe(false);
    expect(
      validateVisitSecret('velvet acorn lantern', { loginPassword: 'velvet acorn lantern' }).valid,
    ).toBe(false);
    expect(
      validateVisitSecret('reader1 acorn lantern', { username: 'reader1' }).valid,
    ).toBe(false);

    expect(validateVisitSecret('velvet acorn lantern', { loginPassword: 'other-login-pass' }).valid).toBe(
      true,
    );

    const suggestions = suggestVisitSecretPhrases(5);
    expect(suggestions).toHaveLength(5);
    for (const s of suggestions) {
      expect(validateVisitSecret(s).valid).toBe(true);
    }
  });

  it('strictly allowlists guest projection fields and hides titles/covers unless shareFinishedBooks is true', () => {
    const source = {
      ownerPlayerId: 'FOX-42',
      ownerDisplayName: 'Pippa',
      shareFinishedBooks: false,
      openRoomIds: ['living-room' as const],
      roomLayouts: {
        'living-room': { seat: 'living-room-seat-a', rug: 'living-room-rug-a' },
        observatory: { scope: 'observatory-scope-a' }, // closed room should NOT leak
      },
      displayedTreasures: [
        {
          treasureId: 'golden-bookmark' as const,
          displayedRoomId: 'living-room' as const,
          displayedSlotId: 'trophy-ledge',
        },
      ],
      finishedBooks: [
        {
          spineId: 'spine-1',
          colourSeed: 'willow',
          title: 'Willow Wood',
          author: 'F. Meadow',
          coverUrl: '/covers/willow.svg',
        },
      ],
    };

    const privateProj = projectGuestHouse(source);
    expect(Object.keys(privateProj.rooms)).toEqual(['living-room']);
    expect(privateProj.shelfSpines[0]).toEqual({ id: 'spine-1', colourSeed: 'willow' });
    expect('title' in privateProj.shelfSpines[0]).toBe(false);
    expect('coverUrl' in privateProj.shelfSpines[0]).toBe(false);
    expect(JSON.stringify(privateProj)).not.toContain('Willow Wood');

    const sharedProj = projectGuestHouse({ ...source, shareFinishedBooks: true });
    expect(sharedProj.shelfSpines[0]).toEqual({
      id: 'spine-1',
      colourSeed: 'willow',
      title: 'Willow Wood',
      author: 'F. Meadow',
      coverUrl: '/covers/willow.svg',
    });
  });

  it('validates ISBN-10, ISBN-13, and generates non-OWL-27 player IDs', () => {
    expect(isValidIsbn('978-0-14-132270-4')).toBe(true); // Matilda ISBN-13
    expect(isValidIsbn('0-14-032872-6')).toBe(true); // ISBN-10
    expect(isValidIsbn('978-0-14-132270-5')).toBe(false);
    for (let i = 0; i < 50; i++) {
      const id = generateShareablePlayerId();
      expect(id).toMatch(/^[A-Z]{3}-\d{2}$/);
      expect(id).not.toBe('OWL-27');
    }
  });
});
