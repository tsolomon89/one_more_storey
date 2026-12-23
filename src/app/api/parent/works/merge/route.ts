import { z } from 'zod';
import { getDb } from '@/db';
import { requireMutationGuards, requireParent } from '@/server/auth';
import { handleApiError, jsonOk, parseJsonBody } from '@/server/services/errors';
import { mergeWorks, previewMergeWorks } from '@/server/services/parent';

export const dynamic = 'force-dynamic';

const mergeSchema = z.object({
  sourceWorkId: z.string().min(1).max(128),
  targetWorkId: z.string().min(1).max(128),
  preview: z.boolean().optional(),
});

export async function POST(request: Request) {
  try {
    requireMutationGuards(request);
    const db = getDb();
    const parent = await requireParent(request, db);
    const body = mergeSchema.parse(await parseJsonBody(request));

    if (body.preview) {
      const preview = await previewMergeWorks(db, parent, {
        sourceWorkId: body.sourceWorkId,
        targetWorkId: body.targetWorkId,
      });
      return jsonOk({ preview });
    }

    const result = await mergeWorks(db, parent, {
      sourceWorkId: body.sourceWorkId,
      targetWorkId: body.targetWorkId,
    });
    return jsonOk(result);
  } catch (err) {
    return handleApiError(err);
  }
}
