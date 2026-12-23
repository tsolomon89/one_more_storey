import crypto from "node:crypto";
import { getStarterOwnedItemsForRoom } from "@/artwork/catalogue";
import { type RoomId } from "@/config/balance";
import { type AppDatabase } from "@/db";
import {
  accounts,
  ownedItems,
  pointLedger,
  readerTreasures,
  readerWorks,
  readingAttempts,
  roomLayouts,
  roomUnlocks,
  visitPolicies,
  wordCountContributions,
} from "@/db/schema";
import { hashSecret, stablePayloadHash } from "@/server/auth/password";
import {
  initializeReaderStarterData,
  resolveRoomLayoutForFixture,
  seedCompleteHouseReader,
  seedFixtureWorks,
  seedSyntheticFamily,
  type SeededAccountInfo,
  type SeededFixtureWorks,
} from "./fixtures";

export interface CaptureSeedResult {
  familyId: string;
  parent: SeededAccountInfo;
  /** Fresh reader with only Living Room open, 0 pts, empty shelf (`house-new`) */
  freshReader: SeededAccountInfo;
  /** Reader actively reading Willow Wood (paper 24/40) + Willow Lake saved + pending Lantern Mystery (`bookshelf`, `log-paper`, `parent-queue`) */
  activeReader: SeededAccountInfo;
  /** Reader actively reading Willow Wood on Kindle at 60% (`log-kindle`) */
  kindleReader: SeededAccountInfo;
  /** Reader with Willow Wood at 40/40 (100%) still unpaid (`finish-ready`) */
  readyToFinishReader: SeededAccountInfo;
  /** Reader with Willow Wood finished (+40 pts, 1 unclaimed key, Golden Bookmark) & Meadow/Stardust/Cherry rugs unbought (`finish-celebrate`, `choose-room`, `work-history`, `reread-start`, `edit-slots`, `rug-preview`, `desktop-decorate`, `treasures`, `treasure-detail`, `treasure-equipped`) */
  celebratedReader: SeededAccountInfo;
  /** Reader with Meadow rug bought (40 lifetime, 15 available) + Willow Wood reread at 60% (`rug-saved`, `reread-progress`, `living-room-focus`) */
  decoratedReader: SeededAccountInfo;
  /** Reader with 320 lifetime points, Living Room + Bedroom + Kitchen open, 3 unclaimed keys with Observatory & Secret Garden BOTH unclaimed (`desktop-choose`) */
  multiKeyReader: SeededAccountInfo;
  /** Reader with all 15 rooms unlocked and furnished in Look A (`house-complete`, `cutaway`) */
  completeHouseReader: SeededAccountInfo;
  /** Reader whose house is open for visits with Living Room + Enchanted Library unlocked (`visit-settings`, `visit-guest`) */
  hostReader: SeededAccountInfo;
  hostVisitSecret: string;
  works: SeededFixtureWorks;
}

/**
 * Populates an isolated capture/test database with deterministic synthetic states
 * covering every visual screen in contracts/visuals.json.
 * Strictly forbidden in NODE_ENV=production.
 */
