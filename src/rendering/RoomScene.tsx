'use client';

import React, { useId, useMemo } from 'react';
import {
  ROOM_VIEWBOX,
  type RoomArtDefinition,
  type RoomSlotSpec,
  type SvgAssetDef,
  type TreasureId,
} from '@/artwork/types';
import { NestedSvgAssetLayer } from './SvgAssetView';
import { LivingRoomShelfSvgLayer, type FinishedBookSpine } from './LivingRoomShelf';

export interface DisplayedTreasureItem {
  treasureId: TreasureId;
  assetId: string;
  name: string;
  slotId?: string | null;
}

export interface RoomSceneLayersProps {
  room: RoomArtDefinition;
  getAsset: (assetId: string) => SvgAssetDef | undefined;
  equippedSlots: Readonly<Record<string, string>>;
  previewOverride?: { slotId: string; assetId: string } | null;
  finishedBooks?: readonly FinishedBookSpine[];
  anonymousBookshelf?: boolean;
  displayedTreasures?: readonly DisplayedTreasureItem[];
  /** When true (lookbook reference captures), show the full decorative bookcase spines. */
  useFullLookbookShelf?: boolean;
  /** When true (inside 5-storey HouseCutaway bays), omit each room's outer oak frame overlay to avoid duplicate frames. */
  hideShellOverlay?: boolean;
  /** Salt for unique SVG IDs when multiple copies of the same room are mounted. */
  instanceSalt?: string;
}

interface ResolvedBox {
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
}

function resolveSlotBox(slot: RoomSlotSpec, asset: SvgAssetDef): ResolvedBox {
  if (asset.subAnchorKey && slot.subAnchors && slot.subAnchors[asset.subAnchorKey]) {
    const sub = slot.subAnchors[asset.subAnchorKey]!;
    return {
      x: sub.x,
      y: sub.y,
      width: sub.width,
      height: sub.height,
      zIndex: sub.zIndex ?? slot.zIndex,
    };
  }
  return {
    x: slot.x,
    y: slot.y,
    width: slot.width,
    height: slot.height,
    zIndex: slot.zIndex,
  };
}

/**
 * Pure SVG layer composition inside a `0 0 1000 800` coordinate space.
 * Shared verbatim between full-screen `RoomScene` and miniature rooms inside `HouseCutaway`.
 */
