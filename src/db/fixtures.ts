import crypto from "node:crypto";
import {
  ALL_CATALOGUE_ITEMS,
  getRoomLookLayout,
  getStarterLayoutForRoom,
  getStarterOwnedItemsForRoom,
} from "@/artwork/catalogue";
import { ROOM_ART_BY_ID } from "@/artwork/registry";
import {
  DEFAULT_EDITABLE_BALANCE_SETTINGS,
  ROOM_IDS,
  type DifficultyKey,
  type RoomId,
} from "@/config/balance";
import { type AppDatabase } from "@/db";
import {
  accounts,
  editions,
  families,
  familySettings,
  ownedItems,
  pointLedger,
  readerTreasures,
  readerWorks,
  readingAttempts,
  roomLayouts,
  roomUnlocks,
  visitPolicies,
  wordCountContributions,
  works,
} from "@/db/schema";
import { hashSecret, stablePayloadHash } from "@/server/auth/password";

function assertNonProductionFixtureGuard(caller: string): void {
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      `${caller} is a test/development fixture helper and is strictly forbidden in NODE_ENV=production.`
    );
  }
}

export const LIVING_ROOM_STARTER_OWNED_ITEMS: readonly string[] = [
  "living-room-seat-a",
  "living-room-side-light-a",
  "detail-wall-strawberries",
  "detail-wall-stars",
  "detail-oak-floor",
  "detail-pale-floor",
  "detail-frame-botanical",
  "detail-frame-moon",
];

export const LIVING_ROOM_STARTER_LAYOUT: Readonly<Record<string, string>> = {
  wallpaper: "detail-wall-strawberries",
  flooring: "detail-oak-floor",
  "wall-art": "detail-frame-botanical",
  seat: "living-room-seat-a",
  "side-light": "living-room-side-light-a",
};

export interface SeededAccountInfo {
  id: string;
  username: string;
  password: string;
  displayName: string;
  playerId: string;
  role: "parent" | "reader";
}

export interface SeededFamilyResult {
  familyId: string;
  familyName: string;
  parent: SeededAccountInfo;
  readerA: SeededAccountInfo;
  readerB: SeededAccountInfo;
}

export function resolveRoomLayoutForFixture(
  roomId: RoomId,
  mode: "starter" | "lookA" | "lookB" = "starter"
): Record<string, string> {
  if (ROOM_ART_BY_ID[roomId]) {
    if (mode === "lookA") return getRoomLookLayout(roomId, "a");
    if (mode === "lookB") return getRoomLookLayout(roomId, "b");
    return getStarterLayoutForRoom(roomId);
  }
  if (roomId === "living-room") {
    return { ...LIVING_ROOM_STARTER_LAYOUT };
  }
  return {
    wallpaper: "detail-wall-strawberries",
    flooring: "detail-oak-floor",
    "wall-art": "detail-frame-botanical",
  };
}

