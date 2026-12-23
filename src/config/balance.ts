import { z } from "zod";

export const ROOM_IDS = [
  "living-room",
  "enchanted-library",
  "reading-room",
  "bedroom",
  "cloud-bedroom",
  "dream-bedroom",
  "kitchen",
  "potion-kitchen",
  "art-studio",
  "playroom",
  "secret-garden",
  "music-room",
  "conservatory",
  "observatory",
  "rooftop-garden",
] as const;

export type RoomId = (typeof ROOM_IDS)[number];

export const ROOM_ID_SET: ReadonlySet<string> = new Set(ROOM_IDS);

export const DIFFICULTY_KEYS = [
  "familiar",
  "atLevel",
  "challenging",
  "ambitious",
] as const;

export type DifficultyKey = (typeof DIFFICULTY_KEYS)[number];

export const PRICE_TIERS = ["Standard", "Special", "Luxury"] as const;
export type PriceTier = (typeof PRICE_TIERS)[number];
export type PriceTierIndex = 0 | 1 | 2;

export const SHOP_CATEGORIES = [
  "small-decorations",
  "pictures",
  "plants",
  "lamps",
  "curtains",
  "rugs",
  "flooring",
  "wallpaper",
  "furniture",
  "special-room-features",
] as const;

export type ShopCategory = (typeof SHOP_CATEGORIES)[number];

export const DESIGN_COLLECTIONS = [
  "Strawberry Garden",
  "Woodland Friends",
  "Moon and Stars",
  "Under the Sea",
  "Rainbow Dreams",
  "English Country Cottage",
  "Fairy Garden",
  "Candy Kingdom",
  "Dinosaur Adventure",
  "Enchanted Castle",
] as const;

export type DesignCollection = (typeof DESIGN_COLLECTIONS)[number];

export const TREASURE_IDS = [
  "golden-bookmark",
  "reading-trophy",
  "reading-chair",
  "grandfather-clock",
  "authors-writing-desk",
  "special-bookcase",
  "golden-library-collection",
  "luxury-furniture-collection",
] as const;

export type TreasureId = (typeof TREASURE_IDS)[number];

export interface WordBand {
  minWords: number;
  maxWords: number | null;
  basePoints: number;
}

export interface RoomDefinition {
  id: RoomId;
  name: string;
  storey: 1 | 2 | 3 | 4 | 5;
  position: "Left" | "Centre" | "Right";
  family: "Traditional" | "Magical" | "Creative";
  feature: string;
  looks: readonly [string, string];
  shellAssetId: string;
  protectedFeature?: "working-bookshelf";
}

export type DifficultyQuartersMap = Record<DifficultyKey, number>;
export type DifficultyMultiplierMap = Record<DifficultyKey, number>;
export type CategoryPricesMap = Record<ShopCategory, readonly [number, number, number]>;

export interface EditableBalanceSettings {
  version: number;
  wordBands: readonly WordBand[];
  /** Exact integer quarter-units (e.g. 3 => 0.75x, 4 => 1x, 6 => 1.5x, 8 => 2x). */
  difficultyQuarters: DifficultyQuartersMap;
  /** Decimal multipliers strictly derived from difficultyQuarters (quarters / 4). */
  difficulty: DifficultyMultiplierMap;
  firstReadRounding: "nearest_half_up";
  rereadRule: "floor(previousAward / 2)";
  roomUnlocks: {
    starter: "living-room";
    method: "lifetime-points";
    choice: "player-selects-any-remaining-room";
    thresholds: readonly number[];
  };
  priceTiers: readonly ["Standard", "Special", "Luxury"];
  prices: CategoryPricesMap;
}

export interface BalanceConfig extends EditableBalanceSettings {
  rooms: readonly RoomDefinition[];
}

export function multiplierToQuarterUnits(multiplier: number): number {
  const quarters = multiplier * 4;
  if (!Number.isFinite(quarters) || Math.abs(quarters - Math.round(quarters)) > 1e-9) {
    throw new Error(
      `Difficulty multiplier ${multiplier} must be an exact quarter-unit multiple (e.g. 0.75, 1, 1.5, 2)`
    );
  }
  const rounded = Math.round(quarters);
  if (rounded <= 0) {
    throw new Error(`Difficulty multiplier ${multiplier} must be positive`);
  }
  return rounded;
}

