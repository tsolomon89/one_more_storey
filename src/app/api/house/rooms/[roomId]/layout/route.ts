import { z } from 'zod';
import { getDb } from '@/db';
import { requireMutationGuards, requireReader } from '@/server/auth';
import {
  extractOperationId,
  handleApiError,
  jsonOk,
  parseJsonBody,
} from '@/server/services/errors';
import { mutateRoomLayout } from '@/server/services/shop';

export const dynamic = 'force-dynamic';

const mutateLayoutSchema = z.object({
  slotId: z.string().min(1).max(64),
  itemId: z.string().min(1).max(128),
  expectedRevision: z.number().int().positive(),
  intent: z.enum(['equip', 'buy-and-equip']),
  expectedPrice: z.number().int().nonnegative().optional(),
  operationId: z.string().max(128).optional(),
});

export async function POST(
  request: Request,
  context: { params: Promise<{ roomId: string }> },
) {
  try {
    requireMutationGuards(request);
    const db = getDb();
    const reader = await requireReader(request, db);
    const { roomId } = await context.params;
    const rawBody = await parseJsonBody(request);
    const body = mutateLayoutSchema.parse(rawBody);
    const operationId = extractOperationId(request, rawBody);

    const result = await mutateRoomLayout(db, reader.id, {
      roomId,
      slotId: body.slotId,
      itemId: body.itemId,
      expectedRevision: body.expectedRevision,
      intent: body.intent,
      expectedPrice: body.expectedPrice,
      operationId,
    });
    return jsonOk(result);
  } catch (err) {
    return handleApiError(err);
  }
}
