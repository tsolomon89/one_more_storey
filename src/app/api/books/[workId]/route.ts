import { z } from 'zod';
import { getDb } from '@/db';
import { requireMutationGuards, requireReader } from '@/server/auth';
import {
  getReaderBookDetail,
  saveBookToWantToRead,
  toggleBookFavourite,
} from '@/server/services/books';
import { handleApiError, jsonOk, parseJsonBody } from '@/server/services/errors';

export const dynamic = 'force-dynamic';

const patchBookSchema = z.object({
  action: z.enum(['want_to_read']).optional(),
  isFavourite: z.boolean().optional(),
});

export async function GET(
  request: Request,
  context: { params: Promise<{ workId: string }> },
) {
  try {
    const db = getDb();
    const reader = await requireReader(request, db);
    const { workId } = await context.params;
    const detail = await getReaderBookDetail(db, reader.id, workId);
    return jsonOk(detail);
  } catch (err) {
    return handleApiError(err);
  }
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ workId: string }> },
) {
  try {
    requireMutationGuards(request);
    const db = getDb();
    const reader = await requireReader(request, db);
    const { workId } = await context.params;
    const body = patchBookSchema.parse(await parseJsonBody(request));

    if (body.action === 'want_to_read') {
      const detail = await saveBookToWantToRead(db, reader.id, workId);
      return jsonOk(detail);
    }

    if (body.isFavourite !== undefined) {
      await toggleBookFavourite(db, reader.id, workId, body.isFavourite);
    }

    const detail = await getReaderBookDetail(db, reader.id, workId);
    return jsonOk(detail);
  } catch (err) {
    return handleApiError(err);
  }
}
