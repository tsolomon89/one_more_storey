import type { AssetGroup, RoomArtDefinition, RoomId, SvgAssetDef } from './types';
import { HOUSE_BAY_RECTS, architectureAssets } from './shared/architecture';
import { interfaceAssets } from './shared/interface';
import { libraryAssets } from './shared/library';
import { awardAssets } from './shared/awards';
import { detailAssets } from './shared/detail';
import { livingRoomArt } from './rooms/living-room';
import { enchantedLibraryArt } from './rooms/enchanted-library';
import { readingRoomArt } from './rooms/reading-room';
import { bedroomArt } from './rooms/bedroom';
import { cloudBedroomArt } from './rooms/cloud-bedroom';
import { dreamBedroomArt } from './rooms/dream-bedroom';
import { kitchenArt } from './rooms/kitchen';
import { potionKitchenArt } from './rooms/potion-kitchen';
import { artStudioArt } from './rooms/art-studio';
import { playroomArt } from './rooms/playroom';
import { secretGardenArt } from './rooms/secret-garden';
import { musicRoomArt } from './rooms/music-room';
import { conservatoryArt } from './rooms/conservatory';
import { observatoryArt } from './rooms/observatory';
import { rooftopGardenArt } from './rooms/rooftop-garden';

export { HOUSE_BAY_RECTS };

/**
 * All shared non-room SVG assets grouped by their source module.
 */
export const SHARED_ASSET_GROUPS: ReadonlyArray<{
  sourceFile: string;
  group: AssetGroup;
  assets: readonly SvgAssetDef[];
}> = [
  { sourceFile: 'src/artwork/shared/architecture.ts', group: 'architecture', assets: architectureAssets },
  { sourceFile: 'src/artwork/shared/interface.ts', group: 'interface', assets: interfaceAssets },
  { sourceFile: 'src/artwork/shared/library.ts', group: 'library', assets: libraryAssets },
  { sourceFile: 'src/artwork/shared/awards.ts', group: 'awards', assets: awardAssets },
  { sourceFile: 'src/artwork/shared/detail.ts', group: 'detail', assets: detailAssets },
];

export const SHARED_SVG_ASSETS: readonly SvgAssetDef[] = SHARED_ASSET_GROUPS.flatMap((g) => g.assets);

/**
 * All 15 registered room art definitions across Storeys 1-5 in ground-up order.
 */
export const ROOM_ART_DEFINITIONS: readonly RoomArtDefinition[] = [
  livingRoomArt,
  enchantedLibraryArt,
  readingRoomArt,
  bedroomArt,
  cloudBedroomArt,
  dreamBedroomArt,
  kitchenArt,
  potionKitchenArt,
  artStudioArt,
  playroomArt,
  secretGardenArt,
  musicRoomArt,
  conservatoryArt,
  observatoryArt,
  rooftopGardenArt,
];

export const ROOM_ART_BY_ID: Readonly<Record<RoomId, RoomArtDefinition>> = Object.fromEntries(
  ROOM_ART_DEFINITIONS.map((room) => [room.roomId, room]),
) as Record<RoomId, RoomArtDefinition>;

export interface RegisteredAssetRecord {
  asset: SvgAssetDef;
  sourceFile: string;
  group: AssetGroup;
  roomId: RoomId | null;
}

function buildRegistryIndex(): {
  records: RegisteredAssetRecord[];
  byId: Record<string, RegisteredAssetRecord>;
} {
  const records: RegisteredAssetRecord[] = [];
  const byId: Record<string, RegisteredAssetRecord> = {};

  const add = (asset: SvgAssetDef, sourceFile: string, fallbackGroup: AssetGroup, roomId: RoomId | null) => {
    if (byId[asset.id]) {
      return;
    }
    const rec: RegisteredAssetRecord = {
      asset,
      sourceFile,
      group: asset.group ?? fallbackGroup,
      roomId,
    };
    byId[asset.id] = rec;
    records.push(rec);
  };

  for (const grp of SHARED_ASSET_GROUPS) {
    for (const asset of grp.assets) {
      add(asset, grp.sourceFile, grp.group, null);
    }
  }

  for (const room of ROOM_ART_DEFINITIONS) {
    const sourceFile = `src/artwork/rooms/${room.roomId}.ts`;
    add(room.shell, sourceFile, 'room-shell', room.roomId);
    if (room.shellOverlay) {
      add(room.shellOverlay, sourceFile, 'room-support', room.roomId);
    }
    for (const pair of room.pairAssets) {
      add(pair, sourceFile, 'room-pair', room.roomId);
    }
    for (const support of room.supportingAssets) {
      add(support, sourceFile, 'room-support', room.roomId);
    }
  }

  return { records, byId };
}

const REGISTRY_INDEX = buildRegistryIndex();

export const REGISTERED_ASSET_RECORDS: readonly RegisteredAssetRecord[] = REGISTRY_INDEX.records;
export const ALL_SVG_ASSETS: readonly SvgAssetDef[] = REGISTRY_INDEX.records.map((r) => r.asset);
export const SVG_ASSET_BY_ID: Readonly<Record<string, SvgAssetDef>> = Object.fromEntries(
  REGISTRY_INDEX.records.map((r) => [r.asset.id, r.asset]),
);

export function getSvgAsset(id: string): SvgAssetDef | undefined {
  return SVG_ASSET_BY_ID[id];
}

export function getRegisteredAssetRecord(id: string): RegisteredAssetRecord | undefined {
  return REGISTRY_INDEX.byId[id];
}

export function getRoomArt(roomId: RoomId): RoomArtDefinition | undefined {
  return ROOM_ART_BY_ID[roomId];
}

export function getAllRoomArt(): readonly RoomArtDefinition[] {
  return ROOM_ART_DEFINITIONS;
}

export function getRoomPairStripAssets(roomId: RoomId): readonly SvgAssetDef[] {
  const room = ROOM_ART_BY_ID[roomId];
  return room ? room.pairAssets : [];
}

export function getLockedCurtainAssetIdForRoom(roomId: RoomId): string {
  const room = ROOM_ART_BY_ID[roomId];
  if (!room) {
    if (
      roomId === 'enchanted-library' ||
      roomId === 'cloud-bedroom' ||
      roomId === 'potion-kitchen' ||
      roomId === 'secret-garden' ||
      roomId === 'observatory'
    ) {
      return 'architecture-curtain-emerald';
    }
    if (
      roomId === 'reading-room' ||
      roomId === 'dream-bedroom' ||
      roomId === 'art-studio' ||
      roomId === 'music-room' ||
      roomId === 'rooftop-garden'
    ) {
      return 'architecture-curtain-claret';
    }
    return 'architecture-house-shutters';
  }
  if (room.family === 'Magical') return 'architecture-curtain-emerald';
  if (room.family === 'Creative') return 'architecture-curtain-claret';
  return 'architecture-house-shutters';
}
