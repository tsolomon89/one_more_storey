import { and, desc, eq } from 'drizzle-orm';
import type { AppDatabase, DbOrTx } from '@/db';
import {
  accounts,
  readerTreasures,
  readingAttempts,
  roomLayouts,
  roomUnlocks,
  visitPolicies,
  works,
} from '@/db/schema';
import {
  GENERIC_VISIT_DENIED_MESSAGE,
  isValidRoomId,
  projectGuestHouse,
  suggestVisitSecretPhrases,
  validateVisitSecret,
  type GuestHouseProjection,
  type RoomId,
  type TreasureId,
} from '@/domain';
import {
  VISIT_IP_RATE_LIMIT,
  VISIT_TARGET_RATE_LIMIT,
  VISIT_VISITOR_RATE_LIMIT,
  checkMultiRateLimit,
  clearMultiRateLimit,
  createGuestGrant,
  extractClientIp,
  hashSecret,
  recordMultiRateLimitFailure,
  revokeAllOwnerGuestGrants,
  verifyPassword,
  verifySecret,
  type AuthenticatedAccount,
  type ValidatedGuestGrant,
} from '@/server/auth';
import { deriveBookColourSeed } from '@/server/catalogue/covers';
import { getStarterLayoutForRoom } from './catalogue-adapter';
import { ServiceError } from './errors';
import { withReaderLock } from './lock';

export interface OwnerVisitSettingsView {
  playerId: string;
  enabled: boolean;
  hasSecret: boolean;
  accessVersion: number;
  shareFinishedBooks: boolean;
  suggestedPhrases: string[];
}

export async function getOwnerVisitSettings(
  db: DbOrTx,
  owner: AuthenticatedAccount,
): Promise<OwnerVisitSettingsView> {
  const rows = await db
    .select()
    .from(visitPolicies)
    .where(eq(visitPolicies.ownerId, owner.id))
    .limit(1);

  const policy = rows[0];
  return {
    playerId: owner.playerId,
    enabled: policy?.enabled ?? false,
    hasSecret: Boolean(policy?.secretHash),
    accessVersion: policy?.accessVersion ?? 1,
    shareFinishedBooks: policy?.shareFinishedBooks ?? false,
    suggestedPhrases: suggestVisitSecretPhrases(3),
  };
}

export interface UpdateOwnerVisitSettingsInput {
  enabled?: boolean;
  newSecret?: string | null;
  shareFinishedBooks?: boolean;
  closeVisits?: boolean;
}

/**
 * Updates an owner's house visit policy:
 * - Validates any new secret against weak/blank/password-reuse rules (including checking stored passwordHash!).
 * - Changing secret or closing visits increments accessVersion and revokes all existing visitor grants immediately.
 * - Toggling shareFinishedBooks updates immediately without leaking private reading data.
 */
export async function updateOwnerVisitSettings(
  db: AppDatabase,
  owner: AuthenticatedAccount,
  input: UpdateOwnerVisitSettingsInput,
): Promise<OwnerVisitSettingsView> {
  return withReaderLock(db, owner.id, async (tx) => {
    const [accountRow] = await tx
      .select({
        id: accounts.id,
        username: accounts.username,
        displayName: accounts.displayName,
        playerId: accounts.playerId,
        passwordHash: accounts.passwordHash,
      })
      .from(accounts)
      .where(eq(accounts.id, owner.id))
      .limit(1);

    if (!accountRow) {
      throw new ServiceError(404, 'ACCOUNT_NOT_FOUND', 'Account not found.');
    }

    const [existing] = await tx
      .select()
      .from(visitPolicies)
      .where(eq(visitPolicies.ownerId, owner.id))
      .limit(1);

    const now = new Date();
    let enabled = existing?.enabled ?? false;
    let secretHash = existing?.secretHash ?? null;
    let accessVersion = existing?.accessVersion ?? 1;
    let shareFinishedBooks = existing?.shareFinishedBooks ?? false;
    let shouldRevokeGrants = false;

    if (input.shareFinishedBooks !== undefined) {
      shareFinishedBooks = Boolean(input.shareFinishedBooks);
    }

    if (input.newSecret !== undefined && input.newSecret !== null && input.newSecret !== '') {
      const candidateTrimmed = input.newSecret.trim().replace(/\s+/g, ' ');
      // Reject reuse of login password FIRST by verifying against stored scrypt hash
      const matchesRawLoginPassword = await verifyPassword(
        input.newSecret,
        accountRow.passwordHash,
      );
      const matchesTrimmedLoginPassword =
        candidateTrimmed.length > 0 && candidateTrimmed !== input.newSecret
          ? await verifyPassword(candidateTrimmed, accountRow.passwordHash)
          : false;
      if (matchesRawLoginPassword || matchesTrimmedLoginPassword) {
        throw new ServiceError(
          400,
          'SECRET_REUSES_LOGIN_PASSWORD',
          'Your visit secret must be different from your sign-in password.',
        );
      }

      const validated = validateVisitSecret(input.newSecret, {
        username: accountRow.username,
        playerId: accountRow.playerId,
        displayName: accountRow.displayName,
      });
      if (!validated.valid) {
        throw new ServiceError(400, 'INVALID_VISIT_SECRET', validated.errors[0]!);
      }

      secretHash = await hashSecret(validated.value);
      accessVersion += 1;
      shouldRevokeGrants = true;
    }

    if (input.closeVisits === true || input.enabled === false) {
      enabled = false;
      accessVersion += 1;
      shouldRevokeGrants = true;
    } else if (input.enabled === true) {
      if (!secretHash) {
        throw new ServiceError(
          400,
          'VISIT_SECRET_REQUIRED',
          'Choose a visit secret phrase before opening your house to visitors.',
        );
      }
      enabled = true;
    }

    if (!existing) {
      await tx.insert(visitPolicies).values({
        ownerId: owner.id,
        enabled,
        secretHash,
        accessVersion,
        shareFinishedBooks,
        updatedAt: now,
      });
    } else {
      await tx
        .update(visitPolicies)
        .set({
          enabled,
          secretHash,
          accessVersion,
          shareFinishedBooks,
          updatedAt: now,
        })
        .where(eq(visitPolicies.ownerId, owner.id));
    }

    if (shouldRevokeGrants) {
      await revokeAllOwnerGuestGrants(owner.id, tx as unknown as AppDatabase);
    }

    return {
      playerId: accountRow.playerId,
      enabled,
      hasSecret: Boolean(secretHash),
      accessVersion,
      shareFinishedBooks,
      suggestedPhrases: suggestVisitSecretPhrases(3),
    };
  });
}

