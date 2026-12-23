import { z } from 'zod';
import { getDb } from '@/db';
import { requireMutationGuards, requireParent } from '@/server/auth';
import { handleApiError, jsonOk, parseJsonBody } from '@/server/services/errors';
import { resetReaderPassword } from '@/server/services/parent';

export const dynamic = 'force-dynamic';

const resetSchema = z.object({
  newPassword: z.string().min(6).max(128),
});

export async function POST(
  request: Request,
  context: { params: Promise<{ readerId: string }> },
) {
  try {
    requireMutationGuards(request);
    const db = getDb();
    const parent = await requireParent(request, db);
    const { readerId } = await context.params;
    const body = resetSchema.parse(await parseJsonBody(request));
    const result = await resetReaderPassword(db, parent, {
      readerId,
      newPassword: body.newPassword,
    });
    return jsonOk(result);
  } catch (err) {
    return handleApiError(err);
  }
}
