import { z } from 'zod';
import { getDb } from '@/db';
import { requireMutationGuards, requireReader } from '@/server/auth';
import { handleApiError, jsonOk, parseJsonBody } from '@/server/services/errors';
import { cancelReadingAttempt } from '@/server/services/reading';

export const dynamic = 'force-dynamic';

const cancelSchema = z.object({
  workId: z.string().min(1).max(128),
});

export async function POST(request: Request) {
  try {
    requireMutationGuards(request);
    const db = getDb();
    const reader = await requireReader(request, db);
    const body = cancelSchema.parse(await parseJsonBody(request));
    const result = await cancelReadingAttempt(db, reader.id, body.workId);
    return jsonOk(result);
  } catch (err) {
    return handleApiError(err);
  }
}
