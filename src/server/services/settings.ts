import { eq } from 'drizzle-orm';
import {
  DEFAULT_EDITABLE_BALANCE_SETTINGS,
  type EditableBalanceSettings,
} from '@/config/balance';
import type { DbOrTx } from '@/db';
import { familySettings } from '@/db/schema';
import {
  DEFAULT_BALANCE_SETTINGS,
  type BalanceSettings,
  validateBalanceSettings,
} from '@/domain';

export interface LoadedFamilySettings {
  familyId: string;
  revision: number;
  settings: BalanceSettings;
  updatedAt: Date;
  updatedBy: string | null;
}

export function toDomainBalanceSettings(raw: EditableBalanceSettings): BalanceSettings {
  const validated = validateBalanceSettings(raw);
  if (validated.valid) {
    return validated.value;
  }
  return { ...DEFAULT_BALANCE_SETTINGS };
}

export function toEditableBalanceSettings(settings: BalanceSettings): EditableBalanceSettings {
  return {
    version: settings.version,
    wordBands: settings.wordBands,
    difficulty: settings.difficulty,
    difficultyQuarters: settings.difficultyQuarters ?? DEFAULT_EDITABLE_BALANCE_SETTINGS.difficultyQuarters,
    firstReadRounding: settings.firstReadRounding,
    rereadRule: settings.rereadRule,
    roomUnlocks: {
      starter: 'living-room',
      method: 'lifetime-points',
      choice: 'player-selects-any-remaining-room',
      thresholds: settings.roomUnlocks.thresholds,
    },
    priceTiers: ['Standard', 'Special', 'Luxury'] as const,
    prices: settings.prices,
  };
}

/**
 * Loads the authoritative versioned balance settings for a family.
 * Initialises default v2 settings once if no row exists yet.
 */
export async function getFamilySettings(
  db: DbOrTx,
  familyId: string,
): Promise<LoadedFamilySettings> {
  const rows = await db
    .select()
    .from(familySettings)
    .where(eq(familySettings.familyId, familyId))
    .limit(1);

  const row = rows[0];
  if (row) {
    return {
      familyId: row.familyId,
      revision: row.revision,
      settings: toDomainBalanceSettings(row.settingsJson),
      updatedAt: row.updatedAt,
      updatedBy: row.updatedBy,
    };
  }

  const now = new Date();
  await db
    .insert(familySettings)
    .values({
      familyId,
      revision: 1,
      settingsJson: DEFAULT_EDITABLE_BALANCE_SETTINGS,
      updatedBy: null,
      updatedAt: now,
    })
    .onConflictDoNothing();

  return {
    familyId,
    revision: 1,
    settings: { ...DEFAULT_BALANCE_SETTINGS },
    updatedAt: now,
    updatedBy: null,
  };
}