export function RoomSceneLayers({
  room,
  getAsset,
  equippedSlots,
  previewOverride = null,
  finishedBooks = [],
  anonymousBookshelf = false,
  displayedTreasures = [],
  useFullLookbookShelf = false,
  hideShellOverlay = false,
  instanceSalt = '',
}: RoomSceneLayersProps) {
  const rawClipId = useId();
  const interiorClipId = `oms-room-clip-${room.roomId}-${rawClipId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const effectiveSlots = useMemo(() => {
    const merged: Record<string, string> = { ...room.starterLayout, ...equippedSlots };
    if (previewOverride) {
      merged[previewOverride.slotId] = previewOverride.assetId;
    }
    return merged;
  }, [equippedSlots, previewOverride, room.starterLayout]);

  const bookshelfSlot = useMemo(
    () =>
      room.slots.find(
        (s) => s.slotId === 'bookshelf' || s.slotId === 'working-bookshelf' || s.slotType === 'bookshelf',
      ) ?? {
        slotId: 'bookshelf',
        label: 'My bookshelf',
        slotType: 'bookshelf' as const,
        x: 660,
        y: 118,
        width: 274,
        height: 530,
        zIndex: 60,
        editable: false,
        protected: true,
      },
    [room.slots],
  );

  const hasGoldenBookmark = displayedTreasures.some((t) => t.treasureId === 'golden-bookmark');
  const hasSpecialBookcase = displayedTreasures.some((t) => t.treasureId === 'special-bookcase');
  const hasGoldenLibrary = displayedTreasures.some(
    (t) => t.treasureId === 'golden-library-collection',
  );

  const standaloneTreasures = useMemo(
    () =>
      displayedTreasures.filter(
        (t) =>
          t.treasureId !== 'golden-bookmark' &&
          t.treasureId !== 'special-bookcase' &&
          t.treasureId !== 'golden-library-collection',
      ),
    [displayedTreasures],
  );

  const treasureSlot = useMemo(
    () => room.slots.find((s) => s.slotType === 'treasure'),
    [room.slots],
  );

  const orderedLayers = useMemo(() => {
    type RenderItem = {
      key: string;
      zIndex: number;
      order: number;
      node: React.ReactNode;
    };

    const list: RenderItem[] = [];
    let order = 0;

    // 1. Warm interior backing (zIndex 0) filling the full interior clip seamlessly
    list.push({
      key: 'base-backdrop',
      zIndex: 0,
      order: order++,
      node: (
        <g key="base-backdrop" aria-hidden="true">
          <rect x="44" y="48" width="912" height="572" fill="#F4E3C2" />
          <rect x="44" y="620" width="912" height="140" fill="#B98047" />
        </g>
      ),
    });

    // 2. Room architectural shell at zIndex 20 (above wallpaper 10 & floor 15, below interior items 30+)
    list.push({
      key: `shell-${room.shell.id}`,
      zIndex: 20,
      order: order++,
      node: (
        <NestedSvgAssetLayer
          key={`shell-${room.shell.id}`}
          asset={room.shell}
          x={0}
          y={0}
          width={1000}
          height={800}
          preserveAspectRatio="xMidYMid meet"
          instanceSalt={`${instanceSalt}-shell`}
        />
      ),
    });

    // 3. All equipped / previewed room slots
    for (const slot of room.slots) {
      if (slot.slotType === 'bookshelf' && room.roomId === 'living-room') {
        // Protected Living Room bookshelf renders dynamically below
        continue;
      }
      const assetId =
        effectiveSlots[slot.slotId] ??
        (slot.slotId === 'flooring'
          ? effectiveSlots['floor']
          : slot.slotId === 'floor'
            ? effectiveSlots['flooring']
            : undefined);
      if (!assetId) continue;
      const asset = getAsset(assetId);
      if (!asset) continue;

      const box = resolveSlotBox(slot, asset);
      const isFullCanvas =
        box.x === 0 &&
        box.y === 0 &&
        box.width === 1000 &&
        box.height === 800 &&
        asset.viewBox.trim() === ROOM_VIEWBOX;

      const preserveAspectRatio =
        (slot.slotType === 'wallpaper' || slot.slotType === 'floor') && !isFullCanvas
          ? 'xMidYMid slice'
          : 'xMidYMid meet';

      list.push({
        key: `slot-${slot.slotId}-${asset.id}`,
        zIndex: box.zIndex,
        order: order++,
        node: (
          <NestedSvgAssetLayer
            key={`slot-${slot.slotId}-${asset.id}`}
            asset={asset}
            x={box.x}
            y={box.y}
            width={box.width}
            height={box.height}
            preserveAspectRatio={preserveAspectRatio}
            instanceSalt={`${instanceSalt}-${slot.slotId}`}
          />
        ),
      });
    }

    // 4. Dynamic Living Room working bookshelf cabinet + spines + bookmark/special-bookcase accents
    if (room.roomId === 'living-room') {
      list.push({
        key: 'living-room-dynamic-shelf',
        zIndex: bookshelfSlot.zIndex,
        order: order++,
        node: (
          <LivingRoomShelfSvgLayer
            key="living-room-dynamic-shelf"
            x={bookshelfSlot.x}
            y={bookshelfSlot.y}
            width={bookshelfSlot.width}
            height={bookshelfSlot.height}
            emptyBookcaseAsset={getAsset('architecture-bookshelf-empty')}
            fullBookcaseAsset={getAsset('architecture-bookshelf-spines')}
            useFullLookbookShelf={useFullLookbookShelf}
            finishedBooks={finishedBooks}
            anonymousMode={anonymousBookshelf}
            showGoldenBookmark={hasGoldenBookmark}
            specialBookcaseStyle={hasSpecialBookcase}
            goldenLibraryStyle={hasGoldenLibrary}
            instanceSalt={`${instanceSalt}-shelf`}
          />
        ),
      });
    }

    // 5. Displayed standalone reading treasures (zIndex 86, clamped inside safe interior bounds)
    standaloneTreasures.forEach((treasure, idx) => {
      const asset = getAsset(treasure.assetId);
      if (!asset) return;
      const box = treasureSlot
        ? {
            x: Math.min(820, treasureSlot.x + idx * 96),
            y: treasureSlot.y,
            width: treasureSlot.width,
            height: treasureSlot.height,
          }
        : {
            x: Math.min(816, 84 + idx * 124),
            y: 500,
            width: 120,
            height: 150,
          };
      list.push({
        key: `treasure-${treasure.treasureId}`,
        zIndex: 86,
        order: order++,
        node: (
          <NestedSvgAssetLayer
            key={`treasure-${treasure.treasureId}`}
            asset={asset}
            x={box.x}
            y={box.y}
            width={box.width}
            height={box.height}
            preserveAspectRatio="xMidYMid meet"
            instanceSalt={`${instanceSalt}-treasure-${idx}`}
          />
        ),
      });
    });

    // 6. Carved honey-oak foreground arch overlay at zIndex 100 (omitted inside HouseCutaway bays)
    if (room.shellOverlay && !hideShellOverlay) {
      list.push({
        key: `overlay-${room.shellOverlay.id}`,
        zIndex: 100,
        order: order++,
        node: (
          <NestedSvgAssetLayer
            key={`overlay-${room.shellOverlay.id}`}
            asset={room.shellOverlay}
            x={0}
            y={0}
            width={1000}
            height={800}
            preserveAspectRatio="xMidYMid meet"
            instanceSalt={`${instanceSalt}-overlay`}
          />
        ),
      });
    }

    list.sort((a, b) => (a.zIndex !== b.zIndex ? a.zIndex - b.zIndex : a.order - b.order));
    return list;
  }, [
    anonymousBookshelf,
    bookshelfSlot.height,
    bookshelfSlot.width,
    bookshelfSlot.x,
    bookshelfSlot.y,
    bookshelfSlot.zIndex,
    effectiveSlots,
    finishedBooks,
    getAsset,
    hasGoldenBookmark,
    hasGoldenLibrary,
    hasSpecialBookcase,
    hideShellOverlay,
    instanceSalt,
    room.roomId,
    room.shell,
    room.shellOverlay,
    room.slots,
    standaloneTreasures,
    treasureSlot,
    useFullLookbookShelf,
  ]);

  const interiorLayers = useMemo(
    () => orderedLayers.filter((item) => item.zIndex < 100),
    [orderedLayers],
  );
  const foregroundLayers = useMemo(
    () => orderedLayers.filter((item) => item.zIndex >= 100),
    [orderedLayers],
  );

  return (
    <g>
      <defs>
        <clipPath id={interiorClipId}>
          <rect
            x="44"
            y="48"
            width="912"
            height="712"
            rx={hideShellOverlay ? 0 : 44}
            ry={hideShellOverlay ? 0 : 44}
          />
        </clipPath>
      </defs>
      <g clipPath={`url(#${interiorClipId})`}>
        {interiorLayers.map((item) => item.node)}
      </g>
      {foregroundLayers.map((item) => item.node)}
    </g>
  );
}

