import type {
  CatalogueItem,
  DesignCollection,
  PriceTier,
  RoomId,
  RoomSlotSpec,
  ShopCategory,
  SlotType,
  TreasureId,
} from './types';
import { DESIGN_COLLECTIONS, PRICE_TIERS, SHOP_CATEGORIES } from './types';
import { ROOM_ART_BY_ID, ROOM_ART_DEFINITIONS, SVG_ASSET_BY_ID } from './registry';
import { sharedShopItems } from './shared/detail';

export interface TreasureDisplayMeta {
  treasureId: TreasureId;
  name: string;
  assetId: string;
  achievementSummary: string;
  compatibleSlotTypes: readonly SlotType[];
  defaultRoomId: RoomId;
  defaultSlotId: string;
}

export const TREASURE_DISPLAY_LIST: readonly TreasureDisplayMeta[] = [
  {
    treasureId: 'golden-bookmark',
    name: 'Golden Bookmark',
    assetId: 'awards-golden-bookmark',
    achievementSummary: 'First finished book',
    compatibleSlotTypes: ['bookshelf', 'tabletop', 'wall-art'],
    defaultRoomId: 'living-room',
    defaultSlotId: 'bookshelf',
  },
  {
    treasureId: 'reading-trophy',
    name: 'Reading Trophy',
    assetId: 'awards-trophy',
    achievementSummary: '10 distinct finished works',
    compatibleSlotTypes: ['tabletop', 'side-light', 'plant', 'accessory'],
    defaultRoomId: 'living-room',
    defaultSlotId: 'side-light',
  },
  {
    treasureId: 'reading-chair',
    name: 'Reading Chair',
    assetId: 'awards-chair',
    achievementSummary: '10,000 known words read',
    compatibleSlotTypes: ['seat'],
    defaultRoomId: 'living-room',
    defaultSlotId: 'seat',
  },
  {
    treasureId: 'grandfather-clock',
    name: 'Grandfather Clock',
    assetId: 'awards-clock',
    achievementSummary: '100,000 known words read',
    compatibleSlotTypes: ['furniture', 'feature', 'plant'],
    defaultRoomId: 'enchanted-library',
    defaultSlotId: 'plant',
  },
  {
    treasureId: 'authors-writing-desk',
    name: "Author's Writing Desk",
    assetId: 'awards-writing-desk',
    achievementSummary: '5 distinct books by one author',
    compatibleSlotTypes: ['furniture', 'tabletop'],
    defaultRoomId: 'reading-room',
    defaultSlotId: 'tabletop',
  },
  {
    treasureId: 'special-bookcase',
    name: 'Special Bookcase',
    assetId: 'awards-special-bookcase',
    achievementSummary: 'Complete one defined series',
    compatibleSlotTypes: ['furniture', 'feature', 'plant'],
    defaultRoomId: 'enchanted-library',
    defaultSlotId: 'lectern',
  },
  {
    treasureId: 'golden-library-collection',
    name: 'Golden Library Collection',
    assetId: 'awards-golden-library',
    achievementSummary: '100 distinct finished works',
    compatibleSlotTypes: ['tabletop', 'feature', 'furniture'],
    defaultRoomId: 'enchanted-library',
    defaultSlotId: 'book',
  },
  {
    treasureId: 'luxury-furniture-collection',
    name: 'Luxury Furniture Collection',
    assetId: 'awards-luxury-set',
    achievementSummary: '1,000,000 known words read',
    compatibleSlotTypes: ['seat', 'furniture', 'feature'],
    defaultRoomId: 'living-room',
    defaultSlotId: 'seat',
  },
];

export const TREASURE_DISPLAY_BY_ID: Readonly<Record<TreasureId, TreasureDisplayMeta>> = Object.fromEntries(
  TREASURE_DISPLAY_LIST.map((t) => [t.treasureId, t]),
) as Record<TreasureId, TreasureDisplayMeta>;

export function getTreasureAssetId(treasureId: TreasureId): string {
  return TREASURE_DISPLAY_BY_ID[treasureId].assetId;
}

function buildCatalogueItems(): CatalogueItem[] {
  const byId = new Map<string, CatalogueItem>();

  // 1. Cross-room shared shop items (wallpapers, floors, frames, curtains, plants, rugs, lamps, luxury items)
  for (const spec of sharedShopItems) {
    byId.set(spec.asset.id, {
      id: spec.asset.id,
      assetId: spec.asset.id,
      name: spec.asset.name,
      ariaLabel: spec.asset.ariaLabel,
      category: spec.category,
      tier: spec.tier,
      slotType: spec.slotType,
      nativeRoomId: spec.starter || spec.freeStarterAlt ? 'living-room' : null,
      nativeSlotId: null,
      crossRoomCompatible: spec.crossRoomCompatible,
      starter: spec.starter,
      freeStarterAlt: spec.freeStarterAlt,
      collections: [...spec.collections],
    });
  }

  // 2. Room-authored items from every registered room module
  for (const room of ROOM_ART_DEFINITIONS) {
    for (const meta of room.catalogueItems) {
      const asset = SVG_ASSET_BY_ID[meta.assetId];
      if (!asset) continue;
      if (byId.has(meta.assetId)) continue;
      byId.set(meta.assetId, {
        id: meta.assetId,
        assetId: meta.assetId,
        name: asset.name,
        ariaLabel: asset.ariaLabel,
        category: meta.category,
        tier: meta.tier,
        slotType: meta.slotType,
        nativeRoomId: room.roomId,
        nativeSlotId: meta.slotId,
        crossRoomCompatible: Boolean(meta.crossRoomCompatible),
        starter: meta.starter,
        freeStarterAlt: Boolean(meta.freeStarterAlt),
        collections: [...meta.collections],
        family: room.family,
        stripOrder: meta.stripOrder,
      });
    }
  }

  return Array.from(byId.values());
}

