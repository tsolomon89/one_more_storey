import { getDb } from '@/db';
import { requireAuth } from '@/server/auth';
import { handleApiError, jsonOk } from '@/server/services/errors';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const account = await requireAuth(request, getDb());
    return jsonOk({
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
  } catch (err) {
    return handleApiError(err);
  }
}
