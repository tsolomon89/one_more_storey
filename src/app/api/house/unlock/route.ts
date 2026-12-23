import { z } from 'zod';
import { getDb } from '@/db';
import { requireMutationGuards, requireReader } from '@/server/auth';
import {
  extractOperationId,
  handleApiError,
  jsonOk,
  parseJsonBody,
} from '@/server/services/errors';
import { unlockRoom } from '@/server/services/house';

export const dynamic = 'force-dynamic';

const unlockSchema = z.object({
  roomId: z.string().min(1).max(64),
  operationId: z.string().max(128).optional(),
});

export async function POST(request: Request) {
  try {
    requireMutationGuards(request);
    const db = getDb();
    const reader = await requireReader(request, db);
    const rawBody = await parseJsonBody(request);
    const body = unlockSchema.parse(rawBody);
    const operationId = extractOperationId(request, rawBody);

    const result = await unlockRoom(db, reader.id, {
      roomId: body.roomId,
      operationId,
    });
    return jsonOk(result);
  } catch (err) {
    return handleApiError(err);
  }
}
