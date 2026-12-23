import { getDb } from '@/db';
import { requireParent } from '@/server/auth';
import { handleApiError, jsonOk } from '@/server/services/errors';
import {
  getFamilyAuditLogs,
  getParentFamilyOverview,
} from '@/server/services/parent';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const db = getDb();
    const parent = await requireParent(request, db);
    const [overview, auditLogs] = await Promise.all([
      getParentFamilyOverview(db, parent),
      getFamilyAuditLogs(db, parent, 40),
    ]);
    return jsonOk({ ...overview, auditLogs });
  } catch (err) {
    return handleApiError(err);
  }
}
