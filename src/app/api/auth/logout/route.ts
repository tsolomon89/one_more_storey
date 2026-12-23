import { getDb } from '@/db';
import {
  clearGuestGrantCookie,
  clearSessionCookie,
  getGuestGrantTokenFromRequest,
  getSessionTokenFromRequest,
  requireMutationGuards,
  revokeGuestGrantByToken,
  revokeSessionByToken,
} from '@/server/auth';
import { handleApiError, jsonOk } from '@/server/services/errors';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    requireMutationGuards(request);
    const db = getDb();
    const [sessionToken, guestToken] = await Promise.all([
      getSessionTokenFromRequest(request),
      getGuestGrantTokenFromRequest(request),
    ]);

    await Promise.all([
      revokeSessionByToken(sessionToken, db),
      revokeGuestGrantByToken(guestToken, db),
    ]);

    const response = jsonOk({ ok: true });
    clearSessionCookie(response);
    clearGuestGrantCookie(response);
    return response;
  } catch (err) {
    return handleApiError(err);
  }
}
