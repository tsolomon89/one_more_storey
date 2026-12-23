import { and, eq, gt } from "drizzle-orm";
import { cookies } from "next/headers";
import type { NextResponse } from "next/server";
import type { DifficultyKey } from "@/config/balance";
import { getDb, type AppDatabase } from "@/db";
import {
  accounts,
  sessions,
  visitGrants,
  visitPolicies,
  type AccountRole,
} from "@/db/schema";
import { generateOpaqueToken, hashSessionToken } from "./password";

export const SESSION_COOKIE_NAME = "oms_session";
export const GUEST_GRANT_COOKIE_NAME = "oms_visit_grant";

export const SESSION_TTL_MS = 14 * 24 * 60 * 60 * 1000; // 14 days
export const GUEST_GRANT_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours

export interface AuthenticatedAccount {
  id: string;
  familyId: string;
  role: AccountRole;
  username: string;
  displayName: string;
  playerId: string;
  defaultDifficulty: DifficultyKey;
  active: boolean;
}

export interface ValidatedGuestGrant {
  tokenHash: string;
  visitorId: string;
  ownerId: string;
  ownerDisplayName: string;
  ownerPlayerId: string;
  accessVersion: number;
  shareFinishedBooks: boolean;
  expiresAt: Date;
}

export function isCookieSecure(): boolean {
  if (process.env.OMS_COOKIE_SECURE === "true") return true;
  if (process.env.OMS_COOKIE_SECURE === "false") return false;
  return process.env.NODE_ENV === "production";
}

export function setSessionCookie(
  response: NextResponse,
  token: string,
  expiresAt: Date
): void {
  response.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isCookieSecure(),
    path: "/",
    expires: expiresAt,
  });
}

export function clearSessionCookie(response: NextResponse): void {
  response.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: isCookieSecure(),
    path: "/",
    maxAge: 0,
  });
}

export function setGuestGrantCookie(
  response: NextResponse,
  token: string,
  expiresAt: Date
): void {
  response.cookies.set(GUEST_GRANT_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isCookieSecure(),
    path: "/",
    expires: expiresAt,
  });
}

export function clearGuestGrantCookie(response: NextResponse): void {
  response.cookies.set(GUEST_GRANT_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: isCookieSecure(),
    path: "/",
    maxAge: 0,
  });
}

export function parseCookieHeader(
  cookieHeader: string | null | undefined
): Map<string, string> {
  const map = new Map<string, string>();
  if (!cookieHeader) return map;
  for (const part of cookieHeader.split(";")) {
    const eq = part.indexOf("=");
    if (eq <= 0) continue;
    const key = part.slice(0, eq).trim();
    const rawVal = part.slice(eq + 1).trim();
    if (!key) continue;
    try {
      map.set(key, decodeURIComponent(rawVal));
    } catch {
      map.set(key, rawVal);
    }
  }
  return map;
}

export async function getSessionTokenFromRequest(
  request?: Request
): Promise<string | null> {
  if (request) {
    const fromHeader = parseCookieHeader(request.headers.get("cookie")).get(
      SESSION_COOKIE_NAME
    );
    if (fromHeader) return fromHeader;
    // Also inspect cookies() only if no request header was present
    return null;
  }
  const store = await cookies();
  return store.get(SESSION_COOKIE_NAME)?.value ?? null;
}

export async function getGuestGrantTokenFromRequest(
  request?: Request
): Promise<string | null> {
  if (request) {
    const fromHeader = parseCookieHeader(request.headers.get("cookie")).get(
      GUEST_GRANT_COOKIE_NAME
    );
    return fromHeader ?? null;
  }
  const store = await cookies();
  return store.get(GUEST_GRANT_COOKIE_NAME)?.value ?? null;
}

export async function createSession(
  accountId: string,
  db: AppDatabase = getDb(),
  ttlMs: number = SESSION_TTL_MS
): Promise<{ token: string; tokenHash: string; expiresAt: Date }> {
  const token = generateOpaqueToken(32);
  const tokenHash = hashSessionToken(token);
  const expiresAt = new Date(Date.now() + ttlMs);
  await db.insert(sessions).values({
    tokenHash,
    accountId,
    expiresAt,
  });
  return { token, tokenHash, expiresAt };
}

