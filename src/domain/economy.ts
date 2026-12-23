import { computeNewMilestoneGrants } from './milestones';
import {
  type BalanceSettings,
  DEFAULT_BALANCE_SETTINGS,
  DIFFICULTY_ORDER,
  PRICE_TIERS,
  PROTECTED_LIVING_ROOM_SLOT_ID,
  type PriceTier,
  type PriceTierIndex,
  type RoomId,
  SHOP_CATEGORIES,
  type ShopCategory,
} from './types';

export interface WalletSummary {
  lifetimePoints: number;
  availablePoints: number;
}

export interface LedgerDelta {
  deltaLifetime: number;
  deltaAvailable: number;
}

/**
 * Derives authoritative lifetime and available wallet totals from immutable ledger entries.
 */
export function computeWalletFromLedger(entries: readonly LedgerDelta[]): WalletSummary {
  let lifetimePoints = 0;
  let availablePoints = 0;
  for (const entry of entries) {
    lifetimePoints += entry.deltaLifetime;
    availablePoints += entry.deltaAvailable;
  }
  return { lifetimePoints, availablePoints };
}

export function getPriceTierIndex(tier: PriceTier): PriceTierIndex {
  const idx = PRICE_TIERS.indexOf(tier);
  if (idx === -1) {
    throw new RangeError(`Unknown price tier: ${tier}`);
  }
  return idx as PriceTierIndex;
}

export function getItemPrice(
  category: ShopCategory,
  tier: PriceTier,
  settings: BalanceSettings = DEFAULT_BALANCE_SETTINGS,
): number {
  const tierIndex = getPriceTierIndex(tier);
  const categoryPrices = settings.prices[category];
  if (!categoryPrices) {
    throw new RangeError(`Unknown shop category: ${category}`);
  }
  return categoryPrices[tierIndex];
}

export interface ShopItemQuote {
  itemId: string;
  price: number;
  isOwned: boolean;
  isFreeStarter: boolean;
  canAfford: boolean;
  shortfall: number;
  resultingBalance: number;
  action: 'use' | 'buy-and-use' | 'insufficient';
}

/**
 * Computes the live shop/equip quote for an item given a reader's ownership & wallet balance.
 */
export function quoteShopItem(params: {
  itemId: string;
  category: ShopCategory;
  tier: PriceTier;
  isFreeStarter: boolean;
  isOwned: boolean;
  availablePoints: number;
  settings?: BalanceSettings;
}): ShopItemQuote {
  const settings = params.settings ?? DEFAULT_BALANCE_SETTINGS;
  const fullPrice = getItemPrice(params.category, params.tier, settings);
  const effectivePrice = params.isOwned || params.isFreeStarter ? 0 : fullPrice;

  if (params.isOwned || params.isFreeStarter) {
    return {
      itemId: params.itemId,
      price: 0,
      isOwned: params.isOwned,
      isFreeStarter: params.isFreeStarter,
      canAfford: true,
      shortfall: 0,
      resultingBalance: params.availablePoints,
      action: 'use',
    };
  }

  const canAfford = params.availablePoints >= effectivePrice;
  const shortfall = canAfford ? 0 : effectivePrice - params.availablePoints;
  return {
    itemId: params.itemId,
    price: effectivePrice,
    isOwned: false,
    isFreeStarter: false,
    canAfford,
    shortfall,
    resultingBalance: canAfford ? params.availablePoints - effectivePrice : params.availablePoints,
    action: canAfford ? 'buy-and-use' : 'insufficient',
  };
}

export interface SlotCompatibilitySpec {
  slotId: string;
  slotType: string;
  editable: boolean;
  protected?: boolean;
  acceptsSharedTypes?: readonly string[];
}

export interface CatalogueItemSpec {
  itemId: string;
  roomId?: RoomId | null;
  slotId?: string | null;
  slotType: string;
  category: ShopCategory;
  tier: PriceTier;
  isFreeStarter: boolean;
  crossRoomCompatible?: boolean;
}

/**
 * Checks whether an item can be placed into a specific room slot.
 * Never allows replacing a protected slot (such as the Living Room working-bookshelf).
 */
