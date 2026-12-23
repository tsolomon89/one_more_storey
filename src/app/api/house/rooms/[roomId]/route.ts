import { getDb } from '@/db';
import { requireReader } from '@/server/auth';
import { handleApiError, jsonOk } from '@/server/services/errors';
import { getRecentFinishedShelfSpines } from '@/server/services/reader-state';
import { getRoomDecoratingContext } from '@/server/services/shop';

export const dynamic = 'force-dynamic';

export async function GET(
  request: Request,
  context: { params: Promise<{ roomId: string }> },
) {
  try {
    const db = getDb();
    const reader = await requireReader(request, db);
    const { roomId } = await context.params;
    const roomContext = await getRoomDecoratingContext(db, reader.id, roomId);
    const shelf =
      roomId === 'living-room' ? await getRecentFinishedShelfSpines(db, reader.id, 8) : null;

    return jsonOk({
      ...roomContext,
      ...(shelf ? { shelf } : {}),
    });
  } catch (err) {
    return handleApiError(err);
  }
}
