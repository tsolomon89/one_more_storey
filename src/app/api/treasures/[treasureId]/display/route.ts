import { z } from 'zod';
import { getDb } from '@/db';
import { requireMutationGuards, requireReader } from '@/server/auth';
import { handleApiError, jsonOk, parseJsonBody } from '@/server/services/errors';
import { updateTreasureDisplay } from '@/server/services/treasures';

export const dynamic = 'force-dynamic';

const displaySchema = z.object({
  roomId: z.string().max(64).nullable(),
  slotId: z.string().max(64).nullable().optional(),
});

export async function POST(
  request: Request,
  context: { params: Promise<{ treasureId: string }> },
) {
  try {
    requireMutationGuards(request);
    const db = getDb();
    const reader = await requireReader(request, db);
    const { treasureId } = await context.params;
    const body = displaySchema.parse(await parseJsonBody(request));

    const result = await updateTreasureDisplay(db, reader.id, {
      treasureId,
      roomId: body.roomId,
      slotId: body.slotId,
    });
    return jsonOk(result);
  } catch (err) {
    return handleApiError(err);
  }
}
