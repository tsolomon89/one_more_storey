import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createIsolatedTestDb, type DbConnectionHandle } from '@/db';
import { seedFixtureWorks, seedSyntheticFamily, type SeededFamilyResult, type SeededFixtureWorks } from '@/db/fixtures';
import { DEFAULT_BALANCE_SETTINGS } from '@/domain';
import {
  createSession,
  validateSessionToken,
  type AuthenticatedAccount,
} from '@/server/auth';
import { sanitizeCoverUrl } from '@/server/catalogue/covers';
import { clearDiscoveryCache, deduplicateDiscoveredBooks, discoverBooks } from '@/server/catalogue/discovery';
import {
  confirmFinishReading,
  createManualBook,
  createReaderAccount,
  exportFamilyReadingData,
  getReaderBookDetail,
  getReaderHouseState,
  listReaderBooks,
  mergeWorks,
  previewMergeWorks,
  resetReaderPassword,
  startReadingAttempt,
  toggleBookFavourite,
  updateFamilyBalanceSettings,
} from '@/server/services';

describe('Integration: Parent admin, merge, balance tuning, export, 100-book shelf & catalogue safety', () => {
  let handle: DbConnectionHandle;
  let family: SeededFamilyResult;
  let works: SeededFixtureWorks;
  let parentAcc: AuthenticatedAccount;
  let readerAAcc: AuthenticatedAccount;

  beforeEach(async () => {
    handle = await createIsolatedTestDb();
    family = await seedSyntheticFamily(handle.db);
    works = await seedFixtureWorks(handle.db, family.familyId);
    parentAcc = {
      id: family.parent.id,
      familyId: family.familyId,
      role: 'parent',
      username: family.parent.username,
      displayName: family.parent.displayName,
      playerId: family.parent.playerId,
      defaultDifficulty: 'atLevel',
      active: true,
    };
    readerAAcc = {
      id: family.readerA.id,
      familyId: family.familyId,
      role: 'reader',
      username: family.readerA.username,
      displayName: family.readerA.displayName,
      playerId: family.readerA.playerId,
      defaultDifficulty: 'atLevel',
      active: true,
    };
  });

  afterEach(async () => {
    await handle.close();
  });

  it('enforces parent-only & family-scoped guards, creates readers, resets passwords (invalidating sessions), and exports without secrets', async () => {
    // Reader cannot call parent actions
    await expect(
      createReaderAccount(handle.db, readerAAcc, {
        username: 'unauthorised',
        displayName: 'Nope',
        password: 'ValidPassword123',
      }),
    ).rejects.toMatchObject({ status: 403, code: 'PARENT_REQUIRED' });

    // Parent creates a 3rd reader cleanly
    const created = await createReaderAccount(handle.db, parentAcc, {
      username: 'bramble',
      displayName: 'Bramble',
      password: 'BramblePassword1!',
      defaultDifficulty: 'challenging',
    });
    expect(created.playerId).toMatch(/^[A-Z]{3}-\d{2}$/);
    expect(created.playerId).not.toBe('OWL-27');
    expect((await getReaderHouseState(handle.db, created.id)).milestones.openRoomIds).toEqual([
      'living-room',
    ]);

    // Resetting password immediately revokes existing reader sessions
    const sess = await createSession(created.id, handle.db);
    expect(await validateSessionToken(sess.token, handle.db)).not.toBeNull();
    await resetReaderPassword(handle.db, parentAcc, {
      readerId: created.id,
      newPassword: 'NewBramblePassword2!',
    });
    expect(await validateSessionToken(sess.token, handle.db)).toBeNull();

    // Another family's parent CANNOT reset this family's reader password
    const otherFamily = await seedSyntheticFamily(handle.db, { prefix: 'other-' });
    const otherParent: AuthenticatedAccount = {
      id: otherFamily.parent.id,
      familyId: otherFamily.familyId,
      role: 'parent',
      username: otherFamily.parent.username,
      displayName: otherFamily.parent.displayName,
      playerId: otherFamily.parent.playerId,
      defaultDifficulty: 'atLevel',
      active: true,
    };
    await expect(
      resetReaderPassword(handle.db, otherParent, {
        readerId: created.id,
        newPassword: 'HackedPassword1!',
      }),
    ).rejects.toMatchObject({ status: 404 });

    // Export strips ALL credentials, password hashes, and visit secrets
    const exported = await exportFamilyReadingData(handle.db, parentAcc);
    const jsonText = JSON.stringify(exported);
    expect(exported.family.id).toBe(family.familyId);
    expect(exported.readers).toHaveLength(3);
    expect(jsonText).not.toContain('scrypt$');
    expect(jsonText).not.toContain('passwordHash');
    expect(jsonText).not.toContain('secretHash');
    expect(jsonText).not.toContain(family.readerA.password);
  });

  it('merges duplicate works preserving dated completions & historic awards while unifying reread decay, and handles threshold lowering once', async () => {
    // Create duplicate copy of Willow Wood
    const { work: dup } = await createManualBook(handle.db, parentAcc, {
      title: 'Willow Wood (Paperback Reprint)',
      author: 'Clara Meadow',
      wordCount: 687,
    });

    // Reader A finishes original (40 pts) and duplicate (40 pts) before parent notices
    await startReadingAttempt(handle.db, readerAAcc.id, { workId: works.willowWoodId, format: 'paper' });
    await confirmFinishReading(handle.db, readerAAcc.id, { workId: works.willowWoodId });

    await startReadingAttempt(handle.db, readerAAcc.id, { workId: dup.id, format: 'kindle' });
    await confirmFinishReading(handle.db, readerAAcc.id, { workId: dup.id });

    const preview = await previewMergeWorks(handle.db, parentAcc, {
      sourceWorkId: dup.id,
      targetWorkId: works.willowWoodId,
    });
    expect(preview.readerImpacts[0].combinedCompletions).toBe(2);
    expect(preview.readerImpacts[0].pastPointsRevoked).toBe(0);

    await mergeWorks(handle.db, parentAcc, {
      sourceWorkId: dup.id,
      targetWorkId: works.willowWoodId,
    });

    // Historic 80 points survive, both dated completions preserved under unified work, next read pays floor(40/2) = 20!
    const detail = await getReaderBookDetail(handle.db, readerAAcc.id, works.willowWoodId);
    expect(detail.history).toHaveLength(2);
    expect(detail.history.map((h) => h.ordinal)).toEqual([1, 2]);
    expect(detail.nextQuote).toMatchObject({ status: 'known', points: 20, isReread: true });
    expect((await getReaderHouseState(handle.db, readerAAcc.id)).wallet.lifetimePoints).toBe(80);

    // Lowering threshold #3 from 100 to 70 grants ordinal 3 ONCE!
    const lowered = JSON.parse(JSON.stringify(DEFAULT_BALANCE_SETTINGS));
    lowered.roomUnlocks.thresholds[2] = 70;
    const upd1 = await updateFamilyBalanceSettings(handle.db, parentAcc, lowered);
    expect(upd1.newlyGrantedByReader[0].ordinals).toEqual([3]);
    expect((await getReaderHouseState(handle.db, readerAAcc.id)).milestones.totalEntitlements).toBe(3);

    // Saving again with same thresholds grants NOTHING new
    const upd2 = await updateFamilyBalanceSettings(handle.db, parentAcc, lowered);
    expect(upd2.newlyGrantedByReader).toEqual([]);
  });

  it('scales cleanly to 100 titles on the shelf with favourites filter & Golden Library Collection', async () => {
    for (let i = 1; i <= 100; i++) {
      const { work } = await createManualBook(handle.db, parentAcc, {
        title: `Storybook Title Number ${i} — A Very Long Adventure Across the Whispering Meadows`,
        author: `Author ${i}`,
        wordCount: 50,
      });
      await startReadingAttempt(handle.db, readerAAcc.id, { workId: work.id, format: 'paper' });
      await confirmFinishReading(handle.db, readerAAcc.id, { workId: work.id });
      if (i % 25 === 0) {
        await toggleBookFavourite(handle.db, readerAAcc.id, work.id, true);
      }
    }

    const finished = await listReaderBooks(handle.db, readerAAcc.id, { tab: 'finished' });
    const favs = await listReaderBooks(handle.db, readerAAcc.id, { tab: 'favourites' });
    const house = await getReaderHouseState(handle.db, readerAAcc.id);

    expect(finished).toHaveLength(100);
    expect(favs).toHaveLength(4);
    expect(house.shelf.spines).toHaveLength(8); // Living room shows 8 recent spines
    expect(house.shelf.totalDistinctFinished).toBe(100);
    expect(house.treasures.earnedIds).toContain('golden-library-collection');
  });

  it('sanitizes cover hosts against SSRF, avoids title-only auto-merge, and degrades gracefully offline', async () => {
    // Cover host allowlist
    expect(sanitizeCoverUrl('https://covers.openlibrary.org/b/id/12345-M.jpg')).toBe(
      'https://covers.openlibrary.org/b/id/12345-M.jpg',
    );
    expect(sanitizeCoverUrl('http://books.google.com/books/content?id=abc')).toBe(
      'https://books.google.com/books/content?id=abc',
    );
    expect(sanitizeCoverUrl('http://169.254.169.254/latest/meta-data')).toBeNull();
    expect(sanitizeCoverUrl('https://evil.example/cover.png')).toBeNull();
    expect(sanitizeCoverUrl('javascript:alert(1)')).toBeNull();
    expect(sanitizeCoverUrl('data:image/svg+xml,<svg/>')).toBeNull();

    // Never auto-merge two books solely by identical title when ISBNs differ
    const deduped = deduplicateDiscoveredBooks([
      {
        provider: 'openlibrary',
        providerId: '/works/OL1W',
        attribution: 'Open Library',
        title: 'Treasure Island',
        author: 'R. L. Stevenson',
        authorKey: 'ol:1',
        publishYear: 1883,
        isbns: ['9780141321004'],
        pageCount: 256,
        publisher: 'Puffin Classics',
        coverUrl: null,
        wordCount: null,
        isConfirmedWordless: false,
        wordSource: null,
        wordVerified: false,
        seriesName: null,
        seriesKey: null,
        seriesOrder: null,
        seriesTotalVolumes: null,
        editions: [],
      },
      {
        provider: 'googlebooks',
        providerId: 'gb-abridged',
        attribution: 'Google Books',
        title: 'Treasure Island',
        author: 'Retold by J. Editor',
        authorKey: 'name:j-editor',
        publishYear: 2020,
        isbns: ['9781409581000'],
        pageCount: 48,
        publisher: 'Young Readers Abridged',
        coverUrl: null,
        wordCount: null,
        isConfirmedWordless: false,
        wordSource: null,
        wordVerified: false,
        seriesName: null,
        seriesKey: null,
        seriesOrder: null,
        seriesTotalVolumes: null,
        editions: [],
      },
    ]);
    expect(deduped).toHaveLength(2);

    // Fixture env flags work in non-prod (both OMS_TEST_CATALOGUE and OMS_ALLOW_TEST_FIXTURES) with all 3 Willow covers
    clearDiscoveryCache();
    const prevFlag = process.env.OMS_TEST_CATALOGUE;
    const prevAllowFlag = process.env.OMS_ALLOW_TEST_FIXTURES;
    const prevOnlyFlag = process.env.OMS_TEST_CATALOGUE_ONLY;
    process.env.OMS_TEST_CATALOGUE = '0';
    process.env.OMS_ALLOW_TEST_FIXTURES = '1';
    process.env.OMS_TEST_CATALOGUE_ONLY = '1';
    try {
      const willowRes = await discoverBooks('Willow');
      expect(willowRes.results.map((r) => r.coverUrl)).toEqual([
        '/api/assets/library-book-willow-wood',
        '/api/assets/library-book-willow-lake',
        '/api/assets/library-book-little-willow',
      ]);

      // Graceful offline search error when fixtures disabled
      clearDiscoveryCache();
      process.env.OMS_ALLOW_TEST_FIXTURES = '0';
      process.env.OMS_TEST_CATALOGUE_ONLY = '0';
      const offline = await discoverBooks('Matilda', {
        fetchImpl: async () => {
          throw new Error('ECONNREFUSED');
        },
      });
      expect(offline.degraded).toBe(true);
      expect(offline.results).toEqual([]);
      expect(offline.warnings.join(' ')).toContain('add the book by hand');
    } finally {
      if (prevFlag === undefined) delete process.env.OMS_TEST_CATALOGUE;
      else process.env.OMS_TEST_CATALOGUE = prevFlag;
      if (prevAllowFlag === undefined) delete process.env.OMS_ALLOW_TEST_FIXTURES;
      else process.env.OMS_ALLOW_TEST_FIXTURES = prevAllowFlag;
      if (prevOnlyFlag === undefined) delete process.env.OMS_TEST_CATALOGUE_ONLY;
      else process.env.OMS_TEST_CATALOGUE_ONLY = prevOnlyFlag;
    }
  });
});
