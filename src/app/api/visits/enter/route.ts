import { z } from 'zod';
import { getDb } from '@/db';
import {
  requireAuth,
  requireMutationGuards,
  setGuestGrantCookie,
} from '@/server/auth';
import { handleApiError, jsonOk, parseJsonBody } from '@/server/services/errors';
import { enterGuestVisit } from '@/server/services/visits';

export const dynamic = 'force-dynamic';

const enterSchema = z.object({
  playerId: z.string().min(1).max(32),
  secret: z.string().min(1).max(128),
});

export async function POST(request: Request) {
  try {
    requireMutationGuards(request);
    const db = getDb();
    const visitor = await requireAuth(request, db);
    const body = enterSchema.parse(await parseJsonBody(request));

    const result = await enterGuestVisit(db, visitor, request, body);
    const response = jsonOk({
      guest: result.projection,
      expiresAt: result.expiresAt.toISOString(),
    });
    setGuestGrantCookie(response, result.token, result.expiresAt);
    return response;
  } catch (err) {
    return handleApiError(err);
  }
}
