import { and, eq } from 'drizzle-orm';
import { getDb } from '@/db';
import { accounts } from '@/db/schema';
import { requireParent } from '@/server/auth';
import { listReaderBooks } from '@/server/services/books';
import { ServiceError, handleApiError, jsonOk } from '@/server/services/errors';

export const dynamic = 'force-dynamic';

export async function GET(
  request: Request,
  context: { params: Promise<{ readerId: string }> },
) {
  try {
    const db = getDb();
    const parent = await requireParent(request, db);
    const { readerId } = await context.params;

    const [target] = await db
      .select({ id: accounts.id, displayName: accounts.displayName, playerId: accounts.playerId })
      .from(accounts)
      .where(
        and(
          eq(accounts.id, readerId),
          eq(accounts.familyId, parent.familyId),
          eq(accounts.role, 'reader'),
        ),
      )
      .limit(1);

    if (!target) {
      throw new ServiceError(404, 'READER_NOT_FOUND', 'Reader not found in your family.');
    }

    const books = await listReaderBooks(db, readerId, { tab: 'all' });
    return jsonOk({ reader: target, books });
  } catch (err) {
    return handleApiError(err);
  }
}
