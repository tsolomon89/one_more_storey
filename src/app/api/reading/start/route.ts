import { z } from 'zod';
import { getDb } from '@/db';
import { requireMutationGuards, requireReader } from '@/server/auth';
import {
  extractOperationId,
  handleApiError,
  jsonOk,
  parseJsonBody,
} from '@/server/services/errors';
import { startReadingAttempt } from '@/server/services/reading';

export const dynamic = 'force-dynamic';

const startSchema = z.object({
  workId: z.string().min(1).max(128),
  format: z.enum(['paper', 'kindle']).default('paper'),
  editionId: z.string().max(128).nullable().optional(),
  totalPages: z.number().int().positive().nullable().optional(),
  operationId: z.string().max(128).optional(),
});

export async function POST(request: Request) {
  try {
    requireMutationGuards(request);
    const db = getDb();
    const reader = await requireReader(request, db);
    const rawBody = await parseJsonBody(request);
    const body = startSchema.parse(rawBody);
    const operationId = extractOperationId(request, rawBody);

    const result = await startReadingAttempt(db, reader.id, {
      ...body,
      operationId,
    });
    return jsonOk(result);
  } catch (err) {
    return handleApiError(err);
  }
}