export async function validateSessionToken(
  token: string | null | undefined,
  db: AppDatabase = getDb()
): Promise<AuthenticatedAccount | null> {
  if (!token) return null;
  const tokenHash = hashSessionToken(token);
  const now = new Date();

  const rows = await db
    .select({
      id: accounts.id,
      familyId: accounts.familyId,
      role: accounts.role,
      username: accounts.username,
      displayName: accounts.displayName,
      playerId: accounts.playerId,
      defaultDifficulty: accounts.defaultDifficulty,
      active: accounts.active,
      expiresAt: sessions.expiresAt,
    })
    .from(sessions)
    .innerJoin(accounts, eq(sessions.accountId, accounts.id))
    .where(and(eq(sessions.tokenHash, tokenHash), gt(sessions.expiresAt, now)))
    .limit(1);

  const row = rows[0];
  if (!row || !row.active) {
    return null;
  }

  return {
    id: row.id,
    familyId: row.familyId,
    role: row.role,
    username: row.username,
    displayName: row.displayName,
    playerId: row.playerId,
    defaultDifficulty: row.defaultDifficulty,
    active: row.active,
  };
}

export async function revokeSessionByToken(
  token: string | null | undefined,
  db: AppDatabase = getDb()
): Promise<void> {
  if (!token) return;
  const tokenHash = hashSessionToken(token);
  await db.delete(sessions).where(eq(sessions.tokenHash, tokenHash));
}

export async function revokeAllAccountSessions(
  accountId: string,
  db: AppDatabase = getDb()
): Promise<void> {
  await db.delete(sessions).where(eq(sessions.accountId, accountId));
}

export async function createGuestGrant(
  visitorId: string,
  ownerId: string,
  accessVersion: number,
  db: AppDatabase = getDb(),
  ttlMs: number = GUEST_GRANT_TTL_MS
): Promise<{ token: string; tokenHash: string; expiresAt: Date }> {
  const token = generateOpaqueToken(32);
  const tokenHash = hashSessionToken(token);
  const expiresAt = new Date(Date.now() + ttlMs);
  await db.insert(visitGrants).values({
    tokenHash,
    visitorId,
    ownerId,
    accessVersion,
    expiresAt,
  });
  return { token, tokenHash, expiresAt };
}

export async function validateGuestGrantToken(
  token: string | null | undefined,
  visitorId: string,
  db: AppDatabase = getDb()
): Promise<ValidatedGuestGrant | null> {
  if (!token || !visitorId) return null;
  const tokenHash = hashSessionToken(token);
  const now = new Date();

  const rows = await db
    .select({
      tokenHash: visitGrants.tokenHash,
      visitorId: visitGrants.visitorId,
      ownerId: visitGrants.ownerId,
      grantAccessVersion: visitGrants.accessVersion,
      expiresAt: visitGrants.expiresAt,
      policyEnabled: visitPolicies.enabled,
      policyAccessVersion: visitPolicies.accessVersion,
      shareFinishedBooks: visitPolicies.shareFinishedBooks,
      ownerDisplayName: accounts.displayName,
      ownerPlayerId: accounts.playerId,
      ownerActive: accounts.active,
    })
    .from(visitGrants)
    .innerJoin(visitPolicies, eq(visitGrants.ownerId, visitPolicies.ownerId))
    .innerJoin(accounts, eq(visitGrants.ownerId, accounts.id))
    .where(
      and(
        eq(visitGrants.tokenHash, tokenHash),
        eq(visitGrants.visitorId, visitorId),
        gt(visitGrants.expiresAt, now)
      )
    )
    .limit(1);

  const row = rows[0];
  if (
    !row ||
    !row.ownerActive ||
    !row.policyEnabled ||
    row.policyAccessVersion !== row.grantAccessVersion
  ) {
    return null;
  }

  return {
    tokenHash: row.tokenHash,
    visitorId: row.visitorId,
    ownerId: row.ownerId,
    ownerDisplayName: row.ownerDisplayName,
    ownerPlayerId: row.ownerPlayerId,
    accessVersion: row.policyAccessVersion,
    shareFinishedBooks: row.shareFinishedBooks,
    expiresAt: row.expiresAt,
  };
}

export async function revokeGuestGrantByToken(
  token: string | null | undefined,
  db: AppDatabase = getDb()
): Promise<void> {
  if (!token) return;
  const tokenHash = hashSessionToken(token);
  await db.delete(visitGrants).where(eq(visitGrants.tokenHash, tokenHash));
}

export async function revokeAllOwnerGuestGrants(
  ownerId: string,
  db: AppDatabase = getDb()
): Promise<void> {
  await db.delete(visitGrants).where(eq(visitGrants.ownerId, ownerId));
}

export async function getCurrentAccount(
  request?: Request,
  db: AppDatabase = getDb()
): Promise<AuthenticatedAccount | null> {
  const token = await getSessionTokenFromRequest(request);
  return validateSessionToken(token, db);
}
