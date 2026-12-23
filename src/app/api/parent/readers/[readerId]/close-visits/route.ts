import { getDb } from '@/db';
import { requireMutationGuards, requireParent } from '@/server/auth';
import { handleApiError, jsonOk } from '@/server/services/errors';
import { closeReaderVisitsByParent } from '@/server/services/parent';

export const dynamic = 'force-dynamic';

export async function POST(
  request: Request,
  context: { params: Promise<{ readerId: string }> },
) {
  try {
    requireMutationGuards(request);
    const db = getDb();
    const parent = await requireParent(request, db);
    const { readerId } = await context.params;
    const result = await closeReaderVisitsByParent(db, parent, readerId);
    return jsonOk(result);
  } catch (err) {
    return handleApiError(err);
  }
}