export function isItemCompatibleWithSlot(
  item: CatalogueItemSpec,
  roomId: RoomId,
  slot: SlotCompatibilitySpec,
): boolean {
  if (!slot.editable || slot.protected || slot.slotId === PROTECTED_LIVING_ROOM_SLOT_ID) {
    return false;
  }

  // Exact room + slot binding
  if (item.roomId && item.roomId === roomId && item.slotId && item.slotId === slot.slotId) {
    return true;
  }

  // Cross-room compatible or shared catalogue item matching the slot's accepted types
  const isShared = !item.roomId || item.crossRoomCompatible === true;
  if (!isShared) {
    return false;
  }

  if (slot.acceptsSharedTypes && slot.acceptsSharedTypes.length > 0) {
    return slot.acceptsSharedTypes.includes(item.slotType);
  }

  return item.slotType === slot.slotType;
}

export type LayoutMutationErrorCode =
  | 'ROOM_LOCKED'
  | 'SLOT_PROTECTED'
  | 'SLOT_NOT_FOUND'
  | 'ITEM_INCOMPATIBLE'
  | 'STALE_REVISION'
  | 'STALE_QUOTE'
  | 'ALREADY_OWNED'
  | 'INSUFFICIENT_POINTS';

export type LayoutMutationDecision =
  | {
      ok: true;
      requiresPurchase: boolean;
      cost: number;
      resultingBalance: number;
      nextRevision: number;
    }
  | {
      ok: false;
      code: LayoutMutationErrorCode;
      message: string;
      livePrice?: number;
      currentRevision?: number;
      shortfall?: number;
    };

/**
 * Pure domain validator for atomic purchase-and-equip or free equip mutations.
 * Prevents stale revision overwrites, stale price debits, double purchases, negative wallet,
 * equipping in locked rooms, or modifying the Living Room working bookshelf.
 */
export function validateLayoutMutation(params: {
  roomId: RoomId;
  slotId: string;
  item: CatalogueItemSpec | null;
  slot: SlotCompatibilitySpec | null;
  isRoomOpen: boolean;
  isOwned: boolean;
  availablePoints: number;
  currentRevision: number;
  expectedRevision: number;
  intent: 'equip' | 'buy-and-equip';
  expectedPrice?: number;
  settings?: BalanceSettings;
}): LayoutMutationDecision {
  if (!params.isRoomOpen) {
    return {
      ok: false,
      code: 'ROOM_LOCKED',
      message: 'Unlock this room before decorating it.',
    };
  }

  if (params.expectedRevision !== params.currentRevision) {
    return {
      ok: false,
      code: 'STALE_REVISION',
      message: 'This room changed on another device. Reload to see the latest layout.',
      currentRevision: params.currentRevision,
    };
  }

  if (
    params.slotId === PROTECTED_LIVING_ROOM_SLOT_ID ||
    params.slot?.protected === true
  ) {
    return {
      ok: false,
      code: 'SLOT_PROTECTED',
      message: 'The Living Room bookshelf is permanent and cannot be removed or covered.',
    };
  }

  if (!params.slot || !params.slot.editable) {
    return {
      ok: false,
      code: 'SLOT_NOT_FOUND',
      message: 'That decorating position is not available in this room.',
    };
  }

  if (!params.item || !isItemCompatibleWithSlot(params.item, params.roomId, params.slot)) {
    return {
      ok: false,
      code: 'ITEM_INCOMPATIBLE',
      message: 'That item does not fit this position.',
    };
  }

  const quote = quoteShopItem({
    itemId: params.item.itemId,
    category: params.item.category,
    tier: params.item.tier,
    isFreeStarter: params.item.isFreeStarter,
    isOwned: params.isOwned,
    availablePoints: params.availablePoints,
    settings: params.settings,
  });

  if (params.intent === 'buy-and-equip' && (params.isOwned || params.item.isFreeStarter)) {
    return {
      ok: false,
      code: 'ALREADY_OWNED',
      message: 'You already own this item — you can use it for free.',
      livePrice: 0,
    };
  }

  if (params.intent === 'equip' && !params.isOwned && !params.item.isFreeStarter) {
    return {
      ok: false,
      code: 'STALE_QUOTE',
      message: `This item costs ${quote.price} points to buy before using.`,
      livePrice: quote.price,
    };
  }

  if (params.intent === 'buy-and-equip') {
    if (params.expectedPrice !== undefined && params.expectedPrice !== quote.price) {
      return {
        ok: false,
        code: 'STALE_QUOTE',
        message: `The price changed to ${quote.price} points. Please confirm the new price.`,
        livePrice: quote.price,
      };
    }

    if (!quote.canAfford) {
      return {
        ok: false,
        code: 'INSUFFICIENT_POINTS',
        message: `You need ${quote.shortfall} more points to buy this item.`,
        livePrice: quote.price,
        shortfall: quote.shortfall,
      };
    }

    return {
      ok: true,
      requiresPurchase: true,
      cost: quote.price,
      resultingBalance: quote.resultingBalance,
      nextRevision: params.currentRevision + 1,
    };
  }

  return {
    ok: true,
    requiresPurchase: false,
    cost: 0,
    resultingBalance: params.availablePoints,
    nextRevision: params.currentRevision + 1,
  };
}

