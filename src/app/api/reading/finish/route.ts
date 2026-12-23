import { z } from 'zod';
import { getDb } from '@/db';
import { requireMutationGuards, requireReader } from '@/server/auth';
import {
  extractOperationId,
  handleApiError,
  jsonOk,
  parseJsonBody,
} from '@/server/services/errors';
import { confirmFinishReading } from '@/server/services/reading';

export const dynamic = 'force-dynamic';

const finishSchema = z.object({
  workId: z.string().min(1).max(128),
  attemptId: z.string().max(128).nullable().optional(),
  operationId: z.string().max(128).optional(),
  expectedQuote: z
    .object({
      status: z.enum(['known', 'pending']),
      points: z.number().int().nonnegative().nullable(),
      bandIndex: z.number().int().nonnegative().nullable().optional(),
      settingsVersion: z.number().int().positive().optional(),
    })
    .optional(),
});

export async function POST(request: Request) {
  try {
    requireMutationGuards(request);
    const db = getDb();
    const reader = await requireReader(request, db);
    const rawBody = await parseJsonBody(request);
    const body = finishSchema.parse(rawBody);
    const operationId = extractOperationId(request, rawBody);

    const result = await confirmFinishReading(db, reader.id, {
      workId: body.workId,
      attemptId: body.attemptId,
      operationId,
      expectedQuote: body.expectedQuote,
    });
    return jsonOk(result);
  } catch (err) {
    return handleApiError(err);
  }
}
