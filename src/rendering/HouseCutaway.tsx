'use client';

import React, { useMemo, useState } from 'react';
import {
  ROOM_IDS,
  type RoomArtDefinition,
  type RoomId,
  type StoreyNumber,
  type SvgAssetDef,
} from '@/artwork/types';
import { HOUSE_BAY_RECTS } from '@/artwork/shared/architecture';
import { getLockedCurtainAssetIdForRoom } from '@/artwork/registry';
import { ROOM_BY_ID } from '@/config/balance';
import { NestedSvgAssetLayer } from './SvgAssetView';
import { RoomSceneLayers, type DisplayedTreasureItem } from './RoomScene';
import type { FinishedBookSpine } from './LivingRoomShelf';

const SHELL_OFFSET_Y = 264;
const HOUSE_VIEWBOX_W = 1200;
const HOUSE_VIEWBOX_H = 2060;
const STOREYS_TOP_DOWN: readonly StoreyNumber[] = [5, 4, 3, 2, 1];

const STOREY_VIEWBOXES: Record<StoreyNumber | 'all', string> = {
  all: `0 0 ${HOUSE_VIEWBOX_W} ${HOUSE_VIEWBOX_H}`,
  5: `0 20 ${HOUSE_VIEWBOX_W} 620`,
  4: `0 570 ${HOUSE_VIEWBOX_W} 370`,
  3: `0 868 ${HOUSE_VIEWBOX_W} 370`,
  2: `0 1166 ${HOUSE_VIEWBOX_W} 370`,
  1: `0 1464 ${HOUSE_VIEWBOX_W} 580`,
};

function lockedCurtainIdForRoom(roomId: RoomId): string {
  if (roomId === 'observatory') return 'architecture-house-shutters';
  return getLockedCurtainAssetIdForRoom(roomId);
}

export interface HouseCutawayProps {
  /** Map of RoomId -> RoomArtDefinition for all loaded rooms. */
  roomsById: Readonly<Partial<Record<RoomId, RoomArtDefinition>>>;
  /** Asset resolver across shared + room artwork. */
  getAsset: (assetId: string) => SvgAssetDef | undefined;
  /** Set of unlocked room IDs (unlocked rooms render live interiors; locked rooms render draped curtains). */
  unlockedRoomIds: ReadonlySet<RoomId>;
  /** Reader's actual saved equipped slot IDs per room. */
  layoutsByRoom?: Readonly<Partial<Record<RoomId, Readonly<Record<string, string>>>>>;
  /** Finished books for Living Room live shelf spines. */
  finishedBooks?: readonly FinishedBookSpine[];
  /** True in guest mode when owner has NOT enabled book cover sharing. */
  anonymousBookshelf?: boolean;
  /** Displayed treasures mapped by roomId. */
  displayedTreasuresByRoom?: Readonly<Partial<Record<RoomId, readonly DisplayedTreasureItem[]>>>;
  /** Highlighted / selected room ID (e.g. when choosing a room to unlock). */
  selectedRoomId?: RoomId | null;
  /** Called when a user selects a room bay or list item. */
  onSelectRoom?: (roomId: RoomId) => void;
  /** Render pure house artwork without interactive chrome (used for house-complete / house-new captures). */
  artworkOnly?: boolean;
  /** Show the illustrated "One More Storey" parchment ribbon at the garden base. */
  showTitleRibbon?: boolean;
  /** Use the populated decorative bookcase in Living Room (for house-complete reference capture). */
  useFullLookbookShelf?: boolean;
  /** Available brass keys (for accessible labels on locked rooms). */
  unclaimedKeys?: number;
  /** Optional className for container. */
  className?: string;
}

