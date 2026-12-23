import { sql } from 'drizzle-orm';
import { getDb } from '@/db';
import { jsonError, jsonOk } from '@/server/services/errors';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const db = getDb();
    await db.execute(sql`SELECT 1 AS ok`);
    return jsonOk({ ok: true, status: 'healthy' });
  } catch {
    return jsonError(503, 'DB_UNAVAILABLE', 'Database health check failed.');
  }
}
