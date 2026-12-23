import { getDb } from '@/db';
import { requireAuth } from '@/server/auth';
import { discoverBooks } from '@/server/catalogue/discovery';
import { handleApiError, jsonOk } from '@/server/services/errors';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    await requireAuth(request, getDb());
    const url = new URL(request.url);
    const q = (url.searchParams.get('q') ?? '').trim();
    const rawLimit = Number(url.searchParams.get('limit') ?? '12');
    const limit = Number.isFinite(rawLimit) ? Math.min(Math.max(Math.trunc(rawLimit), 1), 25) : 12;

    const result = await discoverBooks(q, { limit });
    return jsonOk(result);
  } catch (err) {
    return handleApiError(err);
  }
}
