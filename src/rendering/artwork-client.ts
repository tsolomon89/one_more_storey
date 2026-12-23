import type { RoomArtDefinition, RoomId, SvgAssetDef } from '@/artwork/types';
import {
  getLockedCurtainAssetIdForRoom,
  getRoomArt,
  getRoomPairStripAssets,
  getSvgAsset,
  ROOM_ART_BY_ID,
} from '@/artwork/registry';

export const ROOMS_BY_ID: Readonly<Partial<Record<RoomId, RoomArtDefinition>>> = ROOM_ART_BY_ID;

export function getClientAssetById(assetId: string): SvgAssetDef | undefined {
  return getSvgAsset(assetId);
}

export function getClientRoomArt(roomId: RoomId): RoomArtDefinition | undefined {
  return getRoomArt(roomId);
}

export { getLockedCurtainAssetIdForRoom, getRoomPairStripAssets };

/**
 * Resolves a local illustrated cover SVG when the book record uses a local asset URL
 * (such as `/api/assets/library-book-willow-wood` for the synthetic test fixture).
 * Never bundles or returns any sprint PNGs.
 */
export function resolveBookCoverSvg(coverUrl: string | null | undefined): SvgAssetDef | null {
  if (!coverUrl) return null;
  const assetMatch = coverUrl.match(/\/api\/assets\/([a-z0-9-]+)/i);
  if (assetMatch && assetMatch[1]) {
    return getSvgAsset(assetMatch[1]) ?? null;
  }
  return getSvgAsset(coverUrl) ?? null;
}
