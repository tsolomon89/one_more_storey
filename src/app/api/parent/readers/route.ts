import { z } from 'zod';
import { getDb } from '@/db';
import { requireMutationGuards, requireParent } from '@/server/auth';
import { handleApiError, jsonOk, parseJsonBody } from '@/server/services/errors';
import {
  createReaderAccount,
  getParentFamilyOverview,
} from '@/server/services/parent';

export const dynamic = 'force-dynamic';

const createReaderSchema = z.object({
  username: z.string().min(3).max(32),
  displayName: z.string().min(1).max(60),
  password: z.string().min(6).max(128),
  defaultDifficulty: z.enum(['familiar', 'atLevel', 'challenging', 'ambitious']).optional(),
});

export async function GET(request: Request) {
  try {
    const db = getDb();
    const parent = await requireParent(request, db);
    const overview = await getParentFamilyOverview(db, parent);
    return jsonOk({ readers: overview.readers, family: overview.family });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(request: Request) {
  try {
    requireMutationGuards(request);
    const db = getDb();
    const parent = await requireParent(request, db);
    const body = createReaderSchema.parse(await parseJsonBody(request));
    const reader = await createReaderAccount(db, parent, body);
    return jsonOk({ reader }, 201);
  } catch (err) {
    return handleApiError(err);
  }
}
