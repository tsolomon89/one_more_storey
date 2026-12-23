import { getDb } from '@/db';
import { requireParent } from '@/server/auth';
import { handleApiError, jsonOk } from '@/server/services/errors';
import { getParentCatalogueQueue } from '@/server/services/parent';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const db = getDb();
    const parent = await requireParent(request, db);
    const queue = await getParentCatalogueQueue(db, parent);
    return jsonOk(queue);
  } catch (err) {
    return handleApiError(err);
  }
}
