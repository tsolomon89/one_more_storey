import { type RoomId, TREASURE_IDS, type TreasureId } from './types';

export type TreasureMetricType = 'works' | 'known_words' | 'author_works' | 'series';

export interface TreasureDefinition {
  id: TreasureId;
  name: string;
  assetId: string;
  requirementLabel: string;
  description: string;
  metricType: TreasureMetricType;
  target: number;
  /** Rooms where this treasure can naturally be displayed (in addition to trophy ledge). */
  compatibleRooms: readonly RoomId[];
  replacesFunctionalBookshelf: false;
}

export const TREASURE_DEFINITIONS: readonly TreasureDefinition[] = [
  {
    id: 'golden-bookmark',
    name: 'Golden Bookmark',
    assetId: 'awards-golden-bookmark',
    requirementLabel: 'First finished book',
    description: 'A gleaming ribbon bookmark for completing your very first story.',
    metricType: 'works',
    target: 1,
    compatibleRooms: ['living-room', 'enchanted-library', 'reading-room', 'bedroom'],
    replacesFunctionalBookshelf: false,
  },
  {
    id: 'reading-trophy',
    name: 'Reading Trophy',
    assetId: 'awards-trophy',
    requirementLabel: '10 distinct finished works',
    description: 'A golden laurel cup celebrating ten different stories read.',
    metricType: 'works',
    target: 10,
    compatibleRooms: ['living-room', 'enchanted-library', 'reading-room', 'playroom', 'observatory'],
    replacesFunctionalBookshelf: false,
  },
  {
    id: 'reading-chair',
    name: 'Reading Chair',
    assetId: 'awards-chair',
    requirementLabel: '10,000 known words read',
    description: 'An heirloom emerald armchair earned through ten thousand confirmed words.',
    metricType: 'known_words',
    target: 10_000,
    compatibleRooms: ['living-room', 'reading-room', 'conservatory'],
    replacesFunctionalBookshelf: false,
  },
  {
    id: 'grandfather-clock',
    name: 'Grandfather Clock',
    assetId: 'awards-clock',
    requirementLabel: '100,000 known words read',
    description: 'A chiming moon-phase clock for reading one hundred thousand confirmed words.',
    metricType: 'known_words',
    target: 100_000,
    compatibleRooms: ['living-room', 'enchanted-library', 'music-room', 'observatory'],
    replacesFunctionalBookshelf: false,
  },
  {
    id: 'authors-writing-desk',
    name: "Author's Writing Desk",
    assetId: 'awards-writing-desk',
    requirementLabel: '5 distinct books by one author',
    description: 'A carved walnut writing desk for exploring five different books by the same author.',
    metricType: 'author_works',
    target: 5,
    compatibleRooms: ['reading-room', 'enchanted-library', 'art-studio', 'bedroom'],
    replacesFunctionalBookshelf: false,
  },
  {
    id: 'special-bookcase',
    name: 'Special Bookcase',
    assetId: 'awards-special-bookcase',
    requirementLabel: 'Complete one defined series',
    description:
      'An ornate gilded bookcase style earned by finishing every volume in a defined series.',
    metricType: 'series',
    target: 1,
    compatibleRooms: ['living-room', 'enchanted-library', 'reading-room'],
    replacesFunctionalBookshelf: false,
  },
  {
    id: 'golden-library-collection',
    name: 'Golden Library Collection',
    assetId: 'awards-golden-library',
    requirementLabel: '100 distinct finished works',
    description: 'A radiant gilt-spined collection honouring one hundred distinct finished books.',
    metricType: 'works',
    target: 100,
    compatibleRooms: ['living-room', 'enchanted-library', 'reading-room'],
    replacesFunctionalBookshelf: false,
  },
  {
    id: 'luxury-furniture-collection',
    name: 'Luxury Furniture Collection',
    assetId: 'awards-luxury-set',
    requirementLabel: '1,000,000 known words read',
    description: 'A storybook suite of luxury heirloom pieces for one million confirmed words read.',
    metricType: 'known_words',
    target: 1_000_000,
    compatibleRooms: ['living-room', 'bedroom', 'music-room', 'conservatory', 'observatory'],
    replacesFunctionalBookshelf: false,
  },
] as const;

export const TREASURE_MAP: Readonly<Record<TreasureId, TreasureDefinition>> =
  Object.fromEntries(TREASURE_DEFINITIONS.map((def) => [def.id, def])) as Record<
    TreasureId,
    TreasureDefinition
  >;

export function isValidTreasureId(value: string): value is TreasureId {
  return (TREASURE_IDS as readonly string[]).includes(value);
}

export interface CompletedWorkSnapshot {
  workId: string;
  authorKey: string | null;
  authorName: string | null;
  seriesKey: string | null;
  seriesName: string | null;
  seriesTotalVolumes: number | null;
}

