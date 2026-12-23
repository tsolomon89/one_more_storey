import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createIsolatedTestDb, type DbConnectionHandle } from '@/db';
import { seedFixtureWorks, seedSyntheticFamily, type SeededFamilyResult, type SeededFixtureWorks } from '@/db/fixtures';
import { GENERIC_VISIT_DENIED_MESSAGE } from '@/domain';
import {
  validateGuestGrantToken,
  type AuthenticatedAccount,
} from '@/server/auth';
import {
  closeReaderVisitsByParent,
  confirmFinishReading,
  createManualBook,
  enterGuestVisit,
  getGuestHouseProjection,
  getGuestRoomProjection,
  getReaderHouseState,
  getReaderTreasuresView,
  startReadingAttempt,
  updateOwnerVisitSettings,
  updateTreasureDisplay,
} from '@/server/services';

describe('Integration: Reading Treasures, House Visits, Privacy Projection & Revocation', () => {
  let handle: DbConnectionHandle;
  let family: SeededFamilyResult;
  let works: SeededFixtureWorks;
  let parentAcc: AuthenticatedAccount;
  let readerAAcc: AuthenticatedAccount;
  let readerBAcc: AuthenticatedAccount;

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
    readerBAcc = {
      id: family.readerB.id,
      familyId: family.familyId,
      role: 'reader',
      username: family.readerB.username,
      displayName: family.readerB.displayName,
      playerId: family.readerB.playerId,
      defaultDifficulty: 'atLevel',
      active: true,
    };
  });

  afterEach(async () => {
    await handle.close();
  });

  it('tracks series, author, known-word treasures accurately and allows free display without replacing working-bookshelf', async () => {
    // Finish all 3 volumes of Willow Tales by Clara Meadow -> unlocks Golden Bookmark + Special Bookcase!
    for (const workId of [works.willowWoodId, works.willowLakeId, works.littleWillowId]) {
      await startReadingAttempt(handle.db, readerAAcc.id, { workId, format: 'paper' });
      await confirmFinishReading(handle.db, readerAAcc.id, { workId });
    }

    let treasuresView = await getReaderTreasuresView(handle.db, readerAAcc.id);
    const byId = Object.fromEntries(treasuresView.treasures.map((t) => [t.id, t]));
    expect(byId['golden-bookmark'].earned).toBe(true);
    expect(byId['special-bookcase'].earned).toBe(true);
    expect(byId['authors-writing-desk'].earned).toBe(false);
    expect(byId['authors-writing-desk'].current).toBe(3);

    // Add 2 more books by Clara Meadow (total 5 distinct by author) with band-only (no exact words)
    for (let i = 4; i <= 5; i++) {
      const { work } = await createManualBook(handle.db, parentAcc, {
        title: `Willow Companion ${i}`,
        author: 'Clara Meadow',
        wordBandIndex: 7, // 5001-10000 band, NO exact word count!
      });
      await startReadingAttempt(handle.db, readerAAcc.id, { workId: work.id, format: 'paper' });
      await confirmFinishReading(handle.db, readerAAcc.id, { workId: work.id });
    }

    // Even with two 5k-10k band books, Reading Chair (10,000 known words) MUST NOT unlock because exact words < 10k!
    treasuresView = await getReaderTreasuresView(handle.db, readerAAcc.id);
    const afterAuthor = Object.fromEntries(treasuresView.treasures.map((t) => [t.id, t]));
    expect(afterAuthor['authors-writing-desk'].earned).toBe(true);
    expect(afterAuthor['reading-chair'].earned).toBe(false);
    expect(afterAuthor['reading-chair'].qualifiedWordNote).toContain('Known words only');

    // Finish Starbound Atlas (40,009 exact words) -> unlocks Reading Chair (10k)!
    await startReadingAttempt(handle.db, readerAAcc.id, { workId: works.longNovelId, format: 'paper' });
    await confirmFinishReading(handle.db, readerAAcc.id, { workId: works.longNovelId });

    treasuresView = await getReaderTreasuresView(handle.db, readerAAcc.id);
    const afterNovel = Object.fromEntries(treasuresView.treasures.map((t) => [t.id, t]));
    expect(afterNovel['reading-chair'].earned).toBe(true);

    // Display Special Bookcase in Living Room for FREE (wallet unchanged), refuse working-bookshelf and locked room
    const walletBefore = (await getReaderHouseState(handle.db, readerAAcc.id)).wallet;
    await expect(
      updateTreasureDisplay(handle.db, readerAAcc.id, {
        treasureId: 'special-bookcase',
        roomId: 'living-room',
        slotId: 'working-bookshelf',
      }),
    ).rejects.toMatchObject({ status: 403, code: 'SLOT_PROTECTED' });

    await expect(
      updateTreasureDisplay(handle.db, readerAAcc.id, {
        treasureId: 'special-bookcase',
        roomId: 'enchanted-library',
      }),
    ).rejects.toMatchObject({ status: 403, code: 'ROOM_LOCKED' });

    const displayed = await updateTreasureDisplay(handle.db, readerAAcc.id, {
      treasureId: 'special-bookcase',
      roomId: 'living-room',
      slotId: 'trophy-ledge',
    });
    expect(displayed.cost).toBe(0);
    expect((await getReaderHouseState(handle.db, readerAAcc.id)).wallet).toEqual(walletBefore);
  });

  it('enforces visit secret rules, identical error messages, strict redacted guest DTO, shelf toggle, and immediate revocation', async () => {
    const fakeReq = new Request('http://localhost:3000/api/visits/enter', {
      method: 'POST',
      headers: { 'x-forwarded-for': '127.0.0.55' },
    });

    // Reader A finishes Willow Wood so there is a real book on the shelf
    await startReadingAttempt(handle.db, readerAAcc.id, {
      workId: works.willowWoodId,
      format: 'paper',
    });
    await confirmFinishReading(handle.db, readerAAcc.id, {
      workId: works.willowWoodId,
    });

    // Reject weak secret & reject reuse of login password!
    await expect(
      updateOwnerVisitSettings(handle.db, readerAAcc, {
        enabled: true,
        newSecret: 'password',
      }),
    ).rejects.toMatchObject({ status: 400, code: 'INVALID_VISIT_SECRET' });

    await expect(
      updateOwnerVisitSettings(handle.db, readerAAcc, {
        enabled: true,
        newSecret: family.readerA.password,
      }),
    ).rejects.toMatchObject({ status: 400, code: 'SECRET_REUSES_LOGIN_PASSWORD' });

    // Unknown ID & Closed Door produce IDENTICAL error message
    const errUnknown = await enterGuestVisit(handle.db, readerBAcc, fakeReq, {
      playerId: 'ZZZ-99',
      secret: 'velvet acorn lantern',
    }).catch((e) => e);
    const errClosed = await enterGuestVisit(handle.db, readerBAcc, fakeReq, {
      playerId: readerAAcc.playerId,
      secret: 'velvet acorn lantern',
    }).catch((e) => e);

    expect(errUnknown.status).toBe(401);
    expect(errClosed.status).toBe(401);
    expect(errUnknown.message).toBe(GENERIC_VISIT_DENIED_MESSAGE);
    expect(errClosed.message).toBe(GENERIC_VISIT_DENIED_MESSAGE);

    // Owner opens visits with strong unrelated-word secret
    await updateOwnerVisitSettings(handle.db, readerAAcc, {
      enabled: true,
      newSecret: 'velvet acorn lantern',
      shareFinishedBooks: false,
    });

    // Wrong secret gives the EXACT SAME message
    const errWrong = await enterGuestVisit(handle.db, readerBAcc, fakeReq, {
      playerId: readerAAcc.playerId,
      secret: 'wrong three words',
    }).catch((e) => e);
    expect(errWrong.status).toBe(401);
    expect(errWrong.message).toBe(GENERIC_VISIT_DENIED_MESSAGE);

    // Correct credentials succeed -> strict allowlist guest projection hides book titles/covers & private data
    const visit = await enterGuestVisit(handle.db, readerBAcc, fakeReq, {
      playerId: readerAAcc.playerId,
      secret: 'velvet acorn lantern',
    });
    expect(visit.projection.mode).toBe('guest');
    expect(visit.projection.shareFinishedBooks).toBe(false);
    expect(visit.projection.finishedBookCount).toBe(1);
    expect(visit.projection.shelfSpines[0]).not.toHaveProperty('title');
    expect(visit.projection.shelfSpines[0]).not.toHaveProperty('coverUrl');
    const serializedPrivate = JSON.stringify(visit.projection);
    expect(serializedPrivate).not.toContain('Willow Wood');
    expect(serializedPrivate).not.toContain(readerAAcc.username);
    expect(serializedPrivate).not.toContain('lifetimePoints');
    expect(serializedPrivate).not.toContain('availablePoints');

    // Locked room cannot be viewed by guest
    const validGrant = (await validateGuestGrantToken(visit.token, readerBAcc.id, handle.db))!;
    expect(validGrant).not.toBeNull();
    await expect(
      getGuestRoomProjection(handle.db, validGrant, 'observatory'),
    ).rejects.toMatchObject({ status: 404 });

    // Owner enables shareFinishedBooks -> guest sees completed title & cover ONLY
    await updateOwnerVisitSettings(handle.db, readerAAcc, { shareFinishedBooks: true });
    const sharedGrant = (await validateGuestGrantToken(visit.token, readerBAcc.id, handle.db))!;
    const sharedProj = await getGuestHouseProjection(handle.db, sharedGrant);
    expect(sharedProj.shareFinishedBooks).toBe(true);
    expect(sharedProj.shelfSpines[0].title).toBe('Willow Wood');

    // Owner turns shareFinishedBooks OFF again -> guest can no longer retrieve title!
    await updateOwnerVisitSettings(handle.db, readerAAcc, { shareFinishedBooks: false });
    const hiddenGrant = (await validateGuestGrantToken(visit.token, readerBAcc.id, handle.db))!;
    const hiddenProj = await getGuestHouseProjection(handle.db, hiddenGrant);
    expect(hiddenProj.shelfSpines[0]).not.toHaveProperty('title');

    // Secret rotation immediately invalidates existing guest grant!
    await updateOwnerVisitSettings(handle.db, readerAAcc, { newSecret: 'mossy kettle orchard' });
    const afterRotate = await validateGuestGrantToken(visit.token, readerBAcc.id, handle.db);
    expect(afterRotate).toBeNull();

    // Re-enter with new secret, then parent closes visits -> immediately revoked!
    const visit2 = await enterGuestVisit(handle.db, readerBAcc, fakeReq, {
      playerId: readerAAcc.playerId,
      secret: 'mossy kettle orchard',
    });
    expect(await validateGuestGrantToken(visit2.token, readerBAcc.id, handle.db)).not.toBeNull();
    await closeReaderVisitsByParent(handle.db, parentAcc, readerAAcc.id);
    expect(await validateGuestGrantToken(visit2.token, readerBAcc.id, handle.db)).toBeNull();

    // Visitor B's own house state remained completely untouched
    expect((await getReaderHouseState(handle.db, readerBAcc.id)).wallet).toEqual({
      lifetimePoints: 0,
      availablePoints: 0,
    });
  });
});
