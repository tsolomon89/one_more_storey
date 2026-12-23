/**
 * Core artwork, room composition, and catalogue contract types for One More Storey.
 * Shared across art authors, the room/house SVG renderer, domain services, and art QA scripts.
 */

export const ROOM_VIEWBOX = '0 0 1000 800' as const;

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

export type RoomFamily = 'Traditional' | 'Magical' | 'Creative';

export type RoomColumn = 'Left' | 'Centre' | 'Right';

export type StoreyNumber = 1 | 2 | 3 | 4 | 5;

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

export const PRICE_TIERS = ['Standard', 'Special', 'Luxury'] as const;

export type PriceTier = (typeof PRICE_TIERS)[number];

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

export type SlotType =
  | 'wallpaper'
  | 'floor'
  | 'rug'
  | 'wall-art'
  | 'curtain'
  | 'lamp'
  | 'side-light'
  | 'seat'
  | 'bed'
  | 'linen'
  | 'tabletop'
  | 'plant'
  | 'furniture'
  | 'feature'
  | 'cushion'
  | 'accessory'
  | 'bookshelf'
  | 'treasure'
  | 'ambient';

export type AssetGroup =
  | 'room-shell'
  | 'room-pair'
  | 'room-support'
  | 'architecture'
  | 'interface'
  | 'library'
  | 'awards'
  | 'detail';

export interface SvgAssetDef {
  /** Stable lowercase-dashed export and runtime identifier. */
  id: string;
  /** Human-readable plain English name. */
  name: string;
  /** Accessible description for screen readers. */
  ariaLabel: string;
  /** SVG viewBox coordinate space, e.g. "0 0 1000 800" or "0 0 400 400". */
  viewBox: string;
  /**
   * Inner SVG markup (excluding outer <svg>).
   * Every gradient, clipPath, pattern, or mask ID MUST be prefixed with `{{id}}`,
   * e.g. `id="{{id}}-grad-main"` and `fill="url(#{{id}}-grad-main)"`, so multiple
   * mounted instances never suffer SVG ID collisions.
   */
  body: string;
  /** Semantic ground-contact or mount point in local viewBox coordinates. */
  anchor?: { x: number; y: number };
  /** Optional key selecting an alternate sub-anchor on its RoomSlotSpec (e.g. "ground" vs "ceiling"). */
  subAnchorKey?: string;
  /** Optional tighter viewBox for shop thumbnails when full viewBox has generous clearance. */
  thumbnailViewBox?: string;
  /** Logical group for export manifests and audits. */
  group?: AssetGroup;
}

export interface RoomSlotSubAnchor {
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex?: number;
}

export interface RoomSlotSpec {
  /** Unique slot identifier within the room (e.g. "seat", "side-light", "rug", "wallpaper", "floor"). */
  slotId: string;
  /** Plain UK English label shown in the decorator picker and accessible controls. */
  label: string;
  /** Primary semantic slot type for item compatibility. */
  slotType: SlotType;
  /** Bounding box in the 1000x800 room viewBox. */
  x: number;
  y: number;
  width: number;
  height: number;
  /** Strict render stacking order inside RoomScene. */
  zIndex: number;
  /** Alternate placement boxes for items whose mount differs (e.g. floor stand vs hanging basket). */
  subAnchors?: Record<string, RoomSlotSubAnchor>;
  /** Whether the player can select and swap items in this slot. */
  editable: boolean;
  /** True for non-removable interactive zones such as the Living Room working bookshelf. */
  protected?: boolean;
  /** Additional shared SlotTypes accepted in this position (for cross-room decorating). */
  acceptsSharedTypes?: SlotType[];
  /** Optional explicit position for the "+" decorator hotspot button in 1000x800 coordinates. */
  hotspot?: { x: number; y: number };
}

export interface RoomCatalogueItemMeta {
  assetId: string;
  slotId: string;
  slotType: SlotType;
  category: ShopCategory;
  tier: PriceTier;
  starter: boolean;
  freeStarterAlt?: boolean;
  collections: DesignCollection[];
  crossRoomCompatible?: boolean;
  /** Position in the 6-item cutout reference strip (1..6) for room pair items. */
  stripOrder?: 1 | 2 | 3 | 4 | 5 | 6;
}

export interface RoomArtDefinition {
  roomId: RoomId;
  name: string;
  storey: StoreyNumber;
  column: RoomColumn;
  family: RoomFamily;
  lookNames: [string, string];
  /** Primary architectural shell (wall backing/openings/fixed trim). */
  shell: SvgAssetDef;
  /** Optional foreground carved honey-oak frame/arch drawn above interior items. */
  shellOverlay?: SvgAssetDef;
  /** Supporting room-specific finishes, curtains, backdrops, shelves, cats, glows, rugs, etc. */
  supportingAssets: SvgAssetDef[];
  /** The 6 canonical pair cutouts (3 pairs × A/B) matching contracts/art.json. */
  pairAssets: [
    SvgAssetDef,
    SvgAssetDef,
    SvgAssetDef,
    SvgAssetDef,
    SvgAssetDef,
    SvgAssetDef,
  ];
  /** Ordered slot geometry for rendering and decorating. */
  slots: RoomSlotSpec[];
  /** Shop/starter catalogue entries for this room's selectable items. */
  catalogueItems: RoomCatalogueItemMeta[];
  /** Complete slotId -> assetId mapping reproducing Look A (left plate). */
  lookA: Record<string, string>;
  /** Complete slotId -> assetId mapping reproducing Look B (right plate). */
  lookB: Record<string, string>;
  /** Default slotId -> assetId layout when the reader first opens this room. */
  starterLayout: Record<string, string>;
}

export interface CatalogueItem {
  /** Stable catalogue item ID (matches assetId for equippable items). */
  id: string;
  assetId: string;
  name: string;
  ariaLabel: string;
  category: ShopCategory;
  tier: PriceTier;
  slotType: SlotType;
  nativeRoomId: RoomId | null;
  nativeSlotId: string | null;
  crossRoomCompatible: boolean;
  starter: boolean;
  freeStarterAlt: boolean;
  collections: DesignCollection[];
  family?: RoomFamily;
  stripOrder?: 1 | 2 | 3 | 4 | 5 | 6;
  isTreasure?: boolean;
  treasureId?: TreasureId;
}

export interface ArtManifestEntry {
  id: string;
  name: string;
  ariaLabel: string;
  viewBox: string;
  group: AssetGroup;
  roomId: RoomId | null;
  sourceFile: string;
  exportFile: string;
  requiredByContract: boolean;
}