export function quarterUnitsToMultiplier(quarters: number): number {
  if (!Number.isInteger(quarters) || quarters <= 0) {
    throw new Error(`Difficulty quarter-units ${quarters} must be a positive integer`);
  }
  return quarters / 4;
}

export const wordBandSchema = z.object({
  minWords: z.number().int().nonnegative(),
  maxWords: z.number().int().nonnegative().nullable(),
  basePoints: z.number().int().positive(),
});

const quarterUnitMultiplierSchema = z
  .number()
  .positive()
  .refine(
    (v) => Number.isFinite(v * 4) && Math.abs(v * 4 - Math.round(v * 4)) < 1e-9,
    "Multiplier must be an exact quarter-unit (multiple of 0.25)"
  );

const positiveIntSchema = z.number().int().positive();

export const priceTripleSchema = z.tuple([
  positiveIntSchema,
  positiveIntSchema,
  positiveIntSchema,
]);

export const pricesMapSchema = z.object({
  "small-decorations": priceTripleSchema,
  pictures: priceTripleSchema,
  plants: priceTripleSchema,
  lamps: priceTripleSchema,
  curtains: priceTripleSchema,
  rugs: priceTripleSchema,
  flooring: priceTripleSchema,
  wallpaper: priceTripleSchema,
  furniture: priceTripleSchema,
  "special-room-features": priceTripleSchema,
});

export const editableBalanceSettingsInputSchema = z
  .object({
    version: z.number().int().positive().default(2),
    wordBands: z.array(wordBandSchema).min(1),
    difficulty: z.object({
      familiar: quarterUnitMultiplierSchema,
      atLevel: quarterUnitMultiplierSchema,
      challenging: quarterUnitMultiplierSchema,
      ambitious: quarterUnitMultiplierSchema,
    }),
    difficultyQuarters: z
      .object({
        familiar: positiveIntSchema,
        atLevel: positiveIntSchema,
        challenging: positiveIntSchema,
        ambitious: positiveIntSchema,
      })
      .optional(),
    firstReadRounding: z.literal("nearest_half_up").default("nearest_half_up"),
    rereadRule: z
      .literal("floor(previousAward / 2)")
      .default("floor(previousAward / 2)"),
    roomUnlocks: z.object({
      starter: z.literal("living-room").default("living-room"),
      method: z.literal("lifetime-points").default("lifetime-points"),
      choice: z
        .literal("player-selects-any-remaining-room")
        .default("player-selects-any-remaining-room"),
      thresholds: z.array(z.number().int().nonnegative()).length(ROOM_IDS.length),
    }),
    priceTiers: z
      .tuple([z.literal("Standard"), z.literal("Special"), z.literal("Luxury")])
      .default(["Standard", "Special", "Luxury"]),
    prices: pricesMapSchema,
  })
  .superRefine((data, ctx) => {
    // 1. Validate contiguous, strictly increasing word bands starting at 0 and ending open (null)
    const bands = data.wordBands;
    if (bands[0] && bands[0].minWords !== 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["wordBands", 0, "minWords"],
        message: "First word band must start at 0 words",
      });
    }

    for (let i = 0; i < bands.length; i++) {
      const band = bands[i]!;
      const isLast = i === bands.length - 1;
      if (isLast) {
        if (band.maxWords !== null) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ["wordBands", i, "maxWords"],
            message: "Final word band must have maxWords = null (open-ended)",
          });
        }
      } else {
        if (band.maxWords === null) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ["wordBands", i, "maxWords"],
            message: "Non-final word band must have an integer maxWords",
          });
        } else if (band.maxWords < band.minWords) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ["wordBands", i, "maxWords"],
            message: "Band maxWords must be >= minWords",
          });
        }
      }

      if (i > 0) {
        const prev = bands[i - 1]!;
        if (prev.maxWords !== null && band.minWords !== prev.maxWords + 1) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ["wordBands", i, "minWords"],
            message: `Band ${i} must be contiguous: expected minWords ${prev.maxWords + 1}, got ${band.minWords}`,
          });
        }
        if (band.basePoints < prev.basePoints) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ["wordBands", i, "basePoints"],
            message: "Band basePoints must be non-decreasing",
          });
        }
      }
    }

    // 2. Validate difficultyQuarters matches difficulty if both provided
    if (data.difficultyQuarters) {
      for (const key of DIFFICULTY_KEYS) {
        const expectedQ = Math.round(data.difficulty[key] * 4);
        if (data.difficultyQuarters[key] !== expectedQ) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ["difficultyQuarters", key],
            message: `difficultyQuarters.${key} (${data.difficultyQuarters[key]}) does not match difficulty.${key} (${data.difficulty[key]})`,
          });
        }
      }
    }

    // 3. Validate 15 ordered room unlock thresholds with 0 starter threshold
    const thresholds = data.roomUnlocks.thresholds;
    if (thresholds[0] !== 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["roomUnlocks", "thresholds", 0],
        message: "Starter room unlock threshold must be 0",
      });
    }
    for (let i = 1; i < thresholds.length; i++) {
      if (thresholds[i]! <= thresholds[i - 1]!) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["roomUnlocks", "thresholds", i],
          message: `Room unlock thresholds must be strictly increasing (index ${i})`,
        });
      }
    }

    // 4. Validate category tier ordering (Standard <= Special <= Luxury)
    for (const cat of SHOP_CATEGORIES) {
      const [standard, special, luxury] = data.prices[cat];
      if (!(standard <= special && special <= luxury)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["prices", cat],
          message: `Category ${cat} prices must satisfy Standard <= Special <= Luxury`,
        });
      }
    }
  });

