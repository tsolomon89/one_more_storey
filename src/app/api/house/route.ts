import { getDb } from '@/db';
import { requireReader } from '@/server/auth';
import { handleApiError, jsonOk } from '@/server/services/errors';
import { getReaderHouseState } from '@/server/services/reader-state';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const db = getDb();
    const reader = await requireReader(request, db);
    const state = await getReaderHouseState(db, reader.id);
    return jsonOk(state);
  } catch (err) {
    return handleApiError(err);
  }
}
