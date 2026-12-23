import {
  type AwardQuote,
  type BalanceSettings,
  DEFAULT_BALANCE_SETTINGS,
  type Difficulty,
  type DifficultyMultipliers,
  type DifficultyQuarterMultipliers,
  QUARTER_DENOMINATOR,
  type ReadingFormat,
  type WordBand,
} from './types';

/**
 * Converts a quarter-unit decimal multiplier (e.g., 0.75, 1, 1.5, 2) into its exact
 * integer numerator over denominator 4. Throws if the value is not a positive quarter-unit.
 */
export function toQuarterUnits(multiplier: number): number {
  if (!Number.isFinite(multiplier) || multiplier <= 0) {
    throw new RangeError(`Multiplier must be a finite positive number, got ${multiplier}`);
  }
  const quarters = Math.round(multiplier * QUARTER_DENOMINATOR);
  if (quarters <= 0 || Math.abs(quarters / QUARTER_DENOMINATOR - multiplier) > 1e-9) {
    throw new RangeError(
      `Multiplier must be an exact quarter-unit ratio (multiple of 0.25), got ${multiplier}`,
    );
  }
  return quarters;
}

export function deriveDifficultyQuarters(
  difficulty: DifficultyMultipliers,
): DifficultyQuarterMultipliers {
  return {
    familiar: toQuarterUnits(difficulty.familiar),
    atLevel: toQuarterUnits(difficulty.atLevel),
    challenging: toQuarterUnits(difficulty.challenging),
    ambitious: toQuarterUnits(difficulty.ambitious),
  };
}

export function getDifficultyQuarterUnits(
  difficulty: Difficulty,
  settings: Pick<BalanceSettings, 'difficulty' | 'difficultyQuarters'> = DEFAULT_BALANCE_SETTINGS,
): number {
  if (settings.difficultyQuarters) {
    const q = settings.difficultyQuarters[difficulty];
    if (!Number.isInteger(q) || q <= 0) {
      throw new RangeError(`Invalid quarter-unit numerator for ${difficulty}: ${q}`);
    }
    return q;
  }
  return toQuarterUnits(settings.difficulty[difficulty]);
}

/**
 * Exact integer multiplication by a quarter-unit ratio with nearest_half_up rounding.
 * Formula: Math.floor((basePoints * quarterNumerator + 2) / 4).
 * Example: 10 * (3 / 4) = 7.5 -> Math.floor((30 + 2) / 4) = 8.
 */
export function applyQuarterMultiplierHalfUp(basePoints: number, quarterNumerator: number): number {
  if (!Number.isInteger(basePoints) || basePoints < 0) {
    throw new RangeError(`basePoints must be a non-negative integer, got ${basePoints}`);
  }
  if (!Number.isInteger(quarterNumerator) || quarterNumerator <= 0) {
    throw new RangeError(
      `quarterNumerator must be a positive integer, got ${quarterNumerator}`,
    );
  }
  return Math.floor(
    (basePoints * quarterNumerator + QUARTER_DENOMINATOR / 2) / QUARTER_DENOMINATOR,
  );
}

/**
 * Finds the matching inclusive word band index for a known non-negative integer word count.
 * Returns null if wordCount is null/undefined (unknown length -> pending), unless
 * isConfirmedWordless is explicitly true (0 words -> band 0).
 */
export function findWordBandIndex(
  wordCount: number | null | undefined,
  wordBands: readonly WordBand[] = DEFAULT_BALANCE_SETTINGS.wordBands,
  options?: { isConfirmedWordless?: boolean },
): number | null {
  let effectiveWords: number;
  if (wordCount === null || wordCount === undefined) {
    if (options?.isConfirmedWordless) {
      effectiveWords = 0;
    } else {
      return null;
    }
  } else {
    if (!Number.isInteger(wordCount) || wordCount < 0) {
      throw new RangeError(`wordCount must be a non-negative integer, got ${wordCount}`);
    }
    effectiveWords = wordCount;
  }

  for (let i = 0; i < wordBands.length; i++) {
    const band = wordBands[i];
    const aboveMin = effectiveWords >= band.minWords;
    const belowMax = band.maxWords === null || effectiveWords <= band.maxWords;
    if (aboveMin && belowMax) {
      return i;
    }
  }

  return null;
}

export interface WorkLengthMetadata {
  wordCount: number | null;
  wordBandIndex: number | null;
  isConfirmedWordless: boolean;
}

