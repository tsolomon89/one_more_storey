import { eq } from "drizzle-orm";
import { getDb, type AppDatabase } from "@/db";
import { authRateLimits } from "@/db/schema";

export interface RateLimitOptions {
  maxAttempts: number;
  windowMs: number;
}

export interface RateLimitResult {
  allowed: boolean;
  count: number;
  remaining: number;
  retryAfterSeconds: number;
}

export const LOGIN_ACCOUNT_RATE_LIMIT: RateLimitOptions = {
  maxAttempts: 10,
  windowMs: 15 * 60 * 1000,
};

export const LOGIN_IP_RATE_LIMIT: RateLimitOptions = {
  maxAttempts: 25,
  windowMs: 15 * 60 * 1000,
};

export const VISIT_TARGET_RATE_LIMIT: RateLimitOptions = {
  maxAttempts: 8,
  windowMs: 15 * 60 * 1000,
};

export const VISIT_VISITOR_RATE_LIMIT: RateLimitOptions = {
  maxAttempts: 16,
  windowMs: 15 * 60 * 1000,
};

export const VISIT_IP_RATE_LIMIT: RateLimitOptions = {
  maxAttempts: 24,
  windowMs: 15 * 60 * 1000,
};

export function extractClientIp(request: Request): string {
  const xff = request.headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first.slice(0, 64);
  }
  const xri = request.headers.get("x-real-ip")?.trim();
  if (xri) return xri.slice(0, 64);
  return "local";
}

export async function checkRateLimit(
  key: string,
  options: RateLimitOptions,
  db: AppDatabase = getDb()
): Promise<RateLimitResult> {
  const now = Date.now();
  const rows = await db
    .select()
    .from(authRateLimits)
    .where(eq(authRateLimits.key, key))
    .limit(1);

  const row = rows[0];
  if (!row || row.resetAt.getTime() <= now) {
    return {
      allowed: true,
      count: 0,
      remaining: options.maxAttempts,
      retryAfterSeconds: 0,
    };
  }

  const remaining = Math.max(0, options.maxAttempts - row.count);
  const allowed = row.count < options.maxAttempts;
  const retryAfterSeconds = allowed
    ? 0
    : Math.max(1, Math.ceil((row.resetAt.getTime() - now) / 1000));

  return {
    allowed,
    count: row.count,
    remaining,
    retryAfterSeconds,
  };
}

export async function recordRateLimitFailure(
  key: string,
  options: RateLimitOptions,
  db: AppDatabase = getDb()
): Promise<RateLimitResult> {
  const now = Date.now();
  const existingRows = await db
    .select()
    .from(authRateLimits)
    .where(eq(authRateLimits.key, key))
    .limit(1);

  const existing = existingRows[0];
  let newCount: number;
  let newResetAt: Date;

  if (!existing || existing.resetAt.getTime() <= now) {
    newCount = 1;
    newResetAt = new Date(now + options.windowMs);
    await db
      .insert(authRateLimits)
      .values({ key, count: newCount, resetAt: newResetAt })
      .onConflictDoUpdate({
        target: authRateLimits.key,
        set: { count: newCount, resetAt: newResetAt },
      });
  } else {
    newCount = existing.count + 1;
    newResetAt = existing.resetAt;
    await db
      .update(authRateLimits)
      .set({ count: newCount })
      .where(eq(authRateLimits.key, key));
  }

  const remaining = Math.max(0, options.maxAttempts - newCount);
  const allowed = newCount < options.maxAttempts;
  const retryAfterSeconds = allowed
    ? 0
    : Math.max(1, Math.ceil((newResetAt.getTime() - now) / 1000));

  return {
    allowed,
    count: newCount,
    remaining,
    retryAfterSeconds,
  };
}

export async function clearRateLimit(
  key: string,
  db: AppDatabase = getDb()
): Promise<void> {
  await db.delete(authRateLimits).where(eq(authRateLimits.key, key));
}

export async function checkMultiRateLimit(
  checks: ReadonlyArray<{ key: string; options: RateLimitOptions }>,
  db: AppDatabase = getDb()
): Promise<RateLimitResult> {
  let worst: RateLimitResult = {
    allowed: true,
    count: 0,
    remaining: Number.MAX_SAFE_INTEGER,
    retryAfterSeconds: 0,
  };
  for (const check of checks) {
    const res = await checkRateLimit(check.key, check.options, db);
    if (!res.allowed) {
      if (!worst.allowed) {
        if (res.retryAfterSeconds > worst.retryAfterSeconds) {
          worst = res;
        }
      } else {
        worst = res;
      }
    } else if (worst.allowed && res.remaining < worst.remaining) {
      worst = res;
    }
  }
  return worst;
}

export async function recordMultiRateLimitFailure(
  checks: ReadonlyArray<{ key: string; options: RateLimitOptions }>,
  db: AppDatabase = getDb()
): Promise<void> {
  for (const check of checks) {
    await recordRateLimitFailure(check.key, check.options, db);
  }
}

export async function clearMultiRateLimit(
  keys: readonly string[],
  db: AppDatabase = getDb()
): Promise<void> {
  for (const key of keys) {
    await clearRateLimit(key, db);
  }
}
