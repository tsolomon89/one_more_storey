import { NextResponse } from 'next/server';
import { getDb } from '@/db';
import { requireParent } from '@/server/auth';
import { PRIVATE_NO_STORE_HEADERS, handleApiError } from '@/server/services/errors';
import { exportFamilyReadingData } from '@/server/services/parent';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const db = getDb();
    const parent = await requireParent(request, db);
    const data = await exportFamilyReadingData(db, parent);

    return new NextResponse(JSON.stringify(data, null, 2), {
      status: 200,
      headers: {
        ...PRIVATE_NO_STORE_HEADERS,
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Disposition': 'attachment; filename="one-more-storey-family-export.json"',
      },
    });
  } catch (err) {
    return handleApiError(err);
  }
}
