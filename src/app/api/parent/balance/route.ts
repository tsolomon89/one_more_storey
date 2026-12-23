import { z } from 'zod';
import { getDb } from '@/db';
import { requireMutationGuards, requireParent } from '@/server/auth';
import { handleApiError, jsonOk, parseJsonBody } from '@/server/services/errors';
import {
  previewFamilyBalanceSettingsUpdate,
  updateFamilyBalanceSettings,
} from '@/server/services/parent';
import { getFamilySettings } from '@/server/services/settings';

export const dynamic = 'force-dynamic';

const balancePostSchema = z.object({
  settings: z.unknown(),
  preview: z.boolean().optional(),
  expectedRevision: z.number().int().positive().optional(),
});

export async function GET(request: Request) {
  try {
    const db = getDb();
    const parent = await requireParent(request, db);
    const cfg = await getFamilySettings(db, parent.familyId);
    return jsonOk({
      revision: cfg.revision,
      settings: cfg.settings,
      updatedAt: cfg.updatedAt.toISOString(),
    });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(request: Request) {
  try {
    requireMutationGuards(request);
    const db = getDb();
    const parent = await requireParent(request, db);
    const body = balancePostSchema.parse(await parseJsonBody(request));

    if (body.preview) {
      const preview = await previewFamilyBalanceSettingsUpdate(db, parent, body.settings);
      return jsonOk(preview);
    }

    const updated = await updateFamilyBalanceSettings(
      db,
      parent,
      body.settings,
      body.expectedRevision,
    );
    return jsonOk(updated);
  } catch (err) {
    return handleApiError(err);
  }
}