export interface CompletedAttemptForTreasure {
  attemptId: string;
  workId: string;
  /** Exact confirmed words contributed by this completed read, or null if only a band/unknown exists. */
  countedExactWords: number | null;
}

export interface TreasureEvaluationInput {
  /** All completed attempts for this reader (including rereads and pending-point finishes). */
  completedAttempts: readonly CompletedAttemptForTreasure[];
  /** Metadata keyed by workId for all works referenced by completedAttempts. */
  worksById: Readonly<Record<string, CompletedWorkSnapshot>>;
  /** Treasures already earned by this reader (never revoked). */
  alreadyEarnedIds: readonly TreasureId[];
}

export interface TreasureProgress {
  id: TreasureId;
  name: string;
  assetId: string;
  requirementLabel: string;
  earned: boolean;
  newlyEarned: boolean;
  current: number;
  target: number;
  percent: number;
  progressText: string;
  qualifiedWordNote: string | null;
}

export interface TreasureReadingStats {
  distinctFinishedWorks: number;
  totalCompletedReads: number;
  totalKnownWords: number;
  readsWithExactWords: number;
  readsWithoutExactWords: number;
  hasQualifiedWordCount: boolean;
  bestAuthor: {
    authorKey: string;
    authorName: string;
    distinctWorks: number;
  } | null;
  bestSeries: {
    seriesKey: string;
    seriesName: string;
    completedVolumes: number;
    totalVolumes: number;
    completed: boolean;
  } | null;
  completedSeriesKeys: string[];
}

export interface TreasureEvaluationResult {
  newlyEarnedIds: TreasureId[];
  allEarnedIds: TreasureId[];
  progressByTreasure: Record<TreasureId, TreasureProgress>;
  stats: TreasureReadingStats;
}

function normalizeNonEmptyKey(key: string | null | undefined): string | null {
  if (!key) return null;
  const trimmed = key.trim().toLowerCase();
  return trimmed.length > 0 ? trimmed : null;
}

/**
 * Evaluates all 8 Reading Treasures deterministically from a reader's completed reads.
 * Rules:
 * - Distinct works count unique workIds across completed attempts (rereads never inflate distinct count).
 * - Known words sum ONLY confirmed exact word counts across completed reads (including rereads),
 *   NEVER estimated from word bands or pages.
 * - Author desk requires >= 5 distinct works sharing a non-empty known authorKey.
 * - Special bookcase requires completing all volumes (seriesTotalVolumes > 0) of at least one defined seriesKey.
 * - Already-earned treasures are never revoked.
 */
