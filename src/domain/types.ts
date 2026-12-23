export type Difficulty = 'familiar' | 'atLevel' | 'challenging' | 'ambitious';

export const DIFFICULTY_ORDER: readonly Difficulty[] = [
  'familiar',
  'atLevel',
  'challenging',
  'ambitious',
] as const;

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  familiar: 'Familiar',
  atLevel: 'At my level',
  challenging: 'Challenging',
  ambitious: 'Ambitious',
};

export interface DifficultyMultipliers {
  familiar: number;
  atLevel: number;
  challenging: number;
  ambitious: number;
}

/**
 * Exact quarter-unit integer numerators over denominator 4.
 * familiar = 3/4 (0.75), atLevel = 4/4 (1.0), challenging = 6/4 (1.5), ambitious = 8/4 (2.0).
 */
export interface DifficultyQuarterMultipliers {
  familiar: number;
  atLevel: number;
  challenging: number;
  ambitious: number;
}

export const QUARTER_DENOMINATOR = 4 as const;

export const DEFAULT_DIFFICULTY_QUARTERS: Readonly<DifficultyQuarterMultipliers> = {
  familiar: 3,
  atLevel: 4,
  challenging: 6,
  ambitious: 8,
};

export interface WordBand {
  minWords: number;
  maxWords: number | null;
  basePoints: number;
}

export const ROOM_IDS = [
  'living-room',
  'enchanted-library',
  'reading-room',
  'bedroom',
  'cloud-bedroom',
  'dream-bedroom',
  'kitchen',
  'potion-kitchen',
  'art-studio',
  'playroom',
  'secret-garden',
  'music-room',
  'conservatory',
  'observatory',
  'rooftop-garden',
] as const;

export type RoomId = (typeof ROOM_IDS)[number];

export const STARTER_ROOM_ID: RoomId = 'living-room';

export const PROTECTED_LIVING_ROOM_SLOT_ID = 'working-bookshelf';

export const SHOP_CATEGORIES = [
  'small-decorations',
  'pictures',
  'plants',
  'lamps',
  'curtains',
  'rugs',
  'flooring',
  'wallpaper',
  'furniture',
  'special-room-features',
] as const;

export type ShopCategory = (typeof SHOP_CATEGORIES)[number];

export const SHOP_CATEGORY_LABELS: Record<ShopCategory, string> = {
  'small-decorations': 'Small decorations',
  pictures: 'Pictures',
  plants: 'Plants',
  lamps: 'Lamps',
  curtains: 'Curtains',
  rugs: 'Rugs',
  flooring: 'Flooring',
  wallpaper: 'Wallpaper',
  furniture: 'Furniture',
  'special-room-features': 'Special room features',
};

export const PRICE_TIERS = ['Standard', 'Special', 'Luxury'] as const;

export type PriceTier = (typeof PRICE_TIERS)[number];

export type PriceTierIndex = 0 | 1 | 2;

export const DESIGN_COLLECTIONS = [
  'Strawberry Garden',
  'Woodland Friends',
  'Moon and Stars',
  'Under the Sea',
  'Rainbow Dreams',
  'English Country Cottage',
  'Fairy Garden',
  'Candy Kingdom',
  'Dinosaur Adventure',
  'Enchanted Castle',
] as const;

export type DesignCollection = (typeof DESIGN_COLLECTIONS)[number];

export type ReadingFormat = 'paper' | 'kindle';

export type ReaderWorkStatus = 'want_to_read' | 'reading' | 'finished';

export type AttemptStatus = 'active' | 'completed' | 'cancelled';

export type PricingStatus = 'unpriced' | 'pending' | 'settled';

export const TREASURE_IDS = [
  'golden-bookmark',
  'reading-trophy',
  'reading-chair',
  'grandfather-clock',
  'authors-writing-desk',
  'special-bookcase',
  'golden-library-collection',
  'luxury-furniture-collection',
] as const;

export type TreasureId = (typeof TREASURE_IDS)[number];

export interface BalanceSettings {
  version: number;
  wordBands: WordBand[];
  difficulty: DifficultyMultipliers;
  difficultyQuarters?: DifficultyQuarterMultipliers;
  firstReadRounding: 'nearest_half_up';
  rereadRule: 'floor(previousAward / 2)';
  roomUnlocks: {
    starter: RoomId;
    method: 'lifetime-points';
    choice: 'player-selects-any-remaining-room';
    thresholds: number[];
  };
  priceTiers: readonly ['Standard', 'Special', 'Luxury'];
  prices: Record<ShopCategory, [number, number, number]>;
}

/**
 * Validated default v2 balance configuration.
 * Matches design/Spec/balance.json without reading the sprint directory at runtime.
 */
export const DEFAULT_BALANCE_SETTINGS: BalanceSettings = {
  version: 2,
  wordBands: [
    { minWords: 0, maxWords: 50, basePoints: 10 },
    { minWords: 51, maxWords: 100, basePoints: 16 },
    { minWords: 101, maxWords: 250, basePoints: 24 },
    { minWords: 251, maxWords: 500, basePoints: 32 },
    { minWords: 501, maxWords: 1000, basePoints: 40 },
    { minWords: 1001, maxWords: 2500, basePoints: 60 },
    { minWords: 2501, maxWords: 5000, basePoints: 80 },
    { minWords: 5001, maxWords: 10000, basePoints: 120 },
    { minWords: 10001, maxWords: 20000, basePoints: 180 },
    { minWords: 20001, maxWords: 35000, basePoints: 240 },
    { minWords: 35001, maxWords: 50000, basePoints: 320 },
    { minWords: 50001, maxWords: 75000, basePoints: 400 },
    { minWords: 75001, maxWords: null, basePoints: 500 },
  ],
  difficulty: {
    familiar: 0.75,
    atLevel: 1,
    challenging: 1.5,
    ambitious: 2,
  },
  difficultyQuarters: {
    familiar: 3,
    atLevel: 4,
    challenging: 6,
    ambitious: 8,
  },
  firstReadRounding: 'nearest_half_up',
  rereadRule: 'floor(previousAward / 2)',
  roomUnlocks: {
    starter: 'living-room',
    method: 'lifetime-points',
    choice: 'player-selects-any-remaining-room',
    thresholds: [
      0, 40, 100, 160, 220, 300, 380, 480, 600, 750, 900, 1050, 1200, 1350, 1500,
    ],
  },
  priceTiers: ['Standard', 'Special', 'Luxury'],
  prices: {
    'small-decorations': [5, 10, 20],
    pictures: [8, 16, 32],
    plants: [10, 20, 40],
    lamps: [15, 30, 60],
    curtains: [20, 40, 80],
    rugs: [25, 50, 100],
    flooring: [30, 60, 120],
    wallpaper: [40, 80, 160],
    furniture: [60, 120, 240],
    'special-room-features': [100, 200, 400],
  },
};

export interface KnownAwardQuote {
  status: 'known';
  points: number;
  basePoints: number;
  bandIndex: number;
  difficulty: Difficulty;
  readingOrdinal: number;
  isReread: boolean;
  previousSettledAward: number | null;
  settingsVersion: number;
}

export interface PendingAwardQuote {
  status: 'pending';
  points: null;
  basePoints: null;
  bandIndex: null;
  difficulty: Difficulty;
  readingOrdinal: number;
  isReread: boolean;
  previousSettledAward: number | null;
  settingsVersion: number;
}

export type AwardQuote = KnownAwardQuote | PendingAwardQuote;

export type ValidationResult<T = void> =
  | { valid: true; value: T; errors: [] }
  | { valid: false; errors: string[] };