export function validateEditableBalanceSettings(
  input: unknown
): EditableBalanceSettings {
  const parsed = editableBalanceSettingsInputSchema.parse(input);
  const difficultyQuarters: DifficultyQuartersMap = parsed.difficultyQuarters ?? {
    familiar: multiplierToQuarterUnits(parsed.difficulty.familiar),
    atLevel: multiplierToQuarterUnits(parsed.difficulty.atLevel),
    challenging: multiplierToQuarterUnits(parsed.difficulty.challenging),
    ambitious: multiplierToQuarterUnits(parsed.difficulty.ambitious),
  };
  return {
    version: parsed.version,
    wordBands: parsed.wordBands,
    difficultyQuarters,
    difficulty: {
      familiar: quarterUnitsToMultiplier(difficultyQuarters.familiar),
      atLevel: quarterUnitsToMultiplier(difficultyQuarters.atLevel),
      challenging: quarterUnitsToMultiplier(difficultyQuarters.challenging),
      ambitious: quarterUnitsToMultiplier(difficultyQuarters.ambitious),
    },
    firstReadRounding: parsed.firstReadRounding,
    rereadRule: parsed.rereadRule,
    roomUnlocks: parsed.roomUnlocks,
    priceTiers: parsed.priceTiers,
    prices: parsed.prices,
  };
}

