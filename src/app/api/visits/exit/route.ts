import { getDb } from '@/db';
import {
  clearGuestGrantCookie,
  getGuestGrantTokenFromRequest,
  requireAuth,
  requireMutationGuards,
  revokeGuestGrantByToken,
} from '@/server/auth';
import { handleApiError, jsonOk } from '@/server/services/errors';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    requireMutationGuards(request);
    const db = getDb();
    await requireAuth(request, db);
    const grantToken = await getGuestGrantTokenFromRequest(request);
    await revokeGuestGrantByToken(grantToken, db);

    const response = jsonOk({ ok: true });
    clearGuestGrantCookie(response);
    return response;
  } catch (err) {
    return handleApiError(err);
  }
}
