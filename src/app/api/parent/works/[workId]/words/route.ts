import { z } from 'zod';
import { getDb } from '@/db';
import { requireMutationGuards, requireParent } from '@/server/auth';
import { handleApiError, jsonOk, parseJsonBody } from '@/server/services/errors';
import { resolveWorkWordMetadata } from '@/server/services/parent';

export const dynamic = 'force-dynamic';

const resolveWordsSchema = z.object({
  wordBandIndex: z.number().int().nonnegative().nullable().optional(),
  wordCount: z.number().int().nonnegative().nullable().optional(),
  isConfirmedWordless: z.boolean().optional(),
  wordSource: z.string().max(200).nullable().optional(),
  wordVerified: z.boolean().optional(),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ workId: string }> },
) {
  try {
    requireMutationGuards(request);
    const db = getDb();
    const parent = await requireParent(request, db);
    const { workId } = await context.params;
    const body = resolveWordsSchema.parse(await parseJsonBody(request));
    const result = await resolveWorkWordMetadata(db, parent, {
      workId,
      ...body,
    });
    return jsonOk(result);
  } catch (err) {
    return handleApiError(err);
  }
}