/**
 * Verifies a signed-in visitor's (playerId, visit secret) pair against the owner's visit_policies.
 * - Rate limited per visitor, target playerId, and client IP.
 * - Returns the EXACT same 401 message for unknown ID, closed door, or wrong secret.
 * - Issues a short-lived server-side visit_grant scoped to visitor, owner, and current accessVersion.
 */
export async function enterGuestVisit(
  db: AppDatabase,
  visitor: AuthenticatedAccount,
  request: Request,
  input: { playerId: string; secret: string },
): Promise<{ token: string; expiresAt: Date; projection: GuestHouseProjection }> {
  const normalizedPlayerId = (input.playerId ?? '').trim().toUpperCase();
  const normalizedSecret = (input.secret ?? '').trim().replace(/\s+/g, ' ');
  const clientIp = extractClientIp(request);

  const rateLimitChecks = [
    { key: `visit:visitor:${visitor.id}`, options: VISIT_VISITOR_RATE_LIMIT },
    {
      key: `visit:target:${normalizedPlayerId || 'empty'}`,
      options: VISIT_TARGET_RATE_LIMIT,
    },
    { key: `visit:ip:${clientIp}`, options: VISIT_IP_RATE_LIMIT },
  ];

  const rl = await checkMultiRateLimit(rateLimitChecks, db);
  if (!rl.allowed) {
    throw new ServiceError(
      429,
      'RATE_LIMITED',
      'Too many visit attempts. Please wait a little while and try again.',
      { retryAfterSeconds: rl.retryAfterSeconds },
    );
  }

  const failVisit = async (): Promise<never> => {
    await recordMultiRateLimitFailure(rateLimitChecks, db);
    throw new ServiceError(401, 'VISIT_DENIED', GENERIC_VISIT_DENIED_MESSAGE);
  };

  if (!normalizedPlayerId || !normalizedSecret) {
    return failVisit();
  }

  const rows = await db
    .select({
      ownerId: accounts.id,
      ownerRole: accounts.role,
      ownerActive: accounts.active,
      ownerPlayerId: accounts.playerId,
      ownerDisplayName: accounts.displayName,
      enabled: visitPolicies.enabled,
      secretHash: visitPolicies.secretHash,
      accessVersion: visitPolicies.accessVersion,
      shareFinishedBooks: visitPolicies.shareFinishedBooks,
    })
    .from(accounts)
    .innerJoin(visitPolicies, eq(accounts.id, visitPolicies.ownerId))
    .where(eq(accounts.playerId, normalizedPlayerId))
    .limit(1);

  const target = rows[0];
  if (
    !target ||
    !target.ownerActive ||
    target.ownerRole !== 'reader' ||
    !target.enabled ||
    !target.secretHash
  ) {
    return failVisit();
  }

  const secretOk = await verifySecret(normalizedSecret, target.secretHash);
  if (!secretOk) {
    return failVisit();
  }

  await clearMultiRateLimit(
    rateLimitChecks.map((c) => c.key),
    db,
  );

  const grant = await createGuestGrant(
    visitor.id,
    target.ownerId,
    target.accessVersion,
    db,
  );

  const projection = await getGuestHouseProjection(db, {
    tokenHash: grant.tokenHash,
    visitorId: visitor.id,
    ownerId: target.ownerId,
    ownerDisplayName: target.ownerDisplayName,
    ownerPlayerId: target.ownerPlayerId,
    accessVersion: target.accessVersion,
    shareFinishedBooks: target.shareFinishedBooks,
    expiresAt: grant.expiresAt,
  });

  return {
    token: grant.token,
    expiresAt: grant.expiresAt,
    projection,
  };
}