/**
 * Resolves the authoritative band index for a work, distinguishing confirmed wordless (0 words -> band 0)
 * from unknown length (null -> pending).
 */
export function resolveWorkBandIndex(
  work: WorkLengthMetadata,
  wordBands: readonly WordBand[] = DEFAULT_BALANCE_SETTINGS.wordBands,
): number | null {
  if (work.wordCount !== null && work.wordCount !== undefined) {
    return findWordBandIndex(work.wordCount, wordBands);
  }
  if (work.isConfirmedWordless) {
    return findWordBandIndex(0, wordBands, { isConfirmedWordless: true });
  }
  if (work.wordBandIndex !== null && work.wordBandIndex !== undefined) {
    if (
      !Number.isInteger(work.wordBandIndex) ||
      work.wordBandIndex < 0 ||
      work.wordBandIndex >= wordBands.length
    ) {
      throw new RangeError(`wordBandIndex out of range: ${work.wordBandIndex}`);
    }
    return work.wordBandIndex;
  }
  return null;
}

/**
 * Calculates the first-completion award for a given band index and reader difficulty.
 */
export function calculateFirstReadAward(
  bandIndex: number,
  difficulty: Difficulty,
  settings: BalanceSettings = DEFAULT_BALANCE_SETTINGS,
): number {
  if (!Number.isInteger(bandIndex) || bandIndex < 0 || bandIndex >= settings.wordBands.length) {
    throw new RangeError(`bandIndex out of range: ${bandIndex}`);
  }
  const band = settings.wordBands[bandIndex];
  const quarterNumerator = getDifficultyQuarterUnits(difficulty, settings);
  return applyQuarterMultiplierHalfUp(band.basePoints, quarterNumerator);
}

/**
 * Convenience helper to compute the first-completion award directly from a known exact word count.
 */
export function calculateFirstReadAwardByWords(
  wordCount: number,
  difficulty: Difficulty,
  settings: BalanceSettings = DEFAULT_BALANCE_SETTINGS,
): number {
  const bandIndex = findWordBandIndex(wordCount, settings.wordBands);
  if (bandIndex === null) {
    throw new RangeError(`No word band matches wordCount=${wordCount}`);
  }
  return calculateFirstReadAward(bandIndex, difficulty, settings);
}

/**
 * Reread award rule: Math.floor(previousAward / 2) down to 0, forever.
 */
export function calculateRereadAward(previousAward: number): number {
  if (!Number.isInteger(previousAward) || previousAward < 0) {
    throw new RangeError(`previousAward must be a non-negative integer, got ${previousAward}`);
  }
  return Math.floor(previousAward / 2);
}

/**
 * Generates the sequence of awards starting from firstAward for `count` completions.
 */
export function getRereadSequence(firstAward: number, count: number): number[] {
  if (!Number.isInteger(count) || count < 0) {
    throw new RangeError(`count must be a non-negative integer, got ${count}`);
  }
  if (count === 0) return [];
  const awards: number[] = [firstAward];
  let current = firstAward;
  for (let i = 1; i < count; i++) {
    current = calculateRereadAward(current);
    awards.push(current);
  }
  return awards;
}

export interface QuoteCompletionParams {
  bandIndex: number | null;
  difficulty: Difficulty;
  priorSettledAwards: readonly number[];
  priorPendingCount?: number;
  settings?: BalanceSettings;
}

/**
 * Computes the displayed/expected quote for finishing a reading attempt.
 * - If bandIndex is null (unknown length), returns a pending quote.
 * - If this is a first settled read (no prior settled awards), uses band basePoints * difficulty (nearest_half_up).
 * - If a prior settled award exists, rereads are ALWAYS tied to floor(lastSettledAward / 2),
 *   regardless of edition, format, or later difficulty changes.
 */
