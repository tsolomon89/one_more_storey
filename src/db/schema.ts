import { sql } from "drizzle-orm";
import {
  boolean,
  index,
  integer,
  jsonb,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import type {
  DifficultyKey,
  EditableBalanceSettings,
  RoomId,
  TreasureId,
} from "@/config/balance";

export type AccountRole = "parent" | "reader";
export type BookFormat = "paper" | "kindle";
export type EditionProvider = "openlibrary" | "googlebooks" | "manual" | "fixture";
export type ReaderWorkStatus = "want_to_read" | "reading" | "finished";
export type AttemptStatus = "active" | "completed" | "cancelled";
export type PricingStatus = "unpriced" | "pending" | "settled";
export type PointLedgerReason = "book_finish" | "pending_settle" | "shop_purchase";
export type OwnedItemSource = "starter" | "purchase" | "treasure";

export const families = pgTable("families", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const familySettings = pgTable("family_settings", {
  familyId: text("family_id")
    .primaryKey()
    .references(() => families.id, { onDelete: "cascade" }),
  revision: integer("revision").notNull().default(1),
  settingsJson: jsonb("settings_json").$type<EditableBalanceSettings>().notNull(),
  updatedBy: text("updated_by"),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const accounts = pgTable(
  "accounts",
  {
    id: text("id").primaryKey(),
    familyId: text("family_id")
      .notNull()
      .references(() => families.id, { onDelete: "cascade" }),
    role: text("role").$type<AccountRole>().notNull(),
    username: text("username").notNull(),
    displayName: text("display_name").notNull(),
    passwordHash: text("password_hash").notNull(),
    playerId: text("player_id").notNull(),
    defaultDifficulty: text("default_difficulty")
      .$type<DifficultyKey>()
      .notNull()
      .default("atLevel"),
    active: boolean("active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("accounts_username_lower_uidx").on(sql`lower(${table.username})`),
    uniqueIndex("accounts_player_id_uidx").on(table.playerId),
    index("accounts_family_role_idx").on(table.familyId, table.role),
  ]
);

export const sessions = pgTable(
  "sessions",
  {
    tokenHash: text("token_hash").primaryKey(),
    accountId: text("account_id")
      .notNull()
      .references(() => accounts.id, { onDelete: "cascade" }),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("sessions_account_id_idx").on(table.accountId),
    index("sessions_expires_at_idx").on(table.expiresAt),
  ]
);

export const authRateLimits = pgTable("auth_rate_limits", {
  key: text("key").primaryKey(),
  count: integer("count").notNull().default(0),
  resetAt: timestamp("reset_at", { withTimezone: true }).notNull(),
});

export const works = pgTable(
  "works",
  {
    id: text("id").primaryKey(),
    familyId: text("family_id")
      .notNull()
      .references(() => families.id, { onDelete: "cascade" }),
    canonicalTitle: text("canonical_title").notNull(),
    author: text("author").notNull(),
    authorKey: text("author_key"),
    seriesName: text("series_name"),
    seriesKey: text("series_key"),
    seriesOrder: integer("series_order"),
    seriesTotalVolumes: integer("series_total_volumes"),
    coverUrl: text("cover_url"),
    coverSource: text("cover_source"),
    wordCount: integer("word_count"),
    wordBandIndex: integer("word_band_index"),
    isConfirmedWordless: boolean("is_confirmed_wordless").notNull().default(false),
    wordSource: text("word_source"),
    wordVerified: boolean("word_verified").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("works_family_idx").on(table.familyId),
    index("works_family_author_key_idx").on(table.familyId, table.authorKey),
    index("works_family_series_key_idx").on(table.familyId, table.seriesKey),
  ]
);

export const editions = pgTable(
  "editions",
  {
    id: text("id").primaryKey(),
    workId: text("work_id")
      .notNull()
      .references(() => works.id, { onDelete: "cascade" }),
    format: text("format").$type<BookFormat>().notNull().default("paper"),
    isbn: text("isbn"),
    provider: text("provider").$type<EditionProvider>().notNull(),
    providerId: text("provider_id").notNull(),
    pageCount: integer("page_count"),
    publisher: text("publisher"),
    coverUrl: text("cover_url"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("editions_work_provider_uidx").on(
      table.workId,
      table.provider,
      table.providerId
    ),
    index("editions_isbn_idx").on(table.isbn),
    index("editions_work_id_idx").on(table.workId),
  ]
);

export const readerWorks = pgTable(
  "reader_works",
  {
    id: text("id").primaryKey(),
    readerId: text("reader_id")
      .notNull()
      .references(() => accounts.id, { onDelete: "cascade" }),
    workId: text("work_id")
      .notNull()
      .references(() => works.id, { onDelete: "cascade" }),
    status: text("status")
      .$type<ReaderWorkStatus>()
      .notNull()
      .default("want_to_read"),
    difficulty: text("difficulty")
      .$type<DifficultyKey>()
      .notNull()
      .default("atLevel"),
    isFavourite: boolean("is_favourite").notNull().default(false),
    activeAttemptId: text("active_attempt_id"),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("reader_works_reader_work_uidx").on(table.readerId, table.workId),
    index("reader_works_reader_status_idx").on(table.readerId, table.status),
  ]
);

export const readingAttempts = pgTable(
  "reading_attempts",
  {
    id: text("id").primaryKey(),
    readerId: text("reader_id")
      .notNull()
      .references(() => accounts.id, { onDelete: "cascade" }),
    workId: text("work_id")
      .notNull()
      .references(() => works.id, { onDelete: "cascade" }),
    editionId: text("edition_id").references(() => editions.id, {
      onDelete: "set null",
    }),
    format: text("format").$type<BookFormat>().notNull().default("paper"),
    status: text("status").$type<AttemptStatus>().notNull().default("active"),
    currentPage: integer("current_page"),
    totalPages: integer("total_pages"),
    percentRead: integer("percent_read"),
    ordinalForWork: integer("ordinal_for_work"),
    completedAt: timestamp("completed_at", { withTimezone: true }),
    pricingStatus: text("pricing_status")
      .$type<PricingStatus>()
      .notNull()
      .default("unpriced"),
    difficultySnapshot: text("difficulty_snapshot").$type<DifficultyKey>(),
    settingsVersionSnapshot: integer("settings_version_snapshot"),
    wordBandSnapshot: integer("word_band_snapshot"),
    exactWordCountSnapshot: integer("exact_word_count_snapshot"),
    pointsAwarded: integer("points_awarded"),
    operationId: text("operation_id"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("reading_attempts_active_uidx")
      .on(table.readerId, table.workId)
      .where(sql`${table.status} = 'active'`),
    uniqueIndex("reading_attempts_completed_ordinal_uidx")
      .on(table.readerId, table.workId, table.ordinalForWork)
      .where(sql`${table.status} = 'completed'`),
    index("reading_attempts_reader_completed_idx").on(
      table.readerId,
      table.status,
      table.completedAt
    ),
    index("reading_attempts_work_pricing_idx").on(
      table.workId,
      table.pricingStatus
    ),
  ]
);

export const pointLedger = pgTable(
  "point_ledger",
  {
    id: text("id").primaryKey(),
    readerId: text("reader_id")
      .notNull()
      .references(() => accounts.id, { onDelete: "cascade" }),
    deltaLifetime: integer("delta_lifetime").notNull(),
    deltaAvailable: integer("delta_available").notNull(),
    reason: text("reason").$type<PointLedgerReason>().notNull(),
    referenceId: text("reference_id").notNull(),
    operationId: text("operation_id").notNull(),
    payloadHash: text("payload_hash").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("point_ledger_reader_operation_uidx").on(
      table.readerId,
      table.operationId
    ),
    uniqueIndex("point_ledger_attempt_award_once_uidx")
      .on(table.readerId, table.referenceId)
      .where(sql`${table.reason} IN ('book_finish', 'pending_settle')`),
    index("point_ledger_reader_created_idx").on(table.readerId, table.createdAt),
  ]
);

export const roomUnlocks = pgTable(
  "room_unlocks",
  {
    id: text("id").primaryKey(),
    readerId: text("reader_id")
      .notNull()
      .references(() => accounts.id, { onDelete: "cascade" }),
    milestoneOrdinal: integer("milestone_ordinal").notNull(),
    thresholdPointsSnapshot: integer("threshold_points_snapshot").notNull(),
    earnedAt: timestamp("earned_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    roomId: text("room_id").$type<RoomId>(),
    claimedAt: timestamp("claimed_at", { withTimezone: true }),
  },
  (table) => [
    uniqueIndex("room_unlocks_reader_milestone_uidx").on(
      table.readerId,
      table.milestoneOrdinal
    ),
    uniqueIndex("room_unlocks_reader_room_uidx")
      .on(table.readerId, table.roomId)
      .where(sql`${table.roomId} IS NOT NULL`),
    index("room_unlocks_reader_idx").on(table.readerId),
  ]
);

export const ownedItems = pgTable(
  "owned_items",
  {
    id: text("id").primaryKey(),
    readerId: text("reader_id")
      .notNull()
      .references(() => accounts.id, { onDelete: "cascade" }),
    itemId: text("item_id").notNull(),
    source: text("source").$type<OwnedItemSource>().notNull(),
    purchaseLedgerId: text("purchase_ledger_id").references(
      () => pointLedger.id,
      { onDelete: "set null" }
    ),
    acquiredAt: timestamp("acquired_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("owned_items_reader_item_uidx").on(table.readerId, table.itemId),
    index("owned_items_reader_idx").on(table.readerId),
  ]
);

export const roomLayouts = pgTable(
  "room_layouts",
  {
    id: text("id").primaryKey(),
    readerId: text("reader_id")
      .notNull()
      .references(() => accounts.id, { onDelete: "cascade" }),
    roomId: text("room_id").$type<RoomId>().notNull(),
    equippedJson: jsonb("equipped_json")
      .$type<Record<string, string>>()
      .notNull(),
    revision: integer("revision").notNull().default(1),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("room_layouts_reader_room_uidx").on(table.readerId, table.roomId),
  ]
);

export const readerTreasures = pgTable(
  "reader_treasures",
  {
    id: text("id").primaryKey(),
    readerId: text("reader_id")
      .notNull()
      .references(() => accounts.id, { onDelete: "cascade" }),
    treasureId: text("treasure_id").$type<TreasureId>().notNull(),
    earnedAt: timestamp("earned_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    displayedRoomId: text("displayed_room_id").$type<RoomId>(),
    displayedSlotId: text("displayed_slot_id"),
  },
  (table) => [
    uniqueIndex("reader_treasures_reader_treasure_uidx").on(
      table.readerId,
      table.treasureId
    ),
  ]
);

export const wordCountContributions = pgTable(
  "word_count_contributions",
  {
    id: text("id").primaryKey(),
    readerId: text("reader_id")
      .notNull()
      .references(() => accounts.id, { onDelete: "cascade" }),
    attemptId: text("attempt_id")
      .notNull()
      .references(() => readingAttempts.id, { onDelete: "cascade" }),
    countedWords: integer("counted_words").notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("word_count_contributions_attempt_uidx").on(table.attemptId),
    index("word_count_contributions_reader_idx").on(table.readerId),
  ]
);

export const visitPolicies = pgTable("visit_policies", {
  ownerId: text("owner_id")
    .primaryKey()
    .references(() => accounts.id, { onDelete: "cascade" }),
  enabled: boolean("enabled").notNull().default(false),
  secretHash: text("secret_hash"),
  accessVersion: integer("access_version").notNull().default(1),
  shareFinishedBooks: boolean("share_finished_books").notNull().default(false),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const visitGrants = pgTable(
  "visit_grants",
  {
    tokenHash: text("token_hash").primaryKey(),
    visitorId: text("visitor_id")
      .notNull()
      .references(() => accounts.id, { onDelete: "cascade" }),
    ownerId: text("owner_id")
      .notNull()
      .references(() => accounts.id, { onDelete: "cascade" }),
    accessVersion: integer("access_version").notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("visit_grants_owner_idx").on(table.ownerId),
    index("visit_grants_visitor_idx").on(table.visitorId),
    index("visit_grants_expires_idx").on(table.expiresAt),
  ]
);

export const auditLogs = pgTable(
  "audit_logs",
  {
    id: text("id").primaryKey(),
    familyId: text("family_id")
      .notNull()
      .references(() => families.id, { onDelete: "cascade" }),
    actorId: text("actor_id")
      .notNull()
      .references(() => accounts.id, { onDelete: "cascade" }),
    action: text("action").notNull(),
    targetType: text("target_type").notNull(),
    targetId: text("target_id").notNull(),
    detailsJson: jsonb("details_json")
      .$type<Record<string, unknown>>()
      .notNull()
      .default({}),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [index("audit_logs_family_created_idx").on(table.familyId, table.createdAt)]
);

export const idempotencyRecords = pgTable(
  "idempotency_records",
  {
    readerOrActorId: text("reader_or_actor_id").notNull(),
    operationId: text("operation_id").notNull(),
    action: text("action").notNull(),
    payloadHash: text("payload_hash").notNull(),
    responseJson: jsonb("response_json").$type<unknown>().notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    primaryKey({
      name: "idempotency_records_pk",
      columns: [table.readerOrActorId, table.operationId],
    }),
  ]
);

export const schema = {
  families,
  familySettings,
  accounts,
  sessions,
  authRateLimits,
  works,
  editions,
  readerWorks,
  readingAttempts,
  pointLedger,
  roomUnlocks,
  ownedItems,
  roomLayouts,
  readerTreasures,
  wordCountContributions,
  visitPolicies,
  visitGrants,
  auditLogs,
  idempotencyRecords,
};