/**
 * Builds the strictly allowlisted, read-only guest house DTO for an active ValidatedGuestGrant.
 * NEVER exposes raw owner DB rows, balances, dates, scores, usernames, or private books.
 */
export async function getGuestHouseProjection(
  db: DbOrTx,
  grant: ValidatedGuestGrant,
): Promise<GuestHouseProjection> {
  const unlockRows = await db
    .select()
    .from(roomUnlocks)
    .where(eq(roomUnlocks.readerId, grant.ownerId));
  const layoutRows = await db
    .select()
    .from(roomLayouts)
    .where(eq(roomLayouts.readerId, grant.ownerId));
  const treasureRows = await db
    .select()
    .from(readerTreasures)
    .where(eq(readerTreasures.readerId, grant.ownerId));
  const completedRows = await db
    .select({
      workId: readingAttempts.workId,
      completedAt: readingAttempts.completedAt,
      title: works.canonicalTitle,
      author: works.author,
      coverUrl: works.coverUrl,
    })
    .from(readingAttempts)
    .innerJoin(works, eq(readingAttempts.workId, works.id))
    .where(
      and(
        eq(readingAttempts.readerId, grant.ownerId),
        eq(readingAttempts.status, 'completed'),
      ),
    )
    .orderBy(desc(readingAttempts.completedAt));

  const openRoomIds: RoomId[] = unlockRows
    .filter((u) => u.roomId !== null && isValidRoomId(u.roomId))
    .map((u) => u.roomId as RoomId);

  const roomLayoutsMap: Record<string, Record<string, string>> = {};
  for (const layout of layoutRows) {
    roomLayoutsMap[layout.roomId] = layout.equippedJson ?? {};
  }
  for (const roomId of openRoomIds) {
    if (!roomLayoutsMap[roomId]) {
      roomLayoutsMap[roomId] = getStarterLayoutForRoom(roomId);
    }
  }

  const distinctBooks: Array<{
    spineId: string;
    colourSeed: string;
    title: string;
    author: string;
    coverUrl: string | null;
  }> = [];
  const seenWorks = new Set<string>();
  let spineCounter = 0;
  for (const row of completedRows) {
    if (seenWorks.has(row.workId)) continue;
    seenWorks.add(row.workId);
    spineCounter += 1;
    distinctBooks.push({
      spineId: `spine-${spineCounter}`,
      colourSeed: deriveBookColourSeed(row.title, row.author),
      title: row.title,
      author: row.author,
      coverUrl: row.coverUrl,
    });
  }

  return projectGuestHouse({
    ownerPlayerId: grant.ownerPlayerId,
    ownerDisplayName: grant.ownerDisplayName,
    shareFinishedBooks: grant.shareFinishedBooks,
    openRoomIds,
    roomLayouts: roomLayoutsMap,
    displayedTreasures: treasureRows.map((t) => ({
      treasureId: t.treasureId as TreasureId,
      displayedRoomId: (t.displayedRoomId as RoomId | null) ?? null,
      displayedSlotId: t.displayedSlotId ?? null,
    })),
    finishedBooks: distinctBooks,
  });
}

/**
 * Strictly allowlisted guest projection for a single open room.
 */
export async function getGuestRoomProjection(
  db: DbOrTx,
  grant: ValidatedGuestGrant,
  rawRoomId: string,
) {
  if (!isValidRoomId(rawRoomId)) {
    throw new ServiceError(404, 'ROOM_NOT_FOUND', 'Room not found.');
  }
  const projection = await getGuestHouseProjection(db, grant);
  const room = projection.rooms[rawRoomId];
  if (!room) {
    throw new ServiceError(404, 'ROOM_CLOSED', 'That room is not open yet.');
  }

  return {
    mode: 'guest' as const,
    ownerPlayerId: projection.ownerPlayerId,
    ownerDisplayName: projection.ownerDisplayName,
    shareFinishedBooks: projection.shareFinishedBooks,
    openRoomIds: projection.openRoomIds,
    room,
    finishedBookCount: projection.finishedBookCount,
    shelfSpines: rawRoomId === 'living-room' ? projection.shelfSpines : [],
  };
}