export interface RoomSceneProps extends RoomSceneLayersProps {
  /** Show interactive "+" decorator hotspots above editable slots. */
  showHotspots?: boolean;
  /** Currently selected slot ID in the decorator. */
  activeSlotId?: string | null;
  /** Called when the player activates an editable slot hotspot. */
  onSlotClick?: (slotId: string) => void;
  /** Called when the player taps the protected Living Room bookshelf. */
  onBookshelfClick?: () => void;
  /** Accessible label for the rendered room scene. */
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Responsive 1000x800 room renderer with strict z-order artwork layering
 * and accessible HTML interactive controls layered safely ABOVE the SVG art.
 */
export function RoomScene({
  room,
  getAsset,
  equippedSlots,
  previewOverride = null,
  finishedBooks = [],
  anonymousBookshelf = false,
  displayedTreasures = [],
  useFullLookbookShelf = false,
  instanceSalt = '',
  showHotspots = false,
  activeSlotId = null,
  onSlotClick,
  onBookshelfClick,
  ariaLabel,
  className = '',
  style,
}: RoomSceneProps) {
  const editableSlots = useMemo(
    () => room.slots.filter((s) => s.editable && !s.protected),
    [room.slots],
  );

  const bookshelfSlot = useMemo(
    () =>
      room.slots.find(
        (s) => s.slotId === 'bookshelf' || s.slotId === 'working-bookshelf' || s.slotType === 'bookshelf',
      ),
    [room.slots],
  );

  return (
    <div
      className={`oms-room-viewport ${className}`.trim()}
      style={style}
      data-room-id={room.roomId}
      data-testid={`room-scene-${room.roomId}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={ROOM_VIEWBOX}
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={ariaLabel ?? `${room.name} illustrated room`}
        style={{ display: 'block', width: '100%', height: '100%' }}
      >
        <RoomSceneLayers
          room={room}
          getAsset={getAsset}
          equippedSlots={equippedSlots}
          previewOverride={previewOverride}
          finishedBooks={finishedBooks}
          anonymousBookshelf={anonymousBookshelf}
          displayedTreasures={displayedTreasures}
          useFullLookbookShelf={useFullLookbookShelf}
          instanceSalt={instanceSalt}
        />
      </svg>

      {/* Protected interactive Living Room working bookshelf overlay (never blocked by decor!) */}
      {onBookshelfClick && room.roomId === 'living-room' && !showHotspots ? (
        <button
          type="button"
          onClick={onBookshelfClick}
          aria-label={
            finishedBooks.length === 0
              ? 'Open bookshelf — no finished books yet, find a book'
              : `Open bookshelf — ${finishedBooks.length} finished ${
                  finishedBooks.length === 1 ? 'book' : 'books'
                }`
          }
          data-testid="living-room-bookshelf-target"
          style={{
            position: 'absolute',
            left: `${((bookshelfSlot?.x ?? 660) / 1000) * 100}%`,
            top: `${((bookshelfSlot?.y ?? 118) / 800) * 100}%`,
            width: `${((bookshelfSlot?.width ?? 274) / 1000) * 100}%`,
            height: `${((bookshelfSlot?.height ?? 530) / 800) * 100}%`,
            background: 'transparent',
            border: '2px solid transparent',
            borderRadius: '10px',
            cursor: 'pointer',
            zIndex: 20,
          }}
        />
      ) : null}

      {/* Accessible "+" hotspot buttons layered above artwork during decorating */}
      {showHotspots && onSlotClick
        ? editableSlots.map((slot) => {
            const rawX = slot.hotspot?.x ?? slot.x + slot.width / 2;
            const rawY = slot.hotspot?.y ?? slot.y + slot.height / 2;
            const leftPct = Math.max(9, Math.min(91, (rawX / 1000) * 100));
            const topPct = Math.max(12, Math.min(89, (rawY / 800) * 100));
            const isActive = activeSlotId === slot.slotId;

            return (
              <button
                key={slot.slotId}
                type="button"
                className={`oms-hotspot-btn ${isActive ? 'oms-hotspot-btn--active' : ''}`}
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                onClick={() => onSlotClick(slot.slotId)}
                aria-label={`Choose ${slot.label}`}
                aria-pressed={isActive}
                title={slot.label}
                data-testid={`hotspot-${slot.slotId}`}
              >
                <span aria-hidden="true">{isActive ? '✓' : '+'}</span>
              </button>
            );
          })
        : null}
    </div>
  );
}
