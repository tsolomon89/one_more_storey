import { getDb } from '@/db';
import { requireReader } from '@/server/auth';
import { handleApiError, jsonOk } from '@/server/services/errors';
import { getReaderTreasuresView } from '@/server/services/treasures';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const db = getDb();
    const reader = await requireReader(request, db);
    const result = await getReaderTreasuresView(db, reader.id);
    return jsonOk(result);
  } catch (err) {
    return handleApiError(err);
  }
}
