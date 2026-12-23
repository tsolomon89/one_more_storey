import { getDb } from '@/db';
import {
  AuthError,
  clearGuestGrantCookie,
  requireGuestGrant,
} from '@/server/auth';
import { handleApiError, jsonOk } from '@/server/services/errors';
import { getGuestHouseProjection } from '@/server/services/visits';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const db = getDb();
    const { grant } = await requireGuestGrant(request, db);
    const guest = await getGuestHouseProjection(db, grant);
    return jsonOk({ guest, expiresAt: grant.expiresAt.toISOString() });
  } catch (err) {
    const response = handleApiError(err);
    if (err instanceof AuthError && (err.code === 'GUEST_GRANT_REVOKED' || err.code === 'GUEST_GRANT_MISSING')) {
      clearGuestGrantCookie(response);
    }
    return response;
  }
}