export function quoteCompletionAward(params: QuoteCompletionParams): AwardQuote {
  const settings = params.settings ?? DEFAULT_BALANCE_SETTINGS;
  const priorPendingCount = params.priorPendingCount ?? 0;
  const priorSettledCount = params.priorSettledAwards.length;
  const readingOrdinal = priorSettledCount + priorPendingCount + 1;
  const isReread = readingOrdinal > 1;
  const previousSettledAward =
    priorSettledCount > 0 ? params.priorSettledAwards[priorSettledCount - 1] : null;

  if (params.bandIndex === null || priorPendingCount > 0) {
    return {
      status: 'pending',
      points: null,
      basePoints: null,
      bandIndex: null,
      difficulty: params.difficulty,
      readingOrdinal,
      isReread,
      previousSettledAward,
      settingsVersion: settings.version,
    };
  }

  const band = settings.wordBands[params.bandIndex];
  if (!band) {
    throw new RangeError(`bandIndex out of range: ${params.bandIndex}`);
  }

  const points =
    previousSettledAward !== null
      ? calculateRereadAward(previousSettledAward)
      : calculateFirstReadAward(params.bandIndex, params.difficulty, settings);

  return {
    status: 'known',
    points,
    basePoints: band.basePoints,
    bandIndex: params.bandIndex,
    difficulty: params.difficulty,
    readingOrdinal,
    isReread,
    previousSettledAward,
    settingsVersion: settings.version,
  };
}

export interface PendingAttemptForSettlement {
  attemptId: string;
  difficulty: Difficulty;
  settings?: BalanceSettings;
}

export interface SettledAttemptAward {
  attemptId: string;
  pointsAwarded: number;
  bandIndex: number;
}

/**
 * Settles a reader's pending completed attempts for a single work in chronological order
 * once a parent sets the word band. Preserves each pending attempt's saved difficulty
 * and settings snapshot for the first settled award, then applies floor(previous / 2)
 * for each subsequent completion in order.
 */
export function settlePendingAttempts(params: {
  bandIndex: number;
  priorSettledAwards: readonly number[];
  pendingAttempts: readonly PendingAttemptForSettlement[];
  fallbackSettings?: BalanceSettings;
}): SettledAttemptAward[] {
  const fallbackSettings = params.fallbackSettings ?? DEFAULT_BALANCE_SETTINGS;
  const results: SettledAttemptAward[] = [];
  let lastSettledAward: number | null =
    params.priorSettledAwards.length > 0
      ? params.priorSettledAwards[params.priorSettledAwards.length - 1]
      : null;

  for (const attempt of params.pendingAttempts) {
    const effectiveSettings = attempt.settings ?? fallbackSettings;
    const pointsAwarded =
      lastSettledAward !== null
        ? calculateRereadAward(lastSettledAward)
        : calculateFirstReadAward(params.bandIndex, attempt.difficulty, effectiveSettings);

    results.push({
      attemptId: attempt.attemptId,
      pointsAwarded,
      bandIndex: params.bandIndex,
    });
    lastSettledAward = pointsAwarded;
  }

  return results;
}

/**
 * Formats a human-readable UK English word band label (e.g., "501–1,000 words" or "75,001+ words").
 */
export function formatWordBandLabel(band: WordBand): string {
  const fmt = (n: number) => n.toLocaleString('en-GB');
  if (band.maxWords === null) {
    return `${fmt(band.minWords)}+ words`;
  }
  return `${fmt(band.minWords)}–${fmt(band.maxWords)} words`;
}

/**
 * Calculates displayed reading progress percentage for Paper or Kindle formats.
 * Note: progress NEVER awards points — even 100% requires explicit finish confirmation.
 */
export function calculateReadingProgressPercent(
  format: ReadingFormat,
  progress: {
    currentPage?: number | null;
    totalPages?: number | null;
    percentRead?: number | null;
  },
): number | null {
  if (format === 'paper') {
    const { currentPage, totalPages } = progress;
    if (
      currentPage === null ||
      currentPage === undefined ||
      totalPages === null ||
      totalPages === undefined
    ) {
      return null;
    }
    if (!Number.isInteger(currentPage) || !Number.isInteger(totalPages) || totalPages <= 0) {
      throw new RangeError('Paper progress requires integer currentPage and positive totalPages');
    }
    if (currentPage < 0 || currentPage > totalPages) {
      throw new RangeError(
        `currentPage (${currentPage}) must be between 0 and totalPages (${totalPages})`,
      );
    }
    return Math.round((currentPage / totalPages) * 100);
  }

  const { percentRead } = progress;
  if (percentRead === null || percentRead === undefined) {
    return null;
  }
  if (!Number.isFinite(percentRead) || percentRead < 0 || percentRead > 100) {
    throw new RangeError(`percentRead (${percentRead}) must be between 0 and 100`);
  }
  return Math.round(percentRead);
}