export function HouseCutaway({
  roomsById,
  getAsset,
  unlockedRoomIds,
  layoutsByRoom = {},
  finishedBooks = [],
  anonymousBookshelf = false,
  displayedTreasuresByRoom = {},
  selectedRoomId = null,
  onSelectRoom,
  artworkOnly = false,
  showTitleRibbon = false,
  useFullLookbookShelf = false,
  unclaimedKeys = 0,
  className = '',
}: HouseCutawayProps) {
  const [viewMode, setViewMode] = useState<'cutaway' | 'list'>('cutaway');
  const [storeyFilter, setStoreyFilter] = useState<StoreyNumber | 'all'>('all');

  const twilight = getAsset('architecture-house-twilight');
  const roof = getAsset('architecture-house-roof');
  const shell = getAsset('architecture-house-shell');
  const plinth = getAsset('architecture-house-plinth');
  const titleRibbon = getAsset('interface-title-ribbon');

  const activeViewBox = artworkOnly ? STOREY_VIEWBOXES.all : STOREY_VIEWBOXES[storeyFilter];

  // Parse active viewBox to compute accurate button overlay coordinates
  const vb = useMemo(() => {
    const parts = activeViewBox.split(/\s+/).map(Number);
    return {
      x: parts[0] ?? 0,
      y: parts[1] ?? 0,
      w: parts[2] ?? HOUSE_VIEWBOX_W,
      h: parts[3] ?? HOUSE_VIEWBOX_H,
    };
  }, [activeViewBox]);

  const orderedRoomsByStorey = useMemo(() => {
    return STOREYS_TOP_DOWN.map((storey) => ({
      storey,
      rooms: ROOM_IDS.filter((id) => ROOM_BY_ID[id].storey === storey),
    }));
  }, []);

  const renderSvgCutaway = () => (
    <div
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: `${vb.w} / ${vb.h}`,
        borderRadius: artworkOnly ? '0px' : '22px',
        overflow: 'hidden',
        boxShadow: artworkOnly ? undefined : '0 8px 24px rgba(32, 20, 48, 0.34)',
      }}
      data-testid="house-cutaway-svg-wrap"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={activeViewBox}
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={`One More Storey five-storey dollhouse with ${unlockedRoomIds.size} of 15 rooms open`}
        style={{ display: 'block', width: '100%', height: '100%' }}
      >
        {/* 1. Twilight sky and overhanging tree boughs */}
        {twilight ? (
          <NestedSvgAssetLayer
            asset={twilight}
            x={0}
            y={0}
            width={HOUSE_VIEWBOX_W}
            height={HOUSE_VIEWBOX_H}
            preserveAspectRatio="xMidYMid slice"
            instanceSalt="house-twilight"
          />
        ) : (
          <rect x="0" y="0" width={HOUSE_VIEWBOX_W} height={HOUSE_VIEWBOX_H} fill="#4B538C" />
        )}

        {/* 2. Pitched slate roof, conservatory gable, twin chimneys & starry dome */}
        {roof ? (
          <NestedSvgAssetLayer
            asset={roof}
            x={0}
            y={26}
            width={HOUSE_VIEWBOX_W}
            height={280}
            preserveAspectRatio="xMidYMid meet"
            instanceSalt="house-roof"
          />
        ) : null}

        {/* 2b. Seamless garden lawn base behind stone sill so zero twilight gap shows */}
        <rect x="0" y="1822" width={HOUSE_VIEWBOX_W} height="238" fill="#6F9744" />

        {/* 3. Five-storey honey-oak shell with fluted pilasters & brass star medallions */}
        {shell ? (
          <NestedSvgAssetLayer
            asset={shell}
            x={0}
            y={SHELL_OFFSET_Y}
            width={HOUSE_VIEWBOX_W}
            height={1600}
            preserveAspectRatio="xMidYMid meet"
            instanceSalt="house-shell"
          />
        ) : null}

        {/* 4. All 15 room bays in exact 5x3 architectural coordinates */}
        {ROOM_IDS.map((roomId) => {
          const bay = HOUSE_BAY_RECTS[roomId];
          const bayY = SHELL_OFFSET_Y + bay.y;
          const isUnlocked = unlockedRoomIds.has(roomId);
          const roomArt = roomsById[roomId];
          const isSelected = selectedRoomId === roomId;

          if (isUnlocked && roomArt) {
            const equipped = layoutsByRoom[roomId] ?? roomArt.starterLayout;
            return (
              <g key={`bay-${roomId}`} data-bay-room={roomId} data-bay-state="open">
                <svg
                  x={bay.x}
                  y={bayY}
                  width={bay.width}
                  height={bay.height}
                  viewBox="64 64 872 686"
                  preserveAspectRatio="xMidYMid slice"
                >
                  <RoomSceneLayers
                    room={roomArt}
                    getAsset={getAsset}
                    equippedSlots={equipped}
                    finishedBooks={roomId === 'living-room' ? finishedBooks : undefined}
                    anonymousBookshelf={anonymousBookshelf}
                    displayedTreasures={displayedTreasuresByRoom[roomId]}
                    useFullLookbookShelf={roomId === 'living-room' && useFullLookbookShelf}
                    hideShellOverlay
                    instanceSalt={`mini-${roomId}`}
                  />
                </svg>
                {isSelected ? (
                  <g aria-hidden="true">
                    <rect
                      x={bay.x + 4}
                      y={bayY + 4}
                      width={bay.width - 8}
                      height={bay.height - 8}
                      fill="none"
                      stroke="#3A2418"
                      strokeWidth="12"
                      rx="6"
                    />
                    <rect
                      x={bay.x + 4}
                      y={bayY + 4}
                      width={bay.width - 8}
                      height={bay.height - 8}
                      fill="none"
                      stroke="#FFE67A"
                      strokeWidth="6.5"
                      rx="6"
                    />
                  </g>
                ) : null}
              </g>
            );
          }

          // Locked room -> velvet keyhole curtains concealing room contents completely
          const curtainAsset =
            getAsset(lockedCurtainIdForRoom(roomId)) ?? getAsset('architecture-house-shutters');
          return (
            <g key={`bay-${roomId}`} data-bay-room={roomId} data-bay-state="locked">
              {curtainAsset ? (
                <NestedSvgAssetLayer
                  asset={curtainAsset}
                  x={bay.x}
                  y={bayY}
                  width={bay.width}
                  height={bay.height}
                  preserveAspectRatio="xMidYMid slice"
                  instanceSalt={`curtain-${roomId}`}
                />
              ) : (
                <rect
                  x={bay.x}
                  y={bayY}
                  width={bay.width}
                  height={bay.height}
                  fill="#2E3563"
                />
              )}
              {!artworkOnly && unclaimedKeys > 0 && !isSelected ? (
                <rect
                  x={bay.x + 6}
                  y={bayY + 6}
                  width={bay.width - 12}
                  height={bay.height - 12}
                  fill="none"
                  stroke="#F8D878"
                  strokeWidth="3.5"
                  strokeDasharray="10 6"
                  opacity="0.72"
                  rx="5"
                  aria-hidden="true"
                />
              ) : null}
              {isSelected ? (
                <g aria-hidden="true">
                  <rect
                    x={bay.x + 4}
                    y={bayY + 4}
                    width={bay.width - 8}
                    height={bay.height - 8}
                    fill="none"
                    stroke="#3A2418"
                    strokeWidth="12"
                    rx="6"
                  />
                  <rect
                    x={bay.x + 4}
                    y={bayY + 4}
                    width={bay.width - 8}
                    height={bay.height - 8}
                    fill="none"
                    stroke="#FFE67A"
                    strokeWidth="6.5"
                    rx="6"
                  />
                </g>
              ) : null}
            </g>
          );
        })}

        {/* 5. Garden plinth with pink roses, lavender & stepping stones overlapping base seamlessly */}
        {plinth ? (
          <NestedSvgAssetLayer
            asset={plinth}
            x={0}
            y={1768}
            width={HOUSE_VIEWBOX_W}
            height={292}
            preserveAspectRatio="xMidYMid slice"
            instanceSalt="house-plinth"
          />
        ) : null}

        {/* 6. Title ribbon banner at base (shown in standalone house artwork renders) */}
        {showTitleRibbon && titleRibbon ? (
          <g>
            <NestedSvgAssetLayer
              asset={titleRibbon}
              x={160}
              y={1912}
              width={880}
              height={146}
              preserveAspectRatio="xMidYMid meet"
              instanceSalt="house-title-ribbon"
            />
            <text
              x="600"
              y="1976"
              textAnchor="middle"
              fontFamily="Georgia, 'Palatino Linotype', serif"
              fontSize="41"
              fontWeight="700"
              fill="#3A2418"
            >
              One More Storey
            </text>
          </g>
        ) : null}
      </svg>

      {/* Interactive accessible room bay buttons overlaid cleanly above SVG */}
      {!artworkOnly && onSelectRoom
        ? ROOM_IDS.map((roomId) => {
            const def = ROOM_BY_ID[roomId];
            if (storeyFilter !== 'all' && def.storey !== storeyFilter) {
              return null;
            }
            const bay = HOUSE_BAY_RECTS[roomId];
            const bayY = SHELL_OFFSET_Y + bay.y;
            const leftPct = ((bay.x - vb.x) / vb.w) * 100;
            const topPct = ((bayY - vb.y) / vb.h) * 100;
            const widthPct = (bay.width / vb.w) * 100;
            const heightPct = (bay.height / vb.h) * 100;
            const isUnlocked = unlockedRoomIds.has(roomId);
            const isSelected = selectedRoomId === roomId;

            const statusText = isUnlocked
              ? 'Open'
              : unclaimedKeys > 0
                ? 'Locked — key available to open'
                : 'Locked — tap to preview';

            return (
              <button
                key={`bay-btn-${roomId}`}
                type="button"
                onClick={() => onSelectRoom(roomId)}
                aria-label={`${def.name}, Storey ${def.storey} (${def.position}), ${statusText}`}
                aria-pressed={isSelected}
                data-testid={`house-room-btn-${roomId}`}
                style={{
                  position: 'absolute',
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                  width: `${widthPct}%`,
                  height: `${heightPct}%`,
                  background: isSelected ? 'rgba(255, 230, 122, 0.14)' : 'transparent',
                  border: isSelected ? '3px solid #FFE67A' : '2px solid transparent',
                  boxShadow: isSelected ? '0 0 0 2px rgba(58, 36, 24, 0.85)' : undefined,
                  borderRadius: '6px',
                  cursor: 'pointer',
                  padding: 0,
                  zIndex: isSelected ? 12 : 10,
                }}
              >
                <span className="sr-only">
                  {def.name} — {statusText}
                </span>
              </button>
            );
          })
        : null}
    </div>
  );

  if (artworkOnly) {
    return (
      <div className={className} style={{ width: '100%', height: '100%' }}>
        {renderSvgCutaway()}
      </div>
    );
  }

  return (
    <div className={className} style={{ display: 'grid', gap: '12px' }}>
      {/* View toggle & Storey stepper for small screens and screen-reader accessibility */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
        }}
      >
        <div role="tablist" aria-label="House view mode" style={{ display: 'flex', gap: '6px' }}>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'cutaway'}
            className={`oms-btn oms-btn--sm ${
              viewMode === 'cutaway' ? 'oms-btn--primary' : 'oms-btn--secondary'
            }`}
            onClick={() => setViewMode('cutaway')}
            data-testid="house-view-cutaway-btn"
          >
            Cutaway
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'list'}
            className={`oms-btn oms-btn--sm ${
              viewMode === 'list' ? 'oms-btn--primary' : 'oms-btn--secondary'
            }`}
            onClick={() => setViewMode('list')}
            data-testid="house-view-list-btn"
          >
            Room list
          </button>
        </div>

        {viewMode === 'cutaway' ? (
          <div
            role="group"
            aria-label="Zoom to storey"
            style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}
          >
            <button
              type="button"
              className={`oms-btn oms-btn--sm ${
                storeyFilter === 'all' ? 'oms-btn--primary' : 'oms-btn--secondary'
              }`}
              onClick={() => setStoreyFilter('all')}
              style={{ padding: '4px 10px', fontSize: '0.84rem' }}
            >
              All
            </button>
            {([1, 2, 3, 4, 5] as const).map((st) => (
              <button
                key={st}
                type="button"
                className={`oms-btn oms-btn--sm ${
                  storeyFilter === st ? 'oms-btn--primary' : 'oms-btn--secondary'
                }`}
                onClick={() => setStoreyFilter(st)}
                aria-label={`Storey ${st}`}
                style={{ padding: '4px 10px', fontSize: '0.84rem' }}
              >
                {st}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {viewMode === 'cutaway' ? (
        renderSvgCutaway()
      ) : (
        <div
          style={{ display: 'grid', gap: '14px' }}
          aria-label="All fifteen rooms by storey"
          data-testid="house-room-list"
        >
          {orderedRoomsByStorey.map(({ storey, rooms }) => (
            <section key={storey} className="oms-card" style={{ display: 'grid', gap: '8px' }}>
              <h2 style={{ fontSize: '1rem', color: 'var(--oms-ink-soft)' }}>
                Storey {storey}
              </h2>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                  gap: '8px',
                }}
              >
                {rooms.map((roomId) => {
                  const def = ROOM_BY_ID[roomId];
                  const isUnlocked = unlockedRoomIds.has(roomId);
                  const isSelected = selectedRoomId === roomId;
                  return (
                    <button
                      key={roomId}
                      type="button"
                      onClick={() => onSelectRoom?.(roomId)}
                      className={`oms-card ${isSelected ? 'oms-card--selected' : ''}`}
                      style={{
                        textAlign: 'left',
                        cursor: 'pointer',
                        display: 'grid',
                        gap: '4px',
                        minHeight: '64px',
                      }}
                      data-testid={`room-list-item-${roomId}`}
                    >
                      <span style={{ fontWeight: 700, fontSize: '0.96rem' }}>{def.name}</span>
                      <span className="oms-help">
                        {def.position} · {def.family}
                      </span>
                      <span
                        className={`oms-badge ${
                          isUnlocked
                            ? 'oms-badge--forest'
                            : unclaimedKeys > 0
                              ? 'oms-badge--gold'
                              : ''
                        }`}
                        style={{ justifySelf: 'start', marginTop: '2px' }}
                      >
                        {isUnlocked ? 'Open' : unclaimedKeys > 0 ? 'Can open' : 'Locked'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
