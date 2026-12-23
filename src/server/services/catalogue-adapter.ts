import {
  ALL_CATALOGUE_ITEMS,
  CATALOGUE_BY_ID,
  getStarterLayoutForRoom as getArtStarterLayout,
  getStarterOwnedItemsForRoom as getArtStarterOwnedItems,
} from '@/artwork/catalogue';
import { ROOM_ART_BY_ID } from '@/artwork/registry';
import type {
  CatalogueItem,
  DesignCollection,
  PriceTier,
  RoomId,
  RoomSlotSpec,
  ShopCategory,
  SlotType,
} from '@/artwork/types';
import { ROOM_DEFINITIONS } from '@/config/balance';
import {
  PROTECTED_LIVING_ROOM_SLOT_ID,
  type CatalogueItemSpec,
  type SlotCompatibilitySpec,
} from '@/domain';

/**
 * Bridges canonical artwork definitions from `@/artwork/registry` & `@/artwork/catalogue`
 * to domain/shop services, with a deterministic fallback only for any room whose
 * module is not yet registered in `ROOM_ART_BY_ID`.
 */

interface FallbackPairDef {
  position: string;
  slotType: SlotType;
  category: ShopCategory;
  aId: string;
  aName: string;
  bId: string;
  bName: string;
  aStarter: boolean;
  aTier: PriceTier;
  bTier: PriceTier;
  crossRoom?: boolean;
  collectionsA: DesignCollection[];
  collectionsB: DesignCollection[];
}

const FALLBACK_ROOM_PAIRS: Partial<Record<RoomId, readonly FallbackPairDef[]>> = {
  kitchen: [
    { position: 'cooker', slotType: 'feature', category: 'special-room-features', aId: 'kitchen-cooker-a', aName: 'Cream range', bId: 'kitchen-cooker-b', bName: 'Cherry range', aStarter: true, aTier: 'Standard', bTier: 'Special', collectionsA: ['English Country Cottage'], collectionsB: ['Strawberry Garden'] },
    { position: 'hob', slotType: 'tabletop', category: 'small-decorations', aId: 'kitchen-hob-a', aName: 'Copper kettle', bId: 'kitchen-hob-b', bName: 'Cherry teapot', aStarter: true, aTier: 'Standard', bTier: 'Standard', collectionsA: ['English Country Cottage'], collectionsB: ['Strawberry Garden'] },
    { position: 'island', slotType: 'accessory', category: 'small-decorations', aId: 'kitchen-island-a', aName: 'Lemon bowl', bId: 'kitchen-island-b', bName: 'Lattice pie', aStarter: true, aTier: 'Standard', bTier: 'Standard', collectionsA: ['English Country Cottage'], collectionsB: ['Candy Kingdom'] },
  ],
  'potion-kitchen': [
    { position: 'vessel', slotType: 'feature', category: 'special-room-features', aId: 'potion-kitchen-vessel-a', aName: 'Midnight cauldron', bId: 'potion-kitchen-vessel-b', bName: 'Copper sun cauldron', aStarter: true, aTier: 'Standard', bTier: 'Luxury', collectionsA: ['Enchanted Castle'], collectionsB: ['Fairy Garden'] },
    { position: 'bottle', slotType: 'tabletop', category: 'small-decorations', aId: 'potion-kitchen-bottle-a', aName: 'Green crystal flask', bId: 'potion-kitchen-bottle-b', bName: 'Amber flask', aStarter: true, aTier: 'Standard', bTier: 'Special', collectionsA: ['Fairy Garden'], collectionsB: ['Enchanted Castle'] },
    { position: 'pendant', slotType: 'lamp', category: 'lamps', aId: 'potion-kitchen-pendant-a', aName: 'Star pendant', bId: 'potion-kitchen-pendant-b', bName: 'Bee lantern', aStarter: true, aTier: 'Standard', bTier: 'Special', crossRoom: true, collectionsA: ['Moon and Stars'], collectionsB: ['Fairy Garden'] },
  ],
  'art-studio': [
    { position: 'workstation', slotType: 'feature', category: 'special-room-features', aId: 'art-studio-workstation-a', aName: 'Landscape easel', bId: 'art-studio-workstation-b', bName: 'Printing press table', aStarter: true, aTier: 'Standard', bTier: 'Special', collectionsA: ['Rainbow Dreams'], collectionsB: ['English Country Cottage'] },
    { position: 'tools', slotType: 'tabletop', category: 'small-decorations', aId: 'art-studio-tools-a', aName: 'Oval palette', bId: 'art-studio-tools-b', bName: 'Roller and tray', aStarter: true, aTier: 'Standard', bTier: 'Standard', collectionsA: ['Rainbow Dreams'], collectionsB: ['English Country Cottage'] },
    { position: 'pot', slotType: 'plant', category: 'plants', aId: 'art-studio-pot-a', aName: 'Sunflower jug', bId: 'art-studio-pot-b', bName: 'Brush pot', aStarter: true, aTier: 'Standard', bTier: 'Standard', crossRoom: true, collectionsA: ['Rainbow Dreams'], collectionsB: ['Woodland Friends'] },
  ],
  conservatory: [
    { position: 'seat', slotType: 'seat', category: 'furniture', aId: 'conservatory-seat-a', aName: 'Wicker chair', bId: 'conservatory-seat-b', bName: 'Cane loveseat', aStarter: true, aTier: 'Standard', bTier: 'Special', collectionsA: ['English Country Cottage'], collectionsB: ['Fairy Garden'] },
    { position: 'planter', slotType: 'plant', category: 'plants', aId: 'conservatory-planter-a', aName: 'Orange tree', bId: 'conservatory-planter-b', bName: 'Potted fern', aStarter: true, aTier: 'Standard', bTier: 'Special', crossRoom: true, collectionsA: ['Strawberry Garden'], collectionsB: ['Woodland Friends'] },
    { position: 'garden-display', slotType: 'plant', category: 'plants', aId: 'conservatory-garden-display-a', aName: 'Plant stand', bId: 'conservatory-garden-display-b', bName: 'Hanging basket', aStarter: true, aTier: 'Standard', bTier: 'Luxury', crossRoom: true, collectionsA: ['English Country Cottage'], collectionsB: ['Fairy Garden'] },
  ],
  observatory: [
    { position: 'scope', slotType: 'feature', category: 'special-room-features', aId: 'observatory-scope-a', aName: 'Brass telescope', bId: 'observatory-scope-b', bName: 'Verdigris telescope', aStarter: true, aTier: 'Standard', bTier: 'Luxury', collectionsA: ['Moon and Stars'], collectionsB: ['Enchanted Castle'] },
    { position: 'desk', slotType: 'tabletop', category: 'furniture', aId: 'observatory-desk-a', aName: 'Celestial globe', bId: 'observatory-desk-b', bName: 'Brass orrery', aStarter: true, aTier: 'Standard', bTier: 'Luxury', collectionsA: ['Moon and Stars'], collectionsB: ['Enchanted Castle'] },
    { position: 'light', slotType: 'lamp', category: 'lamps', aId: 'observatory-light-a', aName: 'Gold lantern', bId: 'observatory-light-b', bName: 'Moon crystal', aStarter: true, aTier: 'Standard', bTier: 'Special', crossRoom: true, collectionsA: ['Moon and Stars'], collectionsB: ['Enchanted Castle'] },
  ],
  'rooftop-garden': [
    { position: 'seating', slotType: 'seat', category: 'furniture', aId: 'rooftop-garden-seating-a', aName: 'Bistro set', bId: 'rooftop-garden-seating-b', bName: 'Striped swing', aStarter: true, aTier: 'Standard', bTier: 'Special', collectionsA: ['Strawberry Garden'], collectionsB: ['Candy Kingdom'] },
    { position: 'accessory', slotType: 'tabletop', category: 'small-decorations', aId: 'rooftop-garden-accessory-a', aName: 'Tea set', bId: 'rooftop-garden-accessory-b', bName: 'Picnic basket', aStarter: true, aTier: 'Standard', bTier: 'Standard', collectionsA: ['English Country Cottage'], collectionsB: ['Strawberry Garden'] },
    { position: 'pot', slotType: 'plant', category: 'plants', aId: 'rooftop-garden-pot-a', aName: 'Rose pot', bId: 'rooftop-garden-pot-b', bName: 'Lavender tub', aStarter: true, aTier: 'Standard', bTier: 'Standard', crossRoom: true, collectionsA: ['Strawberry Garden'], collectionsB: ['Fairy Garden'] },
  ],
};

