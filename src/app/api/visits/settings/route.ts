import { z } from 'zod';
import { getDb } from '@/db';
import { requireMutationGuards, requireReader } from '@/server/auth';
import { handleApiError, jsonOk, parseJsonBody } from '@/server/services/errors';
import {
  getOwnerVisitSettings,
  updateOwnerVisitSettings,
} from '@/server/services/visits';

export const dynamic = 'force-dynamic';

const updateVisitSchema = z.object({
  enabled: z.boolean().optional(),
  newSecret: z.string().max(128).nullable().optional(),
  shareFinishedBooks: z.boolean().optional(),
  closeVisits: z.boolean().optional(),
});

export async function GET(request: Request) {
  try {
    const db = getDb();
    const reader = await requireReader(request, db);
    const settings = await getOwnerVisitSettings(db, reader);
    return jsonOk(settings);
  } catch (err) {
    return handleApiError(err);
  }
}

export async function PATCH(request: Request) {
  try {
    requireMutationGuards(request);
    const db = getDb();
    const reader = await requireReader(request, db);
    const body = updateVisitSchema.parse(await parseJsonBody(request));
    const updated = await updateOwnerVisitSettings(db, reader, body);
    return jsonOk(updated);
  } catch (err) {
    return handleApiError(err);
  }
}
