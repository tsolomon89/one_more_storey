import { sql } from 'drizzle-orm';
import { z } from 'zod';
import { getDb } from '@/db';
import { accounts } from '@/db/schema';
import {
  LOGIN_ACCOUNT_RATE_LIMIT,
  LOGIN_IP_RATE_LIMIT,
  checkMultiRateLimit,
  clearMultiRateLimit,
  createSession,
  extractClientIp,
  recordMultiRateLimitFailure,
  requireMutationGuards,
  setSessionCookie,
  verifyPassword,
} from '@/server/auth';
import {
  ServiceError,
  handleApiError,
  jsonOk,
  parseJsonBody,
} from '@/server/services/errors';

export const dynamic = 'force-dynamic';

const loginSchema = z.object({
  username: z.string().min(1).max(64),
  password: z.string().min(1).max(128),
});

const GENERIC_LOGIN_ERROR = 'That username or password did not match. Please try again.';

export async function POST(request: Request) {
  try {
    requireMutationGuards(request);
    const body = loginSchema.parse(await parseJsonBody(request));
    const normalizedUsername = body.username.trim().toLowerCase();
    const clientIp = extractClientIp(request);
    const db = getDb();

    const rateChecks = [
      { key: `login:user:${normalizedUsername}`, options: LOGIN_ACCOUNT_RATE_LIMIT },
      { key: `login:ip:${clientIp}`, options: LOGIN_IP_RATE_LIMIT },
    ];

    const rl = await checkMultiRateLimit(rateChecks, db);
    if (!rl.allowed) {
      throw new ServiceError(
        429,
        'RATE_LIMITED',
        'Too many sign-in attempts. Please wait a little while and try again.',
        { retryAfterSeconds: rl.retryAfterSeconds },
      );
    }

    const rows = await db
      .select()
      .from(accounts)
      .where(sql`lower(${accounts.username}) = ${normalizedUsername}`)
      .limit(1);

    const account = rows[0];
    if (!account || !account.active) {
      await recordMultiRateLimitFailure(rateChecks, db);
      throw new ServiceError(401, 'INVALID_CREDENTIALS', GENERIC_LOGIN_ERROR);
    }

    const valid = await verifyPassword(body.password, account.passwordHash);
    if (!valid) {
      await recordMultiRateLimitFailure(rateChecks, db);
      throw new ServiceError(401, 'INVALID_CREDENTIALS', GENERIC_LOGIN_ERROR);
    }

    await clearMultiRateLimit(
      rateChecks.map((c) => c.key),
      db,
    );

    const session = await createSession(account.id, db);
    const response = jsonOk({
      account: {
        id: account.id,
        familyId: account.familyId,
        role: account.role,
        username: account.username,
        displayName: account.displayName,
        playerId: account.playerId,
        defaultDifficulty: account.defaultDifficulty,
      },
    });
    setSessionCookie(response, session.token, session.expiresAt);
    return response;
  } catch (err) {
    return handleApiError(err);
  }
}