export function evaluateTreasures(input: TreasureEvaluationInput): TreasureEvaluationResult {
  const alreadyEarned = new Set<TreasureId>(input.alreadyEarnedIds);
  const distinctWorkIds = new Set<string>();
  const authorWorks = new Map<string, { name: string; workIds: Set<string> }>();
  const seriesProgress = new Map<
    string,
    { name: string; totalVolumes: number; workIds: Set<string> }
  >();

  let totalKnownWords = 0;
  let readsWithExactWords = 0;
  let readsWithoutExactWords = 0;

  for (const attempt of input.completedAttempts) {
    distinctWorkIds.add(attempt.workId);

    if (
      attempt.countedExactWords !== null &&
      attempt.countedExactWords !== undefined &&
      Number.isInteger(attempt.countedExactWords) &&
      attempt.countedExactWords >= 0
    ) {
      totalKnownWords += attempt.countedExactWords;
      readsWithExactWords += 1;
    } else {
      readsWithoutExactWords += 1;
    }
  }

  for (const workId of distinctWorkIds) {
    const work = input.worksById[workId];
    if (!work) continue;

    const authorKey = normalizeNonEmptyKey(work.authorKey);
    if (authorKey) {
      let entry = authorWorks.get(authorKey);
      if (!entry) {
        entry = {
          name: work.authorName?.trim() || work.authorKey?.trim() || 'Unknown author',
          workIds: new Set<string>(),
        };
        authorWorks.set(authorKey, entry);
      }
      entry.workIds.add(workId);
    }

    const seriesKey = normalizeNonEmptyKey(work.seriesKey);
    if (
      seriesKey &&
      work.seriesTotalVolumes !== null &&
      work.seriesTotalVolumes !== undefined &&
      Number.isInteger(work.seriesTotalVolumes) &&
      work.seriesTotalVolumes > 0
    ) {
      let entry = seriesProgress.get(seriesKey);
      if (!entry) {
        entry = {
          name: work.seriesName?.trim() || work.seriesKey?.trim() || 'Series',
          totalVolumes: work.seriesTotalVolumes,
          workIds: new Set<string>(),
        };
        seriesProgress.set(seriesKey, entry);
      } else {
        entry.totalVolumes = Math.max(entry.totalVolumes, work.seriesTotalVolumes);
      }
      entry.workIds.add(workId);
    }
  }

  let bestAuthor: TreasureReadingStats['bestAuthor'] = null;
  for (const [authorKey, entry] of authorWorks.entries()) {
    const count = entry.workIds.size;
    if (!bestAuthor || count > bestAuthor.distinctWorks) {
      bestAuthor = {
        authorKey,
        authorName: entry.name,
        distinctWorks: count,
      };
    }
  }

  const completedSeriesKeys: string[] = [];
  let bestSeries: TreasureReadingStats['bestSeries'] = null;
  for (const [seriesKey, entry] of seriesProgress.entries()) {
    const completedVolumes = entry.workIds.size;
    const completed = completedVolumes >= entry.totalVolumes;
    if (completed) {
      completedSeriesKeys.push(seriesKey);
    }
    const ratio = completedVolumes / entry.totalVolumes;
    const bestRatio = bestSeries ? bestSeries.completedVolumes / bestSeries.totalVolumes : -1;
    if (
      !bestSeries ||
      (completed && !bestSeries.completed) ||
      (completed === bestSeries.completed && ratio > bestRatio)
    ) {
      bestSeries = {
        seriesKey,
        seriesName: entry.name,
        completedVolumes,
        totalVolumes: entry.totalVolumes,
        completed,
      };
    }
  }

  const distinctFinishedWorks = distinctWorkIds.size;
  const hasQualifiedWordCount = readsWithoutExactWords > 0;
  const qualifiedWordNote = hasQualifiedWordCount
    ? `Known words only (${readsWithoutExactWords} finished ${readsWithoutExactWords === 1 ? 'read has' : 'reads have'} no exact word count yet).`
    : null;

  const newlyEarnedIds: TreasureId[] = [];
  const allEarnedSet = new Set<TreasureId>(alreadyEarned);
  const progressByTreasure = {} as Record<TreasureId, TreasureProgress>;
  const fmt = (n: number) => n.toLocaleString('en-GB');

  for (const def of TREASURE_DEFINITIONS) {
    let current = 0;
    let target = def.target;
    let conditionMet = false;
    let progressText = '';

    switch (def.metricType) {
      case 'works': {
        current = distinctFinishedWorks;
        conditionMet = current >= target;
        progressText = `${fmt(Math.min(current, target))} of ${fmt(target)} ${target === 1 ? 'book' : 'books'}`;
        break;
      }
      case 'known_words': {
        current = totalKnownWords;
        conditionMet = current >= target;
        progressText = `${fmt(current)} of ${fmt(target)} known words`;
        break;
      }
      case 'author_works': {
        current = bestAuthor ? bestAuthor.distinctWorks : 0;
        conditionMet = current >= target;
        progressText = bestAuthor
          ? `${Math.min(current, target)} of ${target} books by ${bestAuthor.authorName}`
          : `0 of ${target} books by one author`;
        break;
      }
      case 'series': {
        const hasCompleted = completedSeriesKeys.length > 0;
        conditionMet = hasCompleted;
        if (hasCompleted) {
          current = 1;
          target = 1;
          progressText = bestSeries
            ? `Completed ${bestSeries.seriesName}`
            : '1 defined series completed';
        } else if (bestSeries) {
          current = bestSeries.completedVolumes;
          target = bestSeries.totalVolumes;
          progressText = `${bestSeries.completedVolumes} of ${bestSeries.totalVolumes} in ${bestSeries.seriesName}`;
        } else {
          current = 0;
          target = 1;
          progressText = '0 of 1 defined series completed';
        }
        break;
      }
    }

    const wasEarned = alreadyEarned.has(def.id);
    const newlyEarned = !wasEarned && conditionMet;
    if (newlyEarned) {
      newlyEarnedIds.push(def.id);
      allEarnedSet.add(def.id);
    }

    const earned = wasEarned || newlyEarned;
    const percent = earned
      ? 100
      : target > 0
        ? Math.min(99, Math.floor((Math.min(current, target) / target) * 100))
        : 0;

    progressByTreasure[def.id] = {
      id: def.id,
      name: def.name,
      assetId: def.assetId,
      requirementLabel: def.requirementLabel,
      earned,
      newlyEarned,
      current,
      target,
      percent,
      progressText,
      qualifiedWordNote: def.metricType === 'known_words' ? qualifiedWordNote : null,
    };
  }

  return {
    newlyEarnedIds,
    allEarnedIds: TREASURE_IDS.filter((id) => allEarnedSet.has(id)),
    progressByTreasure,
    stats: {
      distinctFinishedWorks,
      totalCompletedReads: input.completedAttempts.length,
      totalKnownWords,
      readsWithExactWords,
      readsWithoutExactWords,
      hasQualifiedWordCount,
      bestAuthor,
      bestSeries,
      completedSeriesKeys,
    },
  };
}
