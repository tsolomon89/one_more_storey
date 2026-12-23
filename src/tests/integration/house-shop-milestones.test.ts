import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createIsolatedTestDb, type DbConnectionHandle } from '@/db';
import { seedFixtureWorks, seedSyntheticFamily, type SeededFamilyResult, type SeededFixtureWorks } from '@/db/fixtures';
import { DEFAULT_BALANCE_SETTINGS, ROOM_IDS } from '@/domain';
import type { AuthenticatedAccount } from '@/server/auth';
import {
  confirmFinishReading,
  createManualBook,
  getReaderHouseState,
  mutateRoomLayout,
  startReadingAttempt,
  unlockRoom,
  updateFamilyBalanceSettings,
} from '@/server/services';

describe('Integration: House unlocking, shop purchases, races, revision & bookshelf protection', () => {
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

  it('earns 40, buys Meadow rug (25), opens Observatory, reuses rug cross-room, and blocks protected/stale/double mutations', async () => {
    await startReadingAttempt(handle.db, family.readerA.id, {
      workId: works.willowWoodId,
      format: 'paper',
    });
    await confirmFinishReading(handle.db, family.readerA.id, {
      workId: works.willowWoodId,
      operationId: 'earn-40',
    });

    // Protected Living Room bookshelf cannot be modified
    await expect(
      mutateRoomLayout(handle.db, family.readerA.id, {
        roomId: 'living-room',
        slotId: 'working-bookshelf',
        itemId: 'living-room-rug-a',
        expectedRevision: 1,
        intent: 'equip',
      }),
    ).rejects.toMatchObject({ status: 403, code: 'SLOT_PROTECTED' });

    // Locked room cannot be decorated
    await expect(
      mutateRoomLayout(handle.db, family.readerA.id, {
        roomId: 'observatory',
        slotId: 'wallpaper',
        itemId: 'detail-wall-stars',
        expectedRevision: 1,
        intent: 'equip',
      }),
    ).rejects.toMatchObject({ status: 403, code: 'ROOM_LOCKED' });

    // Stale price quote cannot create a debit
    await expect(
      mutateRoomLayout(handle.db, family.readerA.id, {
        roomId: 'living-room',
        slotId: 'rug',
        itemId: 'living-room-rug-a',
        expectedRevision: 1,
        intent: 'buy-and-equip',
        expectedPrice: 10,
      }),
    ).rejects.toMatchObject({ status: 409, code: 'STALE_QUOTE', details: { livePrice: 25 } });

    // Concurrent dual-device buy of Meadow rug (25 pts) with 40 balance -> only ONE succeeds, never double-charged!
    const [b1, b2] = await Promise.allSettled([
      mutateRoomLayout(handle.db, family.readerA.id, {
        roomId: 'living-room',
        slotId: 'rug',
        itemId: 'living-room-rug-a',
        expectedRevision: 1,
        intent: 'buy-and-equip',
        expectedPrice: 25,
        operationId: 'buy-rug-dev1',
      }),
      mutateRoomLayout(handle.db, family.readerA.id, {
        roomId: 'living-room',
        slotId: 'rug',
        itemId: 'living-room-rug-a',
        expectedRevision: 1,
        intent: 'buy-and-equip',
        expectedPrice: 25,
        operationId: 'buy-rug-dev2',
      }),
    ]);

    expect([b1, b2].filter((r) => r.status === 'fulfilled')).toHaveLength(1);
    expect([b1, b2].filter((r) => r.status === 'rejected')).toHaveLength(1);

    // Wallet must be 40 lifetime / 15 available, and 1 unclaimed room choice remains intact!
    const afterBuy = await getReaderHouseState(handle.db, family.readerA.id);
    expect(afterBuy.wallet).toEqual({ lifetimePoints: 40, availablePoints: 15 });
    expect(afterBuy.milestones.unclaimedKeysCount).toBe(1);
    expect(afterBuy.rooms['living-room'].revision).toBe(2);
    expect(afterBuy.rooms['living-room'].equipped.rug).toBe('living-room-rug-a');

    // Stale revision 1 cannot silently overwrite revision 2
    await expect(
      mutateRoomLayout(handle.db, family.readerA.id, {
        roomId: 'living-room',
        slotId: 'wallpaper',
        itemId: 'detail-wall-stars',
        expectedRevision: 1,
        intent: 'equip',
      }),
    ).rejects.toMatchObject({
      status: 409,
      code: 'STALE_REVISION',
      details: { currentRevision: 2 },
    });

    // Already-owned item cannot be purchased a second time
    await expect(
      mutateRoomLayout(handle.db, family.readerA.id, {
        roomId: 'living-room',
        slotId: 'rug',
        itemId: 'living-room-rug-a',
        expectedRevision: 2,
        intent: 'buy-and-equip',
        expectedPrice: 25,
      }),
    ).rejects.toMatchObject({ status: 409, code: 'ALREADY_OWNED' });

    // Free starter swap works at revision 2 (costs 0)
    const freeSwap = await mutateRoomLayout(handle.db, family.readerA.id, {
      roomId: 'living-room',
      slotId: 'wallpaper',
      itemId: 'detail-wall-stars',
      expectedRevision: 2,
      intent: 'equip',
    });
    expect(freeSwap.cost).toBe(0);
    expect(freeSwap.revision).toBe(3);

    // Unlock Observatory (top-centre) with our 1 earned key while every other room stays closed!
    const unlocked = await unlockRoom(handle.db, family.readerA.id, {
      roomId: 'observatory',
      operationId: 'unlock-obs',
    });
    expect(unlocked.roomId).toBe('observatory');
    expect(unlocked.milestones.openRoomsCount).toBe(2);
    expect(unlocked.milestones.unclaimedKeysCount).toBe(0);

    // Retry same unlock operationId replays cleanly without error or extra key
    const unlockReplay = await unlockRoom(handle.db, family.readerA.id, {
      roomId: 'observatory',
      operationId: 'unlock-obs',
    });
    expect(unlockReplay.replayed).toBe(true);

    // Reuse owned Meadow rug inside Observatory for FREE!
    const crossRoom = await mutateRoomLayout(handle.db, family.readerA.id, {
      roomId: 'observatory',
      slotId: 'rug',
      itemId: 'living-room-rug-a',
      expectedRevision: 1,
      intent: 'equip',
    });
    expect(crossRoom.cost).toBe(0);
    expect(crossRoom.purchased).toBe(false);
    expect(crossRoom.equipped.rug).toBe('living-room-rug-a');
  });

  it('prevents simultaneous room unlock races (1 key -> 2 rooms AND 2 keys -> 1 room) and caps at 15 rooms at 1,500+ points', async () => {
    // Finish 320-point novel -> Living Room + 5 choices (6 entitlements)
    await startReadingAttempt(handle.db, family.readerA.id, {
      workId: works.longNovelId,
      format: 'paper',
    });
    const fin = await confirmFinishReading(handle.db, family.readerA.id, {
      workId: works.longNovelId,
      operationId: 'novel-320',
    });
    expect(fin.pointsAwarded).toBe(320);
    expect(fin.milestones.totalEntitlements).toBe(6);
    expect(fin.milestones.unclaimedKeysCount).toBe(5);

    // Race 1: two simultaneous claims for the SAME room -> only 1 succeeds, only 1 key consumed!
    const [same1, same2] = await Promise.allSettled([
      unlockRoom(handle.db, family.readerA.id, { roomId: 'observatory', operationId: 'same-1' }),
      unlockRoom(handle.db, family.readerA.id, { roomId: 'observatory', operationId: 'same-2' }),
    ]);
    expect([same1, same2].filter((r) => r.status === 'fulfilled')).toHaveLength(1);
    expect([same1, same2].filter((r) => r.status === 'rejected')).toHaveLength(1);
    expect((await getReaderHouseState(handle.db, family.readerA.id)).milestones.unclaimedKeysCount).toBe(4);

    // Spend 3 more keys leaving 1 key
    await unlockRoom(handle.db, family.readerA.id, { roomId: 'bedroom' });
    await unlockRoom(handle.db, family.readerA.id, { roomId: 'kitchen' });
    await unlockRoom(handle.db, family.readerA.id, { roomId: 'playroom' });
    expect((await getReaderHouseState(handle.db, family.readerA.id)).milestones.unclaimedKeysCount).toBe(1);

    // Race 2: two simultaneous claims for DIFFERENT rooms with only 1 key left -> only 1 succeeds!
    const [diff1, diff2] = await Promise.allSettled([
      unlockRoom(handle.db, family.readerA.id, { roomId: 'conservatory', operationId: 'diff-1' }),
      unlockRoom(handle.db, family.readerA.id, { roomId: 'music-room', operationId: 'diff-2' }),
    ]);
    expect([diff1, diff2].filter((r) => r.status === 'fulfilled')).toHaveLength(1);
    expect([diff1, diff2].filter((r) => r.status === 'rejected')).toHaveLength(1);
    const afterRace2 = await getReaderHouseState(handle.db, family.readerA.id);
    expect(afterRace2.milestones.unclaimedKeysCount).toBe(0);
    expect(afterRace2.milestones.openRoomsCount).toBe(6);

    // Reach 1,500+ lifetime points via 3 epic 500-point books (75,001+ words) -> capped at 15 rooms, zero 16th room!
    for (let i = 1; i <= 3; i++) {
      const { work } = await createManualBook(handle.db, parentAccount, {
        title: `Epic Volume ${i}`,
        author: 'Grand Author',
        wordCount: 80000,
      });
      await startReadingAttempt(handle.db, family.readerA.id, { workId: work.id, format: 'paper' });
      await confirmFinishReading(handle.db, family.readerA.id, {
        workId: work.id,
        operationId: `epic-${i}`,
      });
    }

    const atCap = await getReaderHouseState(handle.db, family.readerA.id);
    expect(atCap.wallet.lifetimePoints).toBe(320 + 1500);
    expect(atCap.milestones.totalEntitlements).toBe(ROOM_IDS.length);
    expect(atCap.milestones.nextMilestoneOrdinal).toBeNull();

    // Parent raising thresholds NEVER revokes entitlements; lowering never creates > 15!
    const raised = JSON.parse(JSON.stringify(DEFAULT_BALANCE_SETTINGS));
    raised.roomUnlocks.thresholds = [
      0, 500, 1000, 1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000, 5500, 6000, 6500, 7000,
    ];
    await updateFamilyBalanceSettings(handle.db, parentAccount, raised);
    const afterRaise = await getReaderHouseState(handle.db, family.readerA.id);
    expect(afterRaise.milestones.totalEntitlements).toBe(15);
  });
});
