import { getDb } from '@/db';
import {
  AuthError,
  clearGuestGrantCookie,
  requireGuestGrant,
} from '@/server/auth';
import { handleApiError, jsonOk } from '@/server/services/errors';
import { getGuestRoomProjection } from '@/server/services/visits';

export const dynamic = 'force-dynamic';

export async function GET(
  request: Request,
  context: { params: Promise<{ roomId: string }> },
) {
  try {
    const db = getDb();
    const { grant } = await requireGuestGrant(request, db);
    const { roomId } = await context.params;
    const guest = await getGuestRoomProjection(db, grant, roomId);
    return jsonOk({ guest, expiresAt: grant.expiresAt.toISOString() });
  } catch (err) {
    const response = handleApiError(err);
    if (err instanceof AuthError && (err.code === 'GUEST_GRANT_REVOKED' || err.code === 'GUEST_GRANT_MISSING')) {
      clearGuestGrantCookie(response);
    }
    return response;
  }
}