export const ROOM_DEFINITIONS: readonly RoomDefinition[] = Object.freeze([
  {
    id: "living-room",
    name: "Living Room",
    storey: 1,
    position: "Left",
    family: "Traditional",
    feature: "Reading chair",
    looks: ["Strawberry Sunday", "Moonbeam Velvet"],
    shellAssetId: "living-room-shell",
    protectedFeature: "working-bookshelf",
  },
  {
    id: "enchanted-library",
    name: "Enchanted Library",
    storey: 1,
    position: "Centre",
    family: "Magical",
    feature: "Lectern",
    looks: ["The Golden Pages", "Firefly Hollow"],
    shellAssetId: "enchanted-library-shell",
  },
  {
    id: "reading-room",
    name: "Reading Room",
    storey: 1,
    position: "Right",
    family: "Creative",
    feature: "Window seat",
    looks: ["The Orchard Window", "Wildflower Window"],
    shellAssetId: "reading-room-shell",
  },
  {
    id: "bedroom",
    name: "Bedroom",
    storey: 2,
    position: "Left",
    family: "Traditional",
    feature: "Bed",
    looks: ["Rose Quilt", "Bluebell Cottage"],
    shellAssetId: "bedroom-shell",
  },
  {
    id: "cloud-bedroom",
    name: "Cloud Bedroom",
    storey: 2,
    position: "Centre",
    family: "Magical",
    feature: "Cloud bed",
    looks: ["Moon Milk", "Peach Sunrise"],
    shellAssetId: "cloud-bedroom-shell",
  },
  {
    id: "dream-bedroom",
    name: "Dream Bedroom",
    storey: 2,
    position: "Right",
    family: "Creative",
    feature: "Loft bed",
    looks: ["Treehouse Hideaway", "The Sail Loft"],
    shellAssetId: "dream-bedroom-shell",
  },
  {
    id: "kitchen",
    name: "Kitchen",
    storey: 3,
    position: "Left",
    family: "Traditional",
    feature: "Range cooker",
    looks: ["Lemon Drizzle", "Cherry Pie"],
    shellAssetId: "kitchen-shell",
  },
  {
    id: "potion-kitchen",
    name: "Potion Kitchen",
    storey: 3,
    position: "Centre",
    family: "Magical",
    feature: "Cauldron",
    looks: ["Moonwater", "Sunbeam Cordials"],
    shellAssetId: "potion-kitchen-shell",
  },
  {
    id: "art-studio",
    name: "Art Studio",
    storey: 3,
    position: "Right",
    family: "Creative",
    feature: "Work table or easel",
    looks: ["Sunny Landscapes", "The Printmaker"],
    shellAssetId: "art-studio-shell",
  },
  {
    id: "playroom",
    name: "Playroom",
    storey: 4,
    position: "Left",
    family: "Traditional",
    feature: "Toy or theatre",
    looks: ["The Toybox", "The Puppet Show"],
    shellAssetId: "playroom-shell",
  },
  {
    id: "secret-garden",
    name: "Secret Garden",
    storey: 4,
    position: "Centre",
    family: "Magical",
    feature: "Garden door",
    looks: ["The Hidden Door", "Waterlily Wishes"],
    shellAssetId: "secret-garden-shell",
  },
  {
    id: "music-room",
    name: "Music Room",
    storey: 4,
    position: "Right",
    family: "Creative",
    feature: "Piano",
    looks: ["Velvet Recital", "The Record Club"],
    shellAssetId: "music-room-shell",
  },
  {
    id: "conservatory",
    name: "Conservatory",
    storey: 5,
    position: "Left",
    family: "Traditional",
    feature: "Wicker seating",
    looks: ["Orange Blossom", "Fern House"],
    shellAssetId: "conservatory-shell",
  },
  {
    id: "observatory",
    name: "Observatory",
    storey: 5,
    position: "Centre",
    family: "Magical",
    feature: "Telescope",
    looks: ["The Stargazer", "Aurora Workshop"],
    shellAssetId: "observatory-shell",
  },
  {
    id: "rooftop-garden",
    name: "Rooftop Garden",
    storey: 5,
    position: "Right",
    family: "Creative",
    feature: "Terrace seating",
    looks: ["Rose Terrace", "The Sky Picnic"],
    shellAssetId: "rooftop-garden-shell",
  },
]);

export const ROOM_BY_ID: Readonly<Record<RoomId, RoomDefinition>> = Object.freeze(
  Object.fromEntries(ROOM_DEFINITIONS.map((r) => [r.id, r])) as Record<
    RoomId,
    RoomDefinition
  >
);

export const DEFAULT_EDITABLE_BALANCE_SETTINGS: Readonly<EditableBalanceSettings> =
  Object.freeze(
    validateEditableBalanceSettings({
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
      firstReadRounding: "nearest_half_up",
      rereadRule: "floor(previousAward / 2)",
      roomUnlocks: {
        starter: "living-room",
        method: "lifetime-points",
        choice: "player-selects-any-remaining-room",
        thresholds: [
          0, 40, 100, 160, 220, 300, 380, 480, 600, 750, 900, 1050, 1200, 1350,
          1500,
        ],
      },
      priceTiers: ["Standard", "Special", "Luxury"],
      prices: {
        "small-decorations": [5, 10, 20],
        pictures: [8, 16, 32],
        plants: [10, 20, 40],
        lamps: [15, 30, 60],
        curtains: [20, 40, 80],
        rugs: [25, 50, 100],
        flooring: [30, 60, 120],
        wallpaper: [40, 80, 160],
        furniture: [60, 120, 240],
        "special-room-features": [100, 200, 400],
      },
    })
  );

export const DEFAULT_BALANCE_CONFIG: Readonly<BalanceConfig> = Object.freeze({
  ...DEFAULT_EDITABLE_BALANCE_SETTINGS,
  rooms: ROOM_DEFINITIONS,
});

export function getPriceForCategoryTier(
  settings: Pick<EditableBalanceSettings, "prices">,
  category: ShopCategory,
  tier: PriceTier | PriceTierIndex
): number {
  const index: PriceTierIndex =
    typeof tier === "number"
      ? tier
      : tier === "Standard"
        ? 0
        : tier === "Special"
          ? 1
          : 2;
  return settings.prices[category][index];
}

export function isRoomId(value: string): value is RoomId {
  return ROOM_ID_SET.has(value);
}