export const ALL_CATALOGUE_ITEMS: readonly CatalogueItem[] = buildCatalogueItems();

export const CATALOGUE_BY_ID: Readonly<Record<string, CatalogueItem>> = Object.fromEntries(
  ALL_CATALOGUE_ITEMS.map((item) => [item.id, item]),
);

export function getCatalogueItem(itemId: string): CatalogueItem | undefined {
  return CATALOGUE_BY_ID[itemId];
}

export function getRoomSlots(roomId: RoomId): readonly RoomSlotSpec[] {
  return ROOM_ART_BY_ID[roomId]?.slots ?? [];
}

export function getRoomSlot(roomId: RoomId, slotId: string): RoomSlotSpec | undefined {
  return ROOM_ART_BY_ID[roomId]?.slots.find((s) => s.slotId === slotId);
}

/**
 * Checks whether a catalogue item is valid for placement in `(roomId, slotId)`.
 * Enforces:
 * - Protected or non-editable slots (e.g. Living Room working bookshelf) cannot be overwritten.
 * - Room-native items match their native room & slot (or compatible shared slotTypes when crossRoomCompatible).
 * - Cross-room shared items match the slot's `slotType` or `acceptsSharedTypes`.
 */
export function isItemCompatibleWithSlot(roomId: RoomId, slotId: string, itemId: string): boolean {
  const slot = getRoomSlot(roomId, slotId);
  if (!slot || !slot.editable || slot.protected) {
    return false;
  }
  const item = CATALOGUE_BY_ID[itemId];
  if (!item) {
    return false;
  }

  // Direct native match for this exact room + slot
  if (item.nativeRoomId === roomId && item.nativeSlotId === slotId) {
    return true;
  }

  const allowedTypes = new Set<SlotType>([slot.slotType, ...(slot.acceptsSharedTypes ?? [])]);

  // Same-room secondary match (e.g. placing a room's lantern in that room's corner slot)
  if (item.nativeRoomId === roomId && allowedTypes.has(item.slotType)) {
    return true;
  }

  // Cross-room shared compatibility
  if (item.crossRoomCompatible && allowedTypes.has(item.slotType)) {
    return true;
  }

  return false;
}

/**
 * Lists all catalogue items equippable in `(roomId, slotId)`, with room-native items sorted first.
 */
export function getCompatibleItemsForSlot(roomId: RoomId, slotId: string): CatalogueItem[] {
  const compatible = ALL_CATALOGUE_ITEMS.filter((item) =>
    isItemCompatibleWithSlot(roomId, slotId, item.id),
  );
  return compatible.sort((a, b) => {
    const aNative = a.nativeRoomId === roomId ? 0 : 1;
    const bNative = b.nativeRoomId === roomId ? 0 : 1;
    if (aNative !== bNative) return aNative - bNative;
    const aOrder = a.stripOrder ?? 99;
    const bOrder = b.stripOrder ?? 99;
    if (aOrder !== bOrder) return aOrder - bOrder;
    return a.name.localeCompare(b.name);
  });
}

/**
 * Returns every starter & freeStarterAlt item ID granted free when a reader unlocks `roomId`.
 */
export function getStarterOwnedItemsForRoom(roomId: RoomId): string[] {
  const room = ROOM_ART_BY_ID[roomId];
  if (!room) return [];

  const owned = new Set<string>();

  // Items equipped in starterLayout are always granted owned
  for (const assetId of Object.values(room.starterLayout)) {
    owned.add(assetId);
  }

  // Room-declared starters & free starter alternatives
  for (const meta of room.catalogueItems) {
    if (meta.starter || meta.freeStarterAlt) {
      owned.add(meta.assetId);
    }
  }

  // Living Room includes shared starter alternatives (star wallpaper, pale floor, moon frame)
  if (roomId === 'living-room') {
    for (const item of ALL_CATALOGUE_ITEMS) {
      if (item.nativeRoomId === 'living-room' && (item.starter || item.freeStarterAlt)) {
        owned.add(item.id);
      }
    }
  }

  return Array.from(owned);
}

export function getStarterLayoutForRoom(roomId: RoomId): Record<string, string> {
  const room = ROOM_ART_BY_ID[roomId];
  return room ? { ...room.starterLayout } : {};
}

export function getRoomLookLayout(roomId: RoomId, look: 'a' | 'b'): Record<string, string> {
  const room = ROOM_ART_BY_ID[roomId];
  if (!room) return {};
  return look === 'a' ? { ...room.lookA } : { ...room.lookB };
}

export function getCatalogueItemsByCollection(collection: DesignCollection): CatalogueItem[] {
  return ALL_CATALOGUE_ITEMS.filter((item) => item.collections.includes(collection));
}

export function getCategoryTierCoverage(): {
  missingCategoryTiers: Array<{ category: ShopCategory; tier: PriceTier }>;
  missingCollections: DesignCollection[];
} {
  const missingCategoryTiers: Array<{ category: ShopCategory; tier: PriceTier }> = [];
  for (const category of SHOP_CATEGORIES) {
    for (const tier of PRICE_TIERS) {
      const hasAny = ALL_CATALOGUE_ITEMS.some((i) => i.category === category && i.tier === tier);
      if (!hasAny) {
        missingCategoryTiers.push({ category, tier });
      }
    }
  }
  const missingCollections = DESIGN_COLLECTIONS.filter(
    (col) => !ALL_CATALOGUE_ITEMS.some((i) => i.collections.includes(col)),
  );
  return { missingCategoryTiers, missingCollections };
}