export async function seedCaptureDatabase(
  db: AppDatabase
): Promise<CaptureSeedResult> {
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "seedCaptureDatabase is strictly forbidden when NODE_ENV=production."
    );
  }

  const baseDate = new Date("2026-06-15T12:00:00Z");
  const family = await seedSyntheticFamily(db, {
    familyName: "Storybook Capture Family",
    prefix: "cap-",
  });
  const works = await seedFixtureWorks(db, family.familyId);

  const createExtraReader = async (
    username: string,
    displayName: string,
    playerId: string
  ): Promise<SeededAccountInfo> => {
    const password = `CapturePass-${username}-2026!`;
    const id = crypto.randomUUID();
    const passwordHash = await hashSecret(password);
    await db.insert(accounts).values({
      id,
      familyId: family.familyId,
      role: "reader",
      username,
      displayName,
      passwordHash,
      playerId,
      defaultDifficulty: "atLevel",
      active: true,
      createdAt: baseDate,
      updatedAt: baseDate,
    });
    await initializeReaderStarterData(db, id);
    return {
      id,
      username,
      password,
      displayName,
      playerId,
      role: "reader",
    };
  };

  const unlockExtraRoomForFixture = async (
    readerId: string,
    milestoneOrdinal: number,
    thresholdPointsSnapshot: number,
    roomId: RoomId,
    mode: "starter" | "lookA" = "lookA"
  ) => {
    await db
      .insert(roomUnlocks)
      .values({
        id: crypto.randomUUID(),
        readerId,
        milestoneOrdinal,
        thresholdPointsSnapshot,
        earnedAt: baseDate,
        roomId,
        claimedAt: baseDate,
      })
      .onConflictDoNothing();

    const layout = resolveRoomLayoutForFixture(roomId, mode);
    await db
      .insert(roomLayouts)
      .values({
        id: crypto.randomUUID(),
        readerId,
        roomId,
        equippedJson: layout,
        revision: 1,
        updatedAt: baseDate,
      })
      .onConflictDoUpdate({
        target: [roomLayouts.readerId, roomLayouts.roomId],
        set: { equippedJson: layout, updatedAt: baseDate },
      });

    const owned = new Set<string>([
      ...getStarterOwnedItemsForRoom(roomId),
      ...Object.values(layout),
    ]);
    for (const itemId of owned) {
      await db
        .insert(ownedItems)
        .values({
          id: crypto.randomUUID(),
          readerId,
          itemId,
          source: "starter",
          acquiredAt: baseDate,
        })
        .onConflictDoNothing();
    }
  };

  const livingStarterLayout = resolveRoomLayoutForFixture(
    "living-room",
    "starter"
  );

  // 1. freshReader = family.readerA (cap-pip): untouched day-1 state
  const freshReader = family.readerA;

  // 2. activeReader = family.readerB (cap-wren): reading Willow Wood (page 24/40) + Willow Lake saved + pending Lantern Mystery
  const activeReader = family.readerB;
  const activeAttemptId = crypto.randomUUID();
  await db.insert(readerWorks).values([
    {
      id: crypto.randomUUID(),
      readerId: activeReader.id,
      workId: works.willowWoodId,
      status: "reading",
      difficulty: "atLevel",
      isFavourite: true,
      activeAttemptId,
      updatedAt: baseDate,
    },
    {
      id: crypto.randomUUID(),
      readerId: activeReader.id,
      workId: works.willowLakeId,
      status: "want_to_read",
      difficulty: "atLevel",
      isFavourite: false,
      activeAttemptId: null,
      updatedAt: baseDate,
    },
    {
      id: crypto.randomUUID(),
      readerId: activeReader.id,
      workId: works.unknownLengthId,
      status: "finished",
      difficulty: "atLevel",
      isFavourite: false,
      activeAttemptId: null,
      updatedAt: baseDate,
    },
  ]);
  await db.insert(readingAttempts).values([
    {
      id: activeAttemptId,
      readerId: activeReader.id,
      workId: works.willowWoodId,
      format: "paper",
      status: "active",
      currentPage: 24,
      totalPages: 40,
      percentRead: 60,
      pricingStatus: "unpriced",
      createdAt: baseDate,
      updatedAt: baseDate,
    },
    {
      id: crypto.randomUUID(),
      readerId: activeReader.id,
      workId: works.unknownLengthId,
      format: "paper",
      status: "completed",
      currentPage: 64,
      totalPages: 64,
      percentRead: 100,
      ordinalForWork: 1,
      completedAt: new Date(baseDate.getTime() - 86_400_000),
      pricingStatus: "pending",
      difficultySnapshot: "atLevel",
      settingsVersionSnapshot: 1,
      wordBandSnapshot: null,
      exactWordCountSnapshot: null,
      pointsAwarded: null,
      operationId: "cap-pending-1",
      createdAt: baseDate,
      updatedAt: baseDate,
    },
  ]);

  // 2b. kindleReader: Willow Wood active on Kindle at 60%
  const kindleReader = await createExtraReader(
    "cap-kindle",
    "Lark",
    "LRK-28"
  );
  const kindleAttemptId = crypto.randomUUID();
  await db.insert(readerWorks).values({
    id: crypto.randomUUID(),
    readerId: kindleReader.id,
    workId: works.willowWoodId,
    status: "reading",
    difficulty: "atLevel",
    isFavourite: false,
    activeAttemptId: kindleAttemptId,
    updatedAt: baseDate,
  });
  await db.insert(readingAttempts).values({
    id: kindleAttemptId,
    readerId: kindleReader.id,
    workId: works.willowWoodId,
    format: "kindle",
    status: "active",
    currentPage: null,
    totalPages: null,
    percentRead: 60,
    pricingStatus: "unpriced",
    createdAt: baseDate,
    updatedAt: baseDate,
  });

  // 2c. readyToFinishReader: Willow Wood at 40/40 (100%) still unpaid
  const readyToFinishReader = await createExtraReader(
    "cap-ready",
    "Bramble",
    "BRM-29"
  );
  const readyAttemptId = crypto.randomUUID();
  await db.insert(readerWorks).values({
    id: crypto.randomUUID(),
    readerId: readyToFinishReader.id,
    workId: works.willowWoodId,
    status: "reading",
    difficulty: "atLevel",
    isFavourite: true,
    activeAttemptId: readyAttemptId,
    updatedAt: baseDate,
  });
  await db.insert(readingAttempts).values({
    id: readyAttemptId,
    readerId: readyToFinishReader.id,
    workId: works.willowWoodId,
    format: "paper",
    status: "active",
    currentPage: 40,
    totalPages: 40,
    percentRead: 100,
    pricingStatus: "unpriced",
    createdAt: baseDate,
    updatedAt: baseDate,
  });

  // 3. celebratedReader: finished Willow Wood (+40 pts, 1 unclaimed key, Golden Bookmark, Meadow/Stardust/Cherry unbought)
  // Also owns Crescent lamp (starter bonus for desktop-decorate visual alignment) while preserving exact 40 available pts.
  const celebratedReader = await createExtraReader(
    "cap-celebrated",
    "Clover",
    "CLV-31"
  );
  const celebAttemptId = crypto.randomUUID();
  await db
    .insert(ownedItems)
    .values({
      id: crypto.randomUUID(),
      readerId: celebratedReader.id,
      itemId: "living-room-side-light-b",
      source: "starter",
      acquiredAt: baseDate,
    })
    .onConflictDoNothing();
  await db.insert(readerWorks).values({
    id: crypto.randomUUID(),
    readerId: celebratedReader.id,
    workId: works.willowWoodId,
    status: "finished",
    difficulty: "atLevel",
    isFavourite: true,
    activeAttemptId: null,
    updatedAt: baseDate,
  });
  await db.insert(readingAttempts).values({
    id: celebAttemptId,
    readerId: celebratedReader.id,
    workId: works.willowWoodId,
    format: "paper",
    status: "completed",
    currentPage: 40,
    totalPages: 40,
    percentRead: 100,
    ordinalForWork: 1,
    completedAt: baseDate,
    pricingStatus: "settled",
    difficultySnapshot: "atLevel",
    settingsVersionSnapshot: 1,
    wordBandSnapshot: 4,
    exactWordCountSnapshot: 687,
    pointsAwarded: 40,
    operationId: "cap-celeb-finish-1",
    createdAt: baseDate,
    updatedAt: baseDate,
  });
  await db.insert(pointLedger).values({
    id: crypto.randomUUID(),
    readerId: celebratedReader.id,
    deltaLifetime: 40,
    deltaAvailable: 40,
    reason: "book_finish",
    referenceId: celebAttemptId,
    operationId: "cap-celeb-finish-1",
    payloadHash: stablePayloadHash({ attemptId: celebAttemptId, pts: 40 }),
    createdAt: baseDate,
  });
  await db.insert(roomUnlocks).values({
    id: crypto.randomUUID(),
    readerId: celebratedReader.id,
    milestoneOrdinal: 2,
    thresholdPointsSnapshot: 40,
    earnedAt: baseDate,
    roomId: null,
    claimedAt: null,
  });
  await db.insert(readerTreasures).values({
    id: crypto.randomUUID(),
    readerId: celebratedReader.id,
    treasureId: "golden-bookmark",
    earnedAt: baseDate,
    displayedRoomId: "living-room",
    displayedSlotId: "bookshelf",
  });
  await db.insert(wordCountContributions).values({
    id: crypto.randomUUID(),
    readerId: celebratedReader.id,
    attemptId: celebAttemptId,
    countedWords: 687,
    updatedAt: baseDate,
  });

  // 4. decoratedReader: bought Meadow rug (40 lifetime, 15 available), reread of Willow Wood at 60%
  const decoratedReader = await createExtraReader(
    "cap-decorated",
    "Hazel",
    "HZL-42"
  );
  const decFinish1Id = crypto.randomUUID();
  const decReread2Id = crypto.randomUUID();
  const decPurchaseLedgerId = crypto.randomUUID();
  await db.insert(readerWorks).values({
    id: crypto.randomUUID(),
    readerId: decoratedReader.id,
    workId: works.willowWoodId,
    status: "reading",
    difficulty: "atLevel",
    isFavourite: true,
    activeAttemptId: decReread2Id,
    updatedAt: baseDate,
  });
  await db.insert(readingAttempts).values([
    {
      id: decFinish1Id,
      readerId: decoratedReader.id,
      workId: works.willowWoodId,
      format: "paper",
      status: "completed",
      currentPage: 40,
      totalPages: 40,
      percentRead: 100,
      ordinalForWork: 1,
      completedAt: new Date(baseDate.getTime() - 2 * 86_400_000),
      pricingStatus: "settled",
      difficultySnapshot: "atLevel",
      settingsVersionSnapshot: 1,
      wordBandSnapshot: 4,
      exactWordCountSnapshot: 687,
      pointsAwarded: 40,
      operationId: "cap-dec-finish-1",
      createdAt: baseDate,
      updatedAt: baseDate,
    },
    {
      id: decReread2Id,
      readerId: decoratedReader.id,
      workId: works.willowWoodId,
      format: "kindle",
      status: "active",
      currentPage: null,
      totalPages: null,
      percentRead: 60,
      pricingStatus: "unpriced",
      createdAt: baseDate,
      updatedAt: baseDate,
    },
  ]);
  await db.insert(pointLedger).values([
    {
      id: crypto.randomUUID(),
      readerId: decoratedReader.id,
      deltaLifetime: 40,
      deltaAvailable: 40,
      reason: "book_finish",
      referenceId: decFinish1Id,
      operationId: "cap-dec-finish-1",
      payloadHash: stablePayloadHash({ attemptId: decFinish1Id }),
      createdAt: baseDate,
    },
    {
      id: decPurchaseLedgerId,
      readerId: decoratedReader.id,
      deltaLifetime: 0,
      deltaAvailable: -25,
      reason: "shop_purchase",
      referenceId: "living-room-rug-a",
      operationId: "cap-dec-buy-rug",
      payloadHash: stablePayloadHash({ itemId: "living-room-rug-a" }),
      createdAt: baseDate,
    },
  ]);
  await db.insert(ownedItems).values({
    id: crypto.randomUUID(),
    readerId: decoratedReader.id,
    itemId: "living-room-rug-a",
    source: "purchase",
    purchaseLedgerId: decPurchaseLedgerId,
    acquiredAt: baseDate,
  });
  await db
    .insert(roomLayouts)
    .values({
      id: crypto.randomUUID(),
      readerId: decoratedReader.id,
      roomId: "living-room",
      equippedJson: {
        ...livingStarterLayout,
        rug: "living-room-rug-a",
      },
      revision: 2,
      updatedAt: baseDate,
    })
    .onConflictDoUpdate({
      target: [roomLayouts.readerId, roomLayouts.roomId],
      set: {
        equippedJson: {
          ...livingStarterLayout,
          rug: "living-room-rug-a",
        },
        revision: 2,
        updatedAt: baseDate,
      },
    });
  await db.insert(readerTreasures).values({
    id: crypto.randomUUID(),
    readerId: decoratedReader.id,
    treasureId: "golden-bookmark",
    earnedAt: baseDate,
    displayedRoomId: "living-room",
    displayedSlotId: "bookshelf",
  });

  // 5. multiKeyReader: 320 lifetime points (6 entitlements: Living Room + Bedroom + Kitchen open,
  // 3 unclaimed keys remaining; Observatory and Secret Garden BOTH unclaimed for desktop-choose)
  const multiKeyReader = await createExtraReader(
    "cap-multikey",
    "Fern",
    "FRN-53"
  );
  const mkAttemptId = crypto.randomUUID();
  await db.insert(readerWorks).values({
    id: crypto.randomUUID(),
    readerId: multiKeyReader.id,
    workId: works.longNovelId,
    status: "finished",
    difficulty: "atLevel",
    isFavourite: true,
    activeAttemptId: null,
    updatedAt: baseDate,
  });
  await db.insert(readingAttempts).values({
    id: mkAttemptId,
    readerId: multiKeyReader.id,
    workId: works.longNovelId,
    format: "paper",
    status: "completed",
    currentPage: 220,
    totalPages: 220,
    percentRead: 100,
    ordinalForWork: 1,
    completedAt: baseDate,
    pricingStatus: "settled",
    difficultySnapshot: "atLevel",
    settingsVersionSnapshot: 1,
    wordBandSnapshot: 10,
    exactWordCountSnapshot: 40009,
    pointsAwarded: 320,
    operationId: "cap-mk-finish-1",
    createdAt: baseDate,
    updatedAt: baseDate,
  });
  await db.insert(pointLedger).values({
    id: crypto.randomUUID(),
    readerId: multiKeyReader.id,
    deltaLifetime: 320,
    deltaAvailable: 320,
    reason: "book_finish",
    referenceId: mkAttemptId,
    operationId: "cap-mk-finish-1",
    payloadHash: stablePayloadHash({ attemptId: mkAttemptId }),
    createdAt: baseDate,
  });
  await unlockExtraRoomForFixture(multiKeyReader.id, 2, 40, "bedroom", "lookA");
  await unlockExtraRoomForFixture(multiKeyReader.id, 3, 100, "kitchen", "lookA");
  const unclaimedThresholds = [
    { ordinal: 4, threshold: 160 },
    { ordinal: 5, threshold: 220 },
    { ordinal: 6, threshold: 300 },
  ];
  for (const item of unclaimedThresholds) {
    await db.insert(roomUnlocks).values({
      id: crypto.randomUUID(),
      readerId: multiKeyReader.id,
      milestoneOrdinal: item.ordinal,
      thresholdPointsSnapshot: item.threshold,
      earnedAt: baseDate,
      roomId: null,
      claimedAt: null,
    });
  }

  // 6. completeHouseReader: all 15 rooms unlocked and furnished with Look A
  const completeHouseReader = await seedCompleteHouseReader(db, family.familyId, {
    username: "cap-complete",
    password: "CapturePass-cap-complete-2026!",
    displayName: "Rowan",
    playerId: "RWN-64",
    workIdsForShelf: [works.willowWoodId, works.willowLakeId, works.littleWillowId],
  });

  // 7. hostReader: visits open (`RBN-75` / `lantern-meadow-teacup`), Living Room (with rug) + Enchanted Library open
  const hostReader = await createExtraReader("cap-host", "Robin", "RBN-75");
  const hostAttemptId = crypto.randomUUID();
  const hostVisitSecret = "lantern-meadow-teacup";
  const hostVisitHash = await hashSecret(hostVisitSecret);
  await db.insert(readerWorks).values({
    id: crypto.randomUUID(),
    readerId: hostReader.id,
    workId: works.willowWoodId,
    status: "finished",
    difficulty: "atLevel",
    isFavourite: true,
    activeAttemptId: null,
    updatedAt: baseDate,
  });
  await db.insert(readingAttempts).values({
    id: hostAttemptId,
    readerId: hostReader.id,
    workId: works.willowWoodId,
    format: "paper",
    status: "completed",
    currentPage: 40,
    totalPages: 40,
    percentRead: 100,
    ordinalForWork: 1,
    completedAt: baseDate,
    pricingStatus: "settled",
    difficultySnapshot: "atLevel",
    settingsVersionSnapshot: 1,
    wordBandSnapshot: 4,
    exactWordCountSnapshot: 687,
    pointsAwarded: 40,
    operationId: "cap-host-finish-1",
    createdAt: baseDate,
    updatedAt: baseDate,
  });
  await db.insert(pointLedger).values({
    id: crypto.randomUUID(),
    readerId: hostReader.id,
    deltaLifetime: 40,
    deltaAvailable: 40,
    reason: "book_finish",
    referenceId: hostAttemptId,
    operationId: "cap-host-finish-1",
    payloadHash: stablePayloadHash({ attemptId: hostAttemptId }),
    createdAt: baseDate,
  });
  await db
    .insert(ownedItems)
    .values({
      id: crypto.randomUUID(),
      readerId: hostReader.id,
      itemId: "living-room-rug-a",
      source: "starter",
      acquiredAt: baseDate,
    })
    .onConflictDoNothing();
  await db
    .insert(roomLayouts)
    .values({
      id: crypto.randomUUID(),
      readerId: hostReader.id,
      roomId: "living-room",
      equippedJson: { ...livingStarterLayout, rug: "living-room-rug-a" },
      revision: 2,
      updatedAt: baseDate,
    })
    .onConflictDoUpdate({
      target: [roomLayouts.readerId, roomLayouts.roomId],
      set: {
        equippedJson: { ...livingStarterLayout, rug: "living-room-rug-a" },
        revision: 2,
        updatedAt: baseDate,
      },
    });
  await unlockExtraRoomForFixture(
    hostReader.id,
    2,
    40,
    "enchanted-library",
    "lookA"
  );
  await db
    .insert(visitPolicies)
    .values({
      ownerId: hostReader.id,
      enabled: true,
      secretHash: hostVisitHash,
      accessVersion: 1,
      shareFinishedBooks: false,
      updatedAt: baseDate,
    })
    .onConflictDoUpdate({
      target: visitPolicies.ownerId,
      set: {
        enabled: true,
        secretHash: hostVisitHash,
        accessVersion: 1,
        shareFinishedBooks: false,
        updatedAt: baseDate,
      },
    });

  return {
    familyId: family.familyId,
    parent: family.parent,
    freshReader,
    activeReader,
    kindleReader,
    readyToFinishReader,
    celebratedReader,
    decoratedReader,
    multiKeyReader,
    completeHouseReader,
    hostReader,
    hostVisitSecret,
    works,
  };
}
