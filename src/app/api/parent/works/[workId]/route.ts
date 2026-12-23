import { z } from 'zod';
import { getDb } from '@/db';
import { requireMutationGuards, requireParent } from '@/server/auth';
import { handleApiError, jsonOk, parseJsonBody } from '@/server/services/errors';
import { updateWorkMetadataAndSeries } from '@/server/services/parent';

export const dynamic = 'force-dynamic';

const updateWorkSchema = z.object({
  canonicalTitle: z.string().min(1).max(300).optional(),
  author: z.string().min(1).max(200).optional(),
  authorKey: z.string().max(128).nullable().optional(),
  seriesName: z.string().max(200).nullable().optional(),
  seriesKey: z.string().max(128).nullable().optional(),
  seriesOrder: z.number().int().positive().nullable().optional(),
  seriesTotalVolumes: z.number().int().positive().nullable().optional(),
  coverUrl: z.string().max(2048).nullable().optional(),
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
    const body = updateWorkSchema.parse(await parseJsonBody(request));
    const result = await updateWorkMetadataAndSeries(db, parent, {
      workId,
      ...body,
    });
    return jsonOk(result);
  } catch (err) {
    return handleApiError(err);
  }
}
