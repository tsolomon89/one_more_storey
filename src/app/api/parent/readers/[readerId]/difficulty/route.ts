import { z } from 'zod';
import { getDb } from '@/db';
import { requireMutationGuards, requireParent } from '@/server/auth';
import { handleApiError, jsonOk, parseJsonBody } from '@/server/services/errors';
import { updateReaderDifficultyByParent } from '@/server/services/parent';

export const dynamic = 'force-dynamic';

const difficultySchema = z.object({
  defaultDifficulty: z.enum(['familiar', 'atLevel', 'challenging', 'ambitious']).optional(),
  workId: z.string().min(1).max(128).optional(),
  workDifficulty: z.enum(['familiar', 'atLevel', 'challenging', 'ambitious']).optional(),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ readerId: string }> },
) {
  try {
    requireMutationGuards(request);
    const db = getDb();
    const parent = await requireParent(request, db);
    const { readerId } = await context.params;
    const body = difficultySchema.parse(await parseJsonBody(request));
    const result = await updateReaderDifficultyByParent(db, parent, {
      readerId,
      ...body,
    });
    return jsonOk(result);
  } catch (err) {
    return handleApiError(err);
  }
}
