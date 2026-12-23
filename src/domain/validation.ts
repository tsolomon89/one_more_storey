import { deriveDifficultyQuarters, toQuarterUnits } from './scoring';
import {
  type BalanceSettings,
  DIFFICULTY_ORDER,
  PRICE_TIERS,
  ROOM_IDS,
  SHOP_CATEGORIES,
  STARTER_ROOM_ID,
  type ShopCategory,
  type ValidationResult,
  type WordBand,
} from './types';

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Validates a full BalanceSettings configuration:
 * - Increasing contiguous word bands starting at 0, open-ended last band (maxWords: null), positive integer basePoints
 * - Positive exact quarter-unit difficulty multipliers in non-decreasing order
 * - Exact rounding & reread rules
 * - Zero starter threshold, exactly 15 strictly ordered non-negative integer unlock thresholds
 * - All 10 shop categories × 3 non-decreasing positive integer tiers (Standard, Special, Luxury)
 */
export function validateBalanceSettings(candidate: unknown): ValidationResult<BalanceSettings> {
  const errors: string[] = [];

  if (!isPlainObject(candidate)) {
    return { valid: false, errors: ['Balance settings must be an object.'] };
  }

  const version = candidate.version;
  if (typeof version !== 'number' || !Number.isInteger(version) || version < 1) {
    errors.push('version must be a positive integer.');
  }

  // Word bands
  const rawBands = candidate.wordBands;
  const validatedBands: WordBand[] = [];
  if (!Array.isArray(rawBands) || rawBands.length === 0) {
    errors.push('wordBands must be a non-empty array.');
  } else {
    for (let i = 0; i < rawBands.length; i++) {
      const band = rawBands[i];
      if (!isPlainObject(band)) {
        errors.push(`wordBands[${i}] must be an object.`);
        continue;
      }
      const { minWords, maxWords, basePoints } = band;
      if (typeof minWords !== 'number' || !Number.isInteger(minWords) || minWords < 0) {
        errors.push(`wordBands[${i}].minWords must be a non-negative integer.`);
      }
      if (typeof basePoints !== 'number' || !Number.isInteger(basePoints) || basePoints <= 0) {
        errors.push(`wordBands[${i}].basePoints must be a positive integer.`);
      }

      const isLast = i === rawBands.length - 1;
      if (isLast) {
        if (maxWords !== null) {
          errors.push(`wordBands[${i}].maxWords must be null for the final open-ended band.`);
        }
      } else {
        if (typeof maxWords !== 'number' || !Number.isInteger(maxWords)) {
          errors.push(`wordBands[${i}].maxWords must be an integer for non-final bands.`);
        } else if (typeof minWords === 'number' && maxWords < minWords) {
          errors.push(`wordBands[${i}].maxWords (${maxWords}) cannot be less than minWords (${minWords}).`);
        }
      }

      if (i === 0 && minWords !== 0) {
        errors.push('wordBands[0].minWords must start at 0.');
      }

      if (i > 0 && validatedBands.length === i) {
        const prev = validatedBands[i - 1];
        if (prev.maxWords === null) {
          errors.push(`wordBands[${i - 1}] cannot be open-ended before the final band.`);
        } else if (typeof minWords === 'number' && minWords !== prev.maxWords + 1) {
          errors.push(
            `wordBands[${i}].minWords (${minWords}) must be contiguous with previous maxWords + 1 (${prev.maxWords + 1}).`,
          );
        }
      }

      if (
        typeof minWords === 'number' &&
        (maxWords === null || typeof maxWords === 'number') &&
        typeof basePoints === 'number'
      ) {
        validatedBands.push({
          minWords,
          maxWords,
          basePoints,
        });
      }
    }
  }

  // Difficulty multipliers
  const rawDifficulty = candidate.difficulty;
  const validatedDifficulty: Record<string, number> = {};
  if (!isPlainObject(rawDifficulty)) {
    errors.push('difficulty must be an object.');
  } else {
    for (const key of DIFFICULTY_ORDER) {
      const val = rawDifficulty[key];
      if (typeof val !== 'number' || !Number.isFinite(val) || val <= 0) {
        errors.push(`difficulty.${key} must be a positive number.`);
      } else {
        try {
          toQuarterUnits(val);
          validatedDifficulty[key] = val;
        } catch {
          errors.push(
            `difficulty.${key} (${val}) must be an exact quarter-unit ratio (multiple of 0.25).`,
          );
        }
      }
    }

    if (
      validatedDifficulty.familiar !== undefined &&
      validatedDifficulty.atLevel !== undefined &&
      validatedDifficulty.challenging !== undefined &&
      validatedDifficulty.ambitious !== undefined
    ) {
      if (
        !(
          validatedDifficulty.familiar <= validatedDifficulty.atLevel &&
          validatedDifficulty.atLevel <= validatedDifficulty.challenging &&
          validatedDifficulty.challenging <= validatedDifficulty.ambitious
        )
      ) {
        errors.push(
          'difficulty multipliers must be ordered: familiar <= atLevel <= challenging <= ambitious.',
        );
      }
    }
  }

  if (candidate.firstReadRounding !== 'nearest_half_up') {
    errors.push('firstReadRounding must be "nearest_half_up".');
  }

  if (candidate.rereadRule !== 'floor(previousAward / 2)') {
    errors.push('rereadRule must be "floor(previousAward / 2)".');
  }

  // Room unlocks
  const rawUnlocks = candidate.roomUnlocks;
  const validatedThresholds: number[] = [];
  if (!isPlainObject(rawUnlocks)) {
    errors.push('roomUnlocks must be an object.');
  } else {
    if (rawUnlocks.starter !== STARTER_ROOM_ID) {
      errors.push(`roomUnlocks.starter must be "${STARTER_ROOM_ID}".`);
    }
    if (rawUnlocks.method !== 'lifetime-points') {
      errors.push('roomUnlocks.method must be "lifetime-points".');
    }
    if (rawUnlocks.choice !== 'player-selects-any-remaining-room') {
      errors.push('roomUnlocks.choice must be "player-selects-any-remaining-room".');
    }
    const thresholds = rawUnlocks.thresholds;
    if (!Array.isArray(thresholds) || thresholds.length !== ROOM_IDS.length) {
      errors.push(`roomUnlocks.thresholds must contain exactly ${ROOM_IDS.length} entries.`);
    } else {
      for (let i = 0; i < thresholds.length; i++) {
        const t = thresholds[i];
        if (typeof t !== 'number' || !Number.isInteger(t) || t < 0) {
          errors.push(`roomUnlocks.thresholds[${i}] must be a non-negative integer.`);
          continue;
        }
        if (i === 0 && t !== 0) {
          errors.push('roomUnlocks.thresholds[0] must be 0 (starter room threshold).');
        }
        if (i > 0 && validatedThresholds.length === i && t <= validatedThresholds[i - 1]) {
          errors.push(
            `roomUnlocks.thresholds[${i}] (${t}) must be strictly greater than previous threshold (${validatedThresholds[i - 1]}).`,
          );
        }
        validatedThresholds.push(t);
      }
    }
  }

  // Price tiers
  const rawPriceTiers = candidate.priceTiers;
  if (
    !Array.isArray(rawPriceTiers) ||
    rawPriceTiers.length !== 3 ||
    rawPriceTiers[0] !== PRICE_TIERS[0] ||
    rawPriceTiers[1] !== PRICE_TIERS[1] ||
    rawPriceTiers[2] !== PRICE_TIERS[2]
  ) {
    errors.push('priceTiers must be ["Standard", "Special", "Luxury"].');
  }

  // Prices across all 10 categories × 3 tiers
  const rawPrices = candidate.prices;
  const validatedPrices = {} as Record<ShopCategory, [number, number, number]>;
  if (!isPlainObject(rawPrices)) {
    errors.push('prices must be an object.');
  } else {
    const allowedSet = new Set<string>(SHOP_CATEGORIES);
    for (const key of Object.keys(rawPrices)) {
      if (!allowedSet.has(key)) {
        errors.push(`Unknown shop price category "${key}".`);
      }
    }
    for (const category of SHOP_CATEGORIES) {
      const tiers = rawPrices[category];
      if (!Array.isArray(tiers) || tiers.length !== 3) {
        errors.push(`prices["${category}"] must have exactly 3 tier prices.`);
        continue;
      }
      const [std, spc, lux] = tiers;
      const allPosInt =
        typeof std === 'number' &&
        Number.isInteger(std) &&
        std > 0 &&
        typeof spc === 'number' &&
        Number.isInteger(spc) &&
        spc > 0 &&
        typeof lux === 'number' &&
        Number.isInteger(lux) &&
        lux > 0;
      if (!allPosInt) {
        errors.push(`prices["${category}"] must contain 3 positive integer amounts.`);
        continue;
      }
      if (!(std <= spc && spc <= lux)) {
        errors.push(
          `prices["${category}"] tiers must be non-decreasing (Standard <= Special <= Luxury).`,
        );
        continue;
      }
      validatedPrices[category] = [std, spc, lux];
    }
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  const difficultyObj = {
    familiar: validatedDifficulty.familiar,
    atLevel: validatedDifficulty.atLevel,
    challenging: validatedDifficulty.challenging,
    ambitious: validatedDifficulty.ambitious,
  };

  return {
    valid: true,
    errors: [],
    value: {
      version: version as number,
      wordBands: validatedBands,
      difficulty: difficultyObj,
      difficultyQuarters: deriveDifficultyQuarters(difficultyObj),
      firstReadRounding: 'nearest_half_up',
      rereadRule: 'floor(previousAward / 2)',
      roomUnlocks: {
        starter: STARTER_ROOM_ID,
        method: 'lifetime-points',
        choice: 'player-selects-any-remaining-room',
        thresholds: validatedThresholds,
      },
      priceTiers: ['Standard', 'Special', 'Luxury'],
      prices: validatedPrices,
    },
  };
}

/**
 * Strips hyphens and spaces from an ISBN string and uppercases any trailing X.
 */
export function normalizeIsbn(raw: string): string {
  return raw.replace(/[\s-]+/g, '').toUpperCase();
}

/**
 * Validates ISBN-10 or ISBN-13 checksums.
 */
export function isValidIsbn(raw: string): boolean {
  const cleaned = normalizeIsbn(raw);
  if (/^\d{9}[\dX]$/.test(cleaned)) {
    let sum = 0;
    for (let i = 0; i < 10; i++) {
      const char = cleaned[i];
      const digit = char === 'X' ? 10 : Number(char);
      sum += digit * (10 - i);
    }
    return sum % 11 === 0;
  }
  if (/^\d{13}$/.test(cleaned)) {
    let sum = 0;
    for (let i = 0; i < 13; i++) {
      const digit = Number(cleaned[i]);
      sum += digit * (i % 2 === 0 ? 1 : 3);
    }
    return sum % 10 === 0;
  }
  return false;
}

/**
 * Normalises a free-text author name into a stable fallback authorKey when no
 * external provider author key exists.
 */
export function normalizeAuthorKey(authorName: string | null | undefined): string | null {
  if (!authorName) return null;
  const cleaned = authorName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (!cleaned || cleaned === 'unknown' || cleaned === 'unknown-author' || cleaned === 'anonymous') {
    return null;
  }
  return cleaned;
}

/**
 * Normalises a series name into a stable key.
 */
export function normalizeSeriesKey(seriesName: string | null | undefined): string | null {
  if (!seriesName) return null;
  const cleaned = seriesName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || null;
}

export function validateUsername(raw: string): ValidationResult<string> {
  const normalized = raw.trim().toLowerCase();
  const errors: string[] = [];
  if (normalized.length < 3 || normalized.length > 32) {
    errors.push('Username must be between 3 and 32 characters.');
  }
  if (!/^[a-z0-9][a-z0-9._-]*$/.test(normalized)) {
    errors.push(
      'Username must start with a letter or number and use only letters, numbers, dots, hyphens or underscores.',
    );
  }
  if (errors.length > 0) {
    return { valid: false, errors };
  }
  return { valid: true, value: normalized, errors: [] };
}

export function validatePassword(
  password: string,
  options?: { minLength?: number; username?: string },
): ValidationResult<string> {
  const minLength = options?.minLength ?? 8;
  const errors: string[] = [];
  if (typeof password !== 'string' || password.trim().length === 0) {
    errors.push('Password cannot be blank.');
  } else {
    if (password.length < minLength) {
      errors.push(`Password must be at least ${minLength} characters long.`);
    }
    if (password.length > 128) {
      errors.push('Password must be 128 characters or fewer.');
    }
    if (
      options?.username &&
      password.trim().toLowerCase() === options.username.trim().toLowerCase()
    ) {
      errors.push('Password cannot be the same as the username.');
    }
  }
  if (errors.length > 0) {
    return { valid: false, errors };
  }
  return { valid: true, value: password, errors: [] };
}

const PLAYER_ID_LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; // Excludes easily confused I and O? Keep clean readable set.
const RESERVED_FICTIONAL_PLAYER_IDS = new Set(['OWL-27']);

/**
 * Generates a readable random shareable player ID (e.g. "FOX-42"), explicitly never
 * returning the fictional sample "OWL-27" from the artwork.
 */
export function generateShareablePlayerId(rng: () => number = Math.random): string {
  for (let attempt = 0; attempt < 20; attempt++) {
    let letters = '';
    for (let i = 0; i < 3; i++) {
      letters += PLAYER_ID_LETTERS[Math.floor(rng() * PLAYER_ID_LETTERS.length)];
    }
    const digits = String(10 + Math.floor(rng() * 90));
    const candidate = `${letters}-${digits}`;
    if (!RESERVED_FICTIONAL_PLAYER_IDS.has(candidate)) {
      return candidate;
    }
  }
  return 'WRL-48';
}