function buildFallbackItemsForUnregisteredRooms(): CatalogueItem[] {
  const extras: CatalogueItem[] = [];
  for (const room of ROOM_DEFINITIONS) {
    if (ROOM_ART_BY_ID[room.id]) continue;
    const pairs = FALLBACK_ROOM_PAIRS[room.id] ?? [];
    let order = 1;
    for (const pair of pairs) {
      if (!CATALOGUE_BY_ID[pair.aId]) {
        extras.push({
          id: pair.aId,
          assetId: pair.aId,
          name: pair.aName,
          ariaLabel: pair.aName,
          category: pair.category,
          tier: pair.aTier,
          slotType: pair.slotType,
          nativeRoomId: room.id,
          nativeSlotId: pair.position,
          crossRoomCompatible: Boolean(pair.crossRoom),
          starter: pair.aStarter,
          freeStarterAlt: false,
          collections: pair.collectionsA,
          family: room.family,
          stripOrder: order as 1 | 2 | 3 | 4 | 5 | 6,
        });
      }
      order++;
      if (!CATALOGUE_BY_ID[pair.bId]) {
        extras.push({
          id: pair.bId,
          assetId: pair.bId,
          name: pair.bName,
          ariaLabel: pair.bName,
          category: pair.category,
          tier: pair.bTier,
          slotType: pair.slotType,
          nativeRoomId: room.id,
          nativeSlotId: pair.position,
          crossRoomCompatible: Boolean(pair.crossRoom),
          starter: false,
          freeStarterAlt: false,
          collections: pair.collectionsB,
          family: room.family,
          stripOrder: order as 1 | 2 | 3 | 4 | 5 | 6,
        });
      }
      order++;
    }
  }
  return extras;
}