export async function initializeReaderStarterData(
  db: AppDatabase,
  readerId: string,
  options?: {
    starterItems?: readonly string[];
    livingRoomLayout?: Record<string, string>;
  }
): Promise<void> {
  assertNonProductionFixtureGuard("initializeReaderStarterData");
  const now = new Date();
  const catalogueStarters = getStarterOwnedItemsForRoom("living-room");
  const starterItems =
    options?.starterItems ??
    (catalogueStarters.length > 0
      ? catalogueStarters
      : LIVING_ROOM_STARTER_OWNED_ITEMS);
  const layout =
    options?.livingRoomLayout ??
    resolveRoomLayoutForFixture("living-room", "starter");

  await db
    .insert(roomUnlocks)
    .values({
      id: crypto.randomUUID(),
      readerId,
      milestoneOrdinal: 1,
      thresholdPointsSnapshot: 0,
      earnedAt: now,
      roomId: "living-room",
      claimedAt: now,
    })
    .onConflictDoNothing();

  for (const itemId of starterItems) {
    await db
      .insert(ownedItems)
      .values({
        id: crypto.randomUUID(),
        readerId,
        itemId,
        source: "starter",
        acquiredAt: now,
      })
      .onConflictDoNothing();
  }

  await db
    .insert(roomLayouts)
    .values({
      id: crypto.randomUUID(),
      readerId,
      roomId: "living-room",
      equippedJson: layout,
      revision: 1,
      updatedAt: now,
    })
    .onConflictDoNothing();

  await db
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

export async function seedSyntheticFamily(
  db: AppDatabase,
  options?: {
    familyName?: string;
    prefix?: string;
    parentPassword?: string;
    readerAPassword?: string;
    readerBPassword?: string;
    readerADifficulty?: DifficultyKey;
    readerBDifficulty?: DifficultyKey;
  }
): Promise<SeededFamilyResult> {
  assertNonProductionFixtureGuard("seedSyntheticFamily");

  const prefix = options?.prefix ?? "";
  const familyId = crypto.randomUUID();
  const familyName = options?.familyName ?? "Maple Test Family";

  const parentPass = options?.parentPassword ?? "MapleParent-TestPass-2026!";
  const readerAPass = options?.readerAPassword ?? "PipReader-TestPass-2026!";
  const readerBPass = options?.readerBPassword ?? "WrenReader-TestPass-2026!";

  const [parentHash, readerAHash, readerBHash] = await Promise.all([
    hashSecret(parentPass),
    hashSecret(readerAPass),
    hashSecret(readerBPass),
  ]);

  const parentId = crypto.randomUUID();
  const readerAId = crypto.randomUUID();
  const readerBId = crypto.randomUUID();

  const suffix = prefix
    ? prefix.replace(/[^A-Z0-9]/gi, "").toUpperCase().slice(0, 2)
    : "";
  const numBase = suffix ? (Number.parseInt(suffix, 36) % 70) + 10 : 11;

  const parent: SeededAccountInfo = {
    id: parentId,
    username: `${prefix}parent`,
    password: parentPass,
    displayName: "Family Parent",
    playerId: `PRT-${String(numBase).padStart(2, "0")}`,
    role: "parent",
  };
  const readerA: SeededAccountInfo = {
    id: readerAId,
    username: `${prefix}pip`,
    password: readerAPass,
    displayName: "Pip",
    playerId: `PIP-${String(numBase + 1).padStart(2, "0")}`,
    role: "reader",
  };
  const readerB: SeededAccountInfo = {
    id: readerBId,
    username: `${prefix}wren`,
    password: readerBPass,
    displayName: "Wren",
    playerId: `WRN-${String(numBase + 2).padStart(2, "0")}`,
    role: "reader",
  };

  await db.insert(families).values({ id: familyId, name: familyName });
  await db.insert(familySettings).values({
    familyId,
    revision: 1,
    settingsJson: DEFAULT_EDITABLE_BALANCE_SETTINGS,
    updatedBy: parentId,
  });

  await db.insert(accounts).values([
    {
      id: parent.id,
      familyId,
      role: "parent",
      username: parent.username,
      displayName: parent.displayName,
      passwordHash: parentHash,
      playerId: parent.playerId,
      defaultDifficulty: "atLevel",
      active: true,
    },
    {
      id: readerA.id,
      familyId,
      role: "reader",
      username: readerA.username,
      displayName: readerA.displayName,
      passwordHash: readerAHash,
      playerId: readerA.playerId,
      defaultDifficulty: options?.readerADifficulty ?? "atLevel",
      active: true,
    },
    {
      id: readerB.id,
      familyId,
      role: "reader",
      username: readerB.username,
      displayName: readerB.displayName,
      passwordHash: readerBHash,
      playerId: readerB.playerId,
      defaultDifficulty: options?.readerBDifficulty ?? "atLevel",
      active: true,
    },
  ]);

  await initializeReaderStarterData(db, readerA.id);
  await initializeReaderStarterData(db, readerB.id);

  return { familyId, familyName, parent, readerA, readerB };
}

export interface SeededFixtureWorks {
  willowWoodId: string;
  willowLakeId: string;
  littleWillowId: string;
  unknownLengthId: string;
  wordlessBookId: string;
  longNovelId: string;
}

export async function seedFixtureWorks(
  db: AppDatabase,
  familyId: string
): Promise<SeededFixtureWorks> {
  assertNonProductionFixtureGuard("seedFixtureWorks");

  const willowWoodId = crypto.randomUUID();
  const willowLakeId = crypto.randomUUID();
  const littleWillowId = crypto.randomUUID();
  const unknownLengthId = crypto.randomUUID();
  const wordlessBookId = crypto.randomUUID();
  const longNovelId = crypto.randomUUID();

  await db.insert(works).values([
    {
      id: willowWoodId,
      familyId,
      canonicalTitle: "Willow Wood",
      author: "Clara Meadow",
      authorKey: "clara-meadow",
      seriesName: "Willow Tales",
      seriesKey: "willow-tales",
      seriesOrder: 1,
      seriesTotalVolumes: 3,
      coverUrl: "/api/assets/library-book-willow-wood",
      coverSource: "local",
      wordCount: 687,
      wordBandIndex: 4,
      isConfirmedWordless: false,
      wordSource: "fixture",
      wordVerified: true,
    },
    {
      id: willowLakeId,
      familyId,
      canonicalTitle: "Willow Lake",
      author: "Clara Meadow",
      authorKey: "clara-meadow",
      seriesName: "Willow Tales",
      seriesKey: "willow-tales",
      seriesOrder: 2,
      seriesTotalVolumes: 3,
      coverUrl: "/api/assets/library-book-willow-lake",
      coverSource: "local",
      wordCount: 310,
      wordBandIndex: 3,
      isConfirmedWordless: false,
      wordSource: "fixture",
      wordVerified: true,
    },
    {
      id: littleWillowId,
      familyId,
      canonicalTitle: "Little Willow",
      author: "Clara Meadow",
      authorKey: "clara-meadow",
      seriesName: "Willow Tales",
      seriesKey: "willow-tales",
      seriesOrder: 3,
      seriesTotalVolumes: 3,
      coverUrl: "/api/assets/library-book-little-willow",
      coverSource: "local",
      wordCount: 75,
      wordBandIndex: 1,
      isConfirmedWordless: false,
      wordSource: "fixture",
      wordVerified: true,
    },
    {
      id: unknownLengthId,
      familyId,
      canonicalTitle: "The Lantern Mystery",
      author: "Rowan Finch",
      authorKey: "rowan-finch",
      seriesName: null,
      seriesKey: null,
      seriesOrder: null,
      seriesTotalVolumes: null,
      coverUrl: null,
      coverSource: "fallback",
      wordCount: null,
      wordBandIndex: null,
      isConfirmedWordless: false,
      wordSource: null,
      wordVerified: false,
    },
    {
      id: wordlessBookId,
      familyId,
      canonicalTitle: "Quiet Snowfall",
      author: "Mina Frost",
      authorKey: "mina-frost",
      seriesName: null,
      seriesKey: null,
      seriesOrder: null,
      seriesTotalVolumes: null,
      coverUrl: null,
      coverSource: "fallback",
      wordCount: 0,
      wordBandIndex: 0,
      isConfirmedWordless: true,
      wordSource: "fixture",
      wordVerified: true,
    },
    {
      id: longNovelId,
      familyId,
      canonicalTitle: "The Starbound Atlas",
      author: "Eleanor Vale",
      authorKey: "eleanor-vale",
      seriesName: null,
      seriesKey: null,
      seriesOrder: null,
      seriesTotalVolumes: null,
      coverUrl: null,
      coverSource: "fallback",
      wordCount: 40009,
      wordBandIndex: 10,
      isConfirmedWordless: false,
      wordSource: "fixture",
      wordVerified: true,
    },
  ]);

  await db.insert(editions).values([
    {
      id: crypto.randomUUID(),
      workId: willowWoodId,
      format: "paper",
      isbn: "9780000000687",
      provider: "fixture",
      providerId: "fixture-willow-wood-paper",
      pageCount: 40,
      publisher: "Meadow Press",
      coverUrl: "/api/assets/library-book-willow-wood",
    },
    {
      id: crypto.randomUUID(),
      workId: willowWoodId,
      format: "kindle",
      isbn: "9780000000688",
      provider: "fixture",
      providerId: "fixture-willow-wood-kindle",
      pageCount: null,
      publisher: "Meadow Press Digital",
      coverUrl: "/api/assets/library-book-willow-wood",
    },
    {
      id: crypto.randomUUID(),
      workId: willowLakeId,
      format: "paper",
      isbn: "9780000000310",
      provider: "fixture",
      providerId: "fixture-willow-lake-paper",
      pageCount: 32,
      publisher: "Meadow Press",
      coverUrl: "/api/assets/library-book-willow-lake",
    },
    {
      id: crypto.randomUUID(),
      workId: littleWillowId,
      format: "paper",
      isbn: "9780000000075",
      provider: "fixture",
      providerId: "fixture-little-willow-paper",
      pageCount: 24,
      publisher: "Meadow Press",
      coverUrl: "/api/assets/library-book-little-willow",
    },
    {
      id: crypto.randomUUID(),
      workId: unknownLengthId,
      format: "paper",
      isbn: "9780000000999",
      provider: "fixture",
      providerId: "fixture-lantern-mystery-paper",
      pageCount: 64,
      publisher: "Lantern Books",
      coverUrl: null,
    },
  ]);

  return {
    willowWoodId,
    willowLakeId,
    littleWillowId,
    unknownLengthId,
    wordlessBookId,
    longNovelId,
  };
}

/**
 * Seeds a reader with all 15 rooms unlocked and populated with authentic Look A layouts
 * and full catalogue ownership (strictly isolated for visual capture & full-house verification).
 */
export async function seedCompleteHouseReader(
  db: AppDatabase,
  familyId: string,
  options: {
    username: string;
    password: string;
    displayName: string;
    playerId: string;
    roomLayoutsByRoom?: Partial<Record<RoomId, Record<string, string>>>;
    extraOwnedItemIds?: readonly string[];
    workIdsForShelf?: readonly string[];
  }
): Promise<SeededAccountInfo> {
  assertNonProductionFixtureGuard("seedCompleteHouseReader");
  const now = new Date("2026-06-15T10:00:00Z");
  const readerId = crypto.randomUUID();
  const passwordHash = await hashSecret(options.password);

  await db.insert(accounts).values({
    id: readerId,
    familyId,
    role: "reader",
    username: options.username,
    displayName: options.displayName,
    passwordHash,
    playerId: options.playerId,
    defaultDifficulty: "atLevel",
    active: true,
    createdAt: now,
    updatedAt: now,
  });

  const thresholds = DEFAULT_EDITABLE_BALANCE_SETTINGS.roomUnlocks.thresholds;
  const allItems = new Set<string>([
    ...LIVING_ROOM_STARTER_OWNED_ITEMS,
    ...ALL_CATALOGUE_ITEMS.map((item) => item.id),
    ...(options.extraOwnedItemIds ?? []),
  ]);

  for (let i = 0; i < ROOM_IDS.length; i++) {
    const roomId = ROOM_IDS[i]!;
    await db
      .insert(roomUnlocks)
      .values({
        id: crypto.randomUUID(),
        readerId,
        milestoneOrdinal: i + 1,
        thresholdPointsSnapshot: thresholds[i] ?? 0,
        earnedAt: now,
        roomId,
        claimedAt: now,
      })
      .onConflictDoNothing();

    const layout =
      options.roomLayoutsByRoom?.[roomId] ??
      resolveRoomLayoutForFixture(roomId, "lookA");
    for (const assetId of Object.values(layout)) {
      allItems.add(assetId);
    }

    await db
      .insert(roomLayouts)
      .values({
        id: crypto.randomUUID(),
        readerId,
        roomId,
        equippedJson: layout,
        revision: 1,
        updatedAt: now,
      })
      .onConflictDoNothing();
  }

  for (const itemId of allItems) {
    await db
      .insert(ownedItems)
      .values({
        id: crypto.randomUUID(),
        readerId,
        itemId,
        source: "starter",
        acquiredAt: now,
      })
      .onConflictDoNothing();
  }

  await db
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

  const shelfWorkIds = options.workIdsForShelf ?? [];
  let awardedTotal = 0;
  for (let i = 0; i < shelfWorkIds.length; i++) {
    const workId = shelfWorkIds[i]!;
    const attemptId = crypto.randomUUID();
    const pts = i === 0 ? 1500 : 40;
    awardedTotal += pts;
    await db.insert(readerWorks).values({
      id: crypto.randomUUID(),
      readerId,
      workId,
      status: "finished",
      difficulty: "atLevel",
      isFavourite: i === 0,
      activeAttemptId: null,
      updatedAt: now,
    });
    await db.insert(readingAttempts).values({
      id: attemptId,
      readerId,
      workId,
      format: "paper",
      status: "completed",
      currentPage: 40,
      totalPages: 40,
      percentRead: 100,
      ordinalForWork: 1,
      completedAt: new Date(now.getTime() - (shelfWorkIds.length - i) * 86_400_000),
      pricingStatus: "settled",
      difficultySnapshot: "atLevel",
      settingsVersionSnapshot: 1,
      wordBandSnapshot: 4,
      exactWordCountSnapshot: 687,
      pointsAwarded: pts,
      operationId: `seed-complete-${i}`,
      createdAt: now,
      updatedAt: now,
    });
    await db.insert(pointLedger).values({
      id: crypto.randomUUID(),
      readerId,
      deltaLifetime: pts,
      deltaAvailable: pts,
      reason: "book_finish",
      referenceId: attemptId,
      operationId: `seed-complete-${i}`,
      payloadHash: stablePayloadHash({ attemptId, pts }),
      createdAt: now,
    });
    await db.insert(wordCountContributions).values({
      id: crypto.randomUUID(),
      readerId,
      attemptId,
      countedWords: 687,
      updatedAt: now,
    });
  }

  if (awardedTotal === 0) {
    const opId = "seed-complete-ledger";
    await db.insert(pointLedger).values({
      id: crypto.randomUUID(),
      readerId,
      deltaLifetime: 1600,
      deltaAvailable: 1600,
      reason: "book_finish",
      referenceId: "seed-complete-ref",
      operationId: opId,
      payloadHash: stablePayloadHash({ opId }),
      createdAt: now,
    });
  }

  await db
    .insert(readerTreasures)
    .values({
      id: crypto.randomUUID(),
      readerId,
      treasureId: "golden-bookmark",
      earnedAt: now,
      displayedRoomId: "living-room",
      displayedSlotId: "bookshelf",
    })
    .onConflictDoNothing();

  return {
    id: readerId,
    username: options.username,
    password: options.password,
    displayName: options.displayName,
    playerId: options.playerId,
    role: "reader",
  };
}