export interface ReaderThresholdImpact {
  readerId: string;
  displayName: string;
  lifetimePoints: number;
  existingEntitlements: number;
  newlyGrantedOrdinals: number[];
  revokedEntitlements: 0;
}

export interface BalanceChangeImpactPreview {
  wordBandChanges: Array<{ bandIndex: number; oldBasePoints: number | null; newBasePoints: number }>;
  difficultyChanges: Array<{ difficulty: string; oldMultiplier: number; newMultiplier: number }>;
  priceChanges: Array<{
    category: ShopCategory;
    tier: PriceTier;
    oldPrice: number;
    newPrice: number;
  }>;
  thresholdChanges: Array<{ ordinal: number; oldThreshold: number; newThreshold: number }>;
  readerImpacts: ReaderThresholdImpact[];
}

/**
 * Previews the impact of editing family balance settings before a parent confirms.
 * Guarantees past awards, opened rooms, owned items, and already-granted choices are preserved.
 */
export function computeBalanceChangeImpact(
  currentSettings: BalanceSettings,
  proposedSettings: BalanceSettings,
  readers: ReadonlyArray<{
    readerId: string;
    displayName: string;
    lifetimePoints: number;
    existingGrantedOrdinals: readonly number[];
  }>,
): BalanceChangeImpactPreview {
  const wordBandChanges: BalanceChangeImpactPreview['wordBandChanges'] = [];
  for (let i = 0; i < proposedSettings.wordBands.length; i++) {
    const oldBand = currentSettings.wordBands[i];
    const newBand = proposedSettings.wordBands[i];
    if (!oldBand || oldBand.basePoints !== newBand.basePoints) {
      wordBandChanges.push({
        bandIndex: i,
        oldBasePoints: oldBand ? oldBand.basePoints : null,
        newBasePoints: newBand.basePoints,
      });
    }
  }

  const difficultyChanges: BalanceChangeImpactPreview['difficultyChanges'] = [];
  for (const diff of DIFFICULTY_ORDER) {
    if (currentSettings.difficulty[diff] !== proposedSettings.difficulty[diff]) {
      difficultyChanges.push({
        difficulty: diff,
        oldMultiplier: currentSettings.difficulty[diff],
        newMultiplier: proposedSettings.difficulty[diff],
      });
    }
  }

  const priceChanges: BalanceChangeImpactPreview['priceChanges'] = [];
  for (const cat of SHOP_CATEGORIES) {
    for (let t = 0; t < PRICE_TIERS.length; t++) {
      const oldPrice = currentSettings.prices[cat][t];
      const newPrice = proposedSettings.prices[cat][t];
      if (oldPrice !== newPrice) {
        priceChanges.push({
          category: cat,
          tier: PRICE_TIERS[t],
          oldPrice,
          newPrice,
        });
      }
    }
  }

  const thresholdChanges: BalanceChangeImpactPreview['thresholdChanges'] = [];
  for (let i = 0; i < proposedSettings.roomUnlocks.thresholds.length; i++) {
    const oldT = currentSettings.roomUnlocks.thresholds[i];
    const newT = proposedSettings.roomUnlocks.thresholds[i];
    if (oldT !== newT) {
      thresholdChanges.push({
        ordinal: i + 1,
        oldThreshold: oldT,
        newThreshold: newT,
      });
    }
  }

  const readerImpacts: ReaderThresholdImpact[] = readers.map((reader) => {
    const newGrants = computeNewMilestoneGrants({
      lifetimePoints: reader.lifetimePoints,
      existingGrantedOrdinals: reader.existingGrantedOrdinals,
      thresholds: proposedSettings.roomUnlocks.thresholds,
    });
    return {
      readerId: reader.readerId,
      displayName: reader.displayName,
      lifetimePoints: reader.lifetimePoints,
      existingEntitlements: reader.existingGrantedOrdinals.length,
      newlyGrantedOrdinals: newGrants.map((g) => g.milestoneOrdinal),
      revokedEntitlements: 0,
    };
  });

  return {
    wordBandChanges,
    difficultyChanges,
    priceChanges,
    thresholdChanges,
    readerImpacts,
  };
}
