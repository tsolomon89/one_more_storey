import { z } from 'zod';
import { getDb } from '@/db';
import { requireMutationGuards, requireReader } from '@/server/auth';
import { handleApiError, jsonOk, parseJsonBody } from '@/server/services/errors';
import { updateReadingProgress } from '@/server/services/reading';

export const dynamic = 'force-dynamic';

const progressSchema = z.object({
  workId: z.string().min(1).max(128),
  attemptId: z.string().max(128).nullable().optional(),
  format: z.enum(['paper', 'kindle']).optional(),
  currentPage: z.number().int().nonnegative().nullable().optional(),
  totalPages: z.number().int().positive().nullable().optional(),
  percentRead: z.number().min(0).max(100).nullable().optional(),
});

export async function PATCH(request: Request) {
  try {
    requireMutationGuards(request);
    const db = getDb();
    const reader = await requireReader(request, db);
    const body = progressSchema.parse(await parseJsonBody(request));

    const result = await updateReadingProgress(db, reader.id, body);
    return jsonOk(result);
  } catch (err) {
    return handleApiError(err);
  }
}