function buildFallbackRoomSlots(roomId: RoomId): RoomSlotSpec[] {
  const pairs = FALLBACK_ROOM_PAIRS[roomId] ?? [];
  const slots: RoomSlotSpec[] = [
    {
      slotId: 'wallpaper',
      label: 'Wallpaper',
      slotType: 'wallpaper',
      x: 64,
      y: 60,
      width: 872,
      height: 560,
      zIndex: 10,
      editable: true,
      acceptsSharedTypes: ['wallpaper'],
    },
    {
      slotId: 'flooring',
      label: 'Floor',
      slotType: 'floor',
      x: 64,
      y: 620,
      width: 872,
      height: 124,
      zIndex: 15,
      editable: true,
      acceptsSharedTypes: ['floor'],
    },
    {
      slotId: 'wall-art',
      label: 'Picture',
      slotType: 'wall-art',
      x: 340,
      y: 160,
      width: 180,
      height: 180,
      zIndex: 30,
      editable: true,
      acceptsSharedTypes: ['wall-art'],
    },
  ];

  if (roomId !== 'secret-garden' && roomId !== 'rooftop-garden') {
    slots.push({
      slotId: 'rug',
      label: 'Rug',
      slotType: 'rug',
      x: 250,
      y: 590,
      width: 500,
      height: 160,
      zIndex: 40,
      editable: true,
      acceptsSharedTypes: ['rug'],
    });
  }

  for (const pair of pairs) {
    slots.push({
      slotId: pair.position,
      label: pair.position.replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase()),
      slotType: pair.slotType,
      x: 200,
      y: 300,
      width: 300,
      height: 300,
      zIndex: pair.slotType === 'rug' ? 40 : 50,
      editable: true,
      acceptsSharedTypes: [pair.slotType],
    });
  }

  return slots;
}

export function getAllCatalogueItems(): CatalogueItem[] {
  return [...ALL_CATALOGUE_ITEMS, ...buildFallbackItemsForUnregisteredRooms()];
}

export function getCatalogueItemById(itemId: string): CatalogueItem | null {
  if (CATALOGUE_BY_ID[itemId]) {
    return CATALOGUE_BY_ID[itemId];
  }
  return buildFallbackItemsForUnregisteredRooms().find((i) => i.id === itemId) ?? null;
}

export function getRoomSlotsForRoom(roomId: RoomId): RoomSlotSpec[] {
  const registered = ROOM_ART_BY_ID[roomId];
  if (registered) {
    return [...registered.slots];
  }
  return buildFallbackRoomSlots(roomId);
}

export function getStarterLayoutForRoom(roomId: RoomId): Record<string, string> {
  if (ROOM_ART_BY_ID[roomId]) {
    return getArtStarterLayout(roomId);
  }
  const pairs = FALLBACK_ROOM_PAIRS[roomId] ?? [];
  const layout: Record<string, string> = {
    wallpaper: 'detail-wall-strawberries',
    flooring: 'detail-oak-floor',
    'wall-art': 'detail-frame-botanical',
  };
  for (const pair of pairs) {
    if (pair.aStarter) {
      layout[pair.position] = pair.aId;
    }
  }
  return layout;
}

export function getStarterOwnedItemIdsForRoom(roomId: RoomId): string[] {
  if (ROOM_ART_BY_ID[roomId]) {
    return getArtStarterOwnedItems(roomId);
  }
  const owned = new Set<string>(Object.values(getStarterLayoutForRoom(roomId)));
  return Array.from(owned);
}

export function toDomainSlotSpec(slot: RoomSlotSpec): SlotCompatibilitySpec {
  return {
    slotId: slot.slotId,
    slotType: slot.slotType,
    editable: slot.editable,
    protected: slot.protected || slot.slotId === PROTECTED_LIVING_ROOM_SLOT_ID,
    acceptsSharedTypes: slot.acceptsSharedTypes,
  };
}

export function toDomainCatalogueItemSpec(item: CatalogueItem): CatalogueItemSpec {
  return {
    itemId: item.id,
    roomId: item.nativeRoomId,
    slotId: item.nativeSlotId,
    slotType: item.slotType,
    category: item.category,
    tier: item.tier,
    isFreeStarter: item.starter || item.freeStarterAlt,
    crossRoomCompatible: item.crossRoomCompatible,
  };
}

/**
 * Resolves a slot within a room, tolerating legacy alias "floor" <-> "flooring" cleanly.
 */
export function findRoomSlot(roomId: RoomId, slotId: string): RoomSlotSpec | null {
  const slots = getRoomSlotsForRoom(roomId);
  const direct = slots.find((s) => s.slotId === slotId);
  if (direct) return direct;
  if (slotId === 'flooring') {
    return slots.find((s) => s.slotId === 'floor') ?? null;
  }
  if (slotId === 'floor') {
    return slots.find((s) => s.slotId === 'flooring') ?? null;
  }
  return null;
}
