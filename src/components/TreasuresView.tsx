'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import type { RoomArtDefinition, RoomId, SvgAssetDef, TreasureId } from '@/artwork/types';
import { ROOM_BY_ID } from '@/config/balance';
import { TREASURE_DEFINITIONS, type TreasureProgress } from '@/domain/treasures';
import { RoomScene, type DisplayedTreasureItem } from '@/rendering/RoomScene';
import { SvgAssetView } from '@/rendering/SvgAssetView';
import type { FinishedBookSpine } from '@/rendering/LivingRoomShelf';
import {
  ArchFrame,
  RibbonBanner,
  StoryButton,
  StoryLinkButton,
} from './StorybookChrome';

export interface TreasureDisplayState {
  treasureId: TreasureId;
  earnedAt: string | null;
  displayedRoomId: RoomId | null;
  displayedSlotId: string | null;
}

export interface TreasuresShelfViewProps {
  progressByTreasure: Readonly<Record<TreasureId, TreasureProgress>>;
  displayStateByTreasure: Readonly<Partial<Record<TreasureId, TreasureDisplayState>>>;
  getAsset: (assetId: string) => SvgAssetDef | undefined;
  qualifiedWordNote?: string | null;
}

/**
 * Wooden display shelves showing all 8 Reading Treasures (Board 06 screen 1).
 * Earned treasures shine in full colour; locked treasures show sepia silhouette + padlock + progress.
 */
export function TreasuresShelfView({
  progressByTreasure,
  displayStateByTreasure,
  getAsset,
  qualifiedWordNote,
}: TreasuresShelfViewProps) {
  const lockAsset = getAsset('interface-lock');

  const rows = useMemo(() => {
    const out: Array<typeof TREASURE_DEFINITIONS[number][]> = [];
    for (let i = 0; i < TREASURE_DEFINITIONS.length; i += 3) {
      out.push([...TREASURE_DEFINITIONS.slice(i, i + 3)]);
    }
    return out;
  }, []);

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', display: 'grid', gap: '16px' }}>
      <ArchFrame>
        <div style={{ display: 'grid', gap: '14px' }}>
          <RibbonBanner
            title="My treasures"
            subtitle="Permanent reading heirlooms — always free to display"
          />

          {qualifiedWordNote ? (
            <div className="oms-alert oms-alert--warn" data-testid="known-words-note">
              <strong>Known words:</strong> {qualifiedWordNote}
            </div>
          ) : null}

          <div style={{ display: 'grid', gap: '18px' }} data-testid="treasures-grid">
            {rows.map((row, rIdx) => (
              <div key={`t-row-${rIdx}`} style={{ display: 'grid', gap: '8px' }}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
                    gap: '12px',
                  }}
                >
                  {row.map((def) => {
                    const prog = progressByTreasure[def.id];
                    const disp = displayStateByTreasure[def.id];
                    const asset = getAsset(def.assetId);
                    const earned = Boolean(prog?.earned);

                    return (
                      <Link
                        key={def.id}
                        href={`/treasures/${encodeURIComponent(def.id)}`}
                        className={`oms-card ${earned ? '' : ''}`}
                        style={{
                          textDecoration: 'none',
                          color: 'inherit',
                          display: 'grid',
                          gap: '8px',
                          textAlign: 'center',
                          padding: '12px',
                        }}
                        data-testid={`treasure-card-${def.id}`}
                      >
                        <div
                          style={{
                            position: 'relative',
                            height: '104px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          {asset ? (
                            <SvgAssetView
                              asset={asset}
                              width={96}
                              height={96}
                              decorative
                              style={
                                earned
                                  ? undefined
                                  : { filter: 'grayscale(1) sepia(0.35) opacity(0.45)' }
                              }
                            />
                          ) : null}
                          {!earned ? (
                            <div
                              style={{
                                position: 'absolute',
                                bottom: '2px',
                                left: '50%',
                                transform: 'translateX(-50%)',
                              }}
                              aria-hidden="true"
                            >
                              {lockAsset ? (
                                <SvgAssetView asset={lockAsset} width={32} height={32} decorative />
                              ) : (
                                <span className="oms-badge">Locked</span>
                              )}
                            </div>
                          ) : null}
                        </div>

                        <strong style={{ fontSize: '0.96rem' }}>{def.name}</strong>
                        <span className="oms-help">{prog?.progressText ?? def.requirementLabel}</span>

                        {earned ? (
                          <span
                            className={`oms-badge ${
                              disp?.displayedRoomId ? 'oms-badge--forest' : 'oms-badge--gold'
                            }`}
                            style={{ justifySelf: 'center' }}
                          >
                            {disp?.displayedRoomId
                              ? `In ${ROOM_BY_ID[disp.displayedRoomId].name}`
                              : 'Earned · Tap to display'}
                          </span>
                        ) : (
                          <div
                            className="oms-progress-track"
                            style={{ height: '10px' }}
                            aria-hidden="true"
                          >
                            <div
                              className="oms-progress-fill oms-progress-fill--gold"
                              style={{ width: `${prog?.percent ?? 0}%` }}
                            />
                          </div>
                        )}
                      </Link>
                    );
                  })}
                </div>
                <div className="oms-wood-plank" aria-hidden="true" />
              </div>
            ))}
          </div>

          <StoryLinkButton href="/house" variant="secondary" full>
            Back to My house
          </StoryLinkButton>
        </div>
      </ArchFrame>
    </div>
  );
}

export interface TreasureDetailViewProps {
  treasureId: TreasureId;
  progress: TreasureProgress;
  displayState: TreasureDisplayState | null;
  unlockedRoomIds: ReadonlySet<RoomId>;
  roomsById: Readonly<Partial<Record<RoomId, RoomArtDefinition>>>;
  layoutsByRoom: Readonly<Partial<Record<RoomId, Readonly<Record<string, string>>>>>;
  finishedBooks?: readonly FinishedBookSpine[];
  displayedTreasuresByRoom: Readonly<Partial<Record<RoomId, readonly DisplayedTreasureItem[]>>>;
  getAsset: (assetId: string) => SvgAssetDef | undefined;
  initialShowRoomConfirmation?: boolean;
  onDisplayInRoom: (roomId: RoomId | null) => Promise<void>;
}

/**
 * Treasure detail (Board 06 screen 2) + On my shelf room confirmation (Board 06 screen 3).
 */
export function TreasureDetailView({
  treasureId,
  progress,
  displayState,
  unlockedRoomIds,
  roomsById,
  layoutsByRoom,
  finishedBooks = [],
  displayedTreasuresByRoom,
  getAsset,
  initialShowRoomConfirmation = false,
  onDisplayInRoom,
}: TreasureDetailViewProps) {
  const def = useMemo(
    () => TREASURE_DEFINITIONS.find((t) => t.id === treasureId)!,
    [treasureId],
  );
  const asset = getAsset(def.assetId);

  const compatibleOpenRooms = useMemo(
    () => def.compatibleRooms.filter((r) => unlockedRoomIds.has(r)),
    [def.compatibleRooms, unlockedRoomIds],
  );
  const compatibleLockedRooms = useMemo(
    () => def.compatibleRooms.filter((r) => !unlockedRoomIds.has(r)),
    [def.compatibleRooms, unlockedRoomIds],
  );

  const [chosenRoomId, setChosenRoomId] = useState<RoomId | null>(
    displayState?.displayedRoomId ?? compatibleOpenRooms[0] ?? null,
  );
  const [showInRoom, setShowInRoom] = useState(
    initialShowRoomConfirmation && Boolean(displayState?.displayedRoomId),
  );
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleDisplay = async () => {
    if (!chosenRoomId || busy) return;
    setErrorMsg(null);
    setBusy(true);
    try {
      await onDisplayInRoom(chosenRoomId);
      setShowInRoom(true);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not update display right now.');
    } finally {
      setBusy(false);
    }
  };

  const handleRemoveFromRoom = async () => {
    if (busy) return;
    setErrorMsg(null);
    setBusy(true);
    try {
      await onDisplayInRoom(null);
      setShowInRoom(false);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not move treasure back right now.');
    } finally {
      setBusy(false);
    }
  };

  // Board 06 screen 3: "On my shelf" / room display confirmation
  const activeDisplayRoomId = displayState?.displayedRoomId ?? chosenRoomId;
  const activeDisplayRoomArt = activeDisplayRoomId ? roomsById[activeDisplayRoomId] : undefined;

  if (showInRoom && progress.earned && activeDisplayRoomId && activeDisplayRoomArt) {
    const existingList = displayedTreasuresByRoom[activeDisplayRoomId] ?? [];
    const mergedTreasures: DisplayedTreasureItem[] = existingList.some(
      (t) => t.treasureId === treasureId,
    )
      ? [...existingList]
      : [
          ...existingList,
          { treasureId, assetId: def.assetId, name: def.name, slotId: 'bookshelf' },
        ];

    return (
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <ArchFrame>
          <div style={{ display: 'grid', gap: '14px', textAlign: 'center' }} data-testid="treasure-on-shelf">
            <RibbonBanner
              title={
                treasureId === 'golden-bookmark'
                  ? 'On my shelf'
                  : `In ${ROOM_BY_ID[activeDisplayRoomId].name}`
              }
              subtitle={`${def.name} is now displayed in your ${ROOM_BY_ID[activeDisplayRoomId].name}`}
            />

            <RoomScene
              room={activeDisplayRoomArt}
              getAsset={getAsset}
              equippedSlots={layoutsByRoom[activeDisplayRoomId] ?? activeDisplayRoomArt.starterLayout}
              finishedBooks={activeDisplayRoomId === 'living-room' ? finishedBooks : undefined}
              displayedTreasures={mergedTreasures}
              instanceSalt={`treasure-confirm-${treasureId}`}
            />

            <div style={{ display: 'grid', gap: '10px' }}>
              <StoryLinkButton
                href={`/rooms/${encodeURIComponent(activeDisplayRoomId)}`}
                variant="primary"
                full
                testId="treasure-done-btn"
              >
                Done
              </StoryLinkButton>
              <StoryLinkButton href="/treasures" variant="secondary" full>
                Back to My treasures
              </StoryLinkButton>
            </div>
          </div>
        </ArchFrame>
      </div>
    );
  }

  // Board 06 screen 2: Treasure Detail card with floral twilight oval medallion
  return (
    <div style={{ maxWidth: '540px', margin: '0 auto' }}>
      <ArchFrame>
        <div style={{ display: 'grid', gap: '16px', textAlign: 'center' }} data-testid="treasure-detail">
          <RibbonBanner title={def.name} />

          {/* Floral twilight wreath oval showcasing the treasure */}
          <div
            style={{
              width: '220px',
              height: '240px',
              margin: '0 auto',
              borderRadius: '50% / 48%',
              background:
                'radial-gradient(circle at 50% 42%, #8c7db8 0%, #574f8a 65%, #373164 100%)',
              border: '6px solid var(--oms-oak-mid)',
              boxShadow: '0 0 0 3px #6b8e4e, 0 8px 20px rgba(58, 36, 24, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '22px',
            }}
          >
            {asset ? (
              <SvgAssetView
                asset={asset}
                width="100%"
                height="100%"
                style={
                  progress.earned
                    ? undefined
                    : { filter: 'grayscale(1) sepia(0.35) opacity(0.5)' }
                }
              />
            ) : null}
          </div>

          <div className="oms-card" style={{ display: 'grid', gap: '6px' }}>
            <strong style={{ fontSize: '1.08rem' }}>{def.requirementLabel}</strong>
            <p className="oms-help" style={{ color: 'var(--oms-ink-soft)' }}>
              {def.description}
            </p>
            <span className="oms-badge" style={{ justifySelf: 'center', marginTop: '4px' }}>
              {progress.progressText}
            </span>
            {progress.qualifiedWordNote ? (
              <p className="oms-help" style={{ marginTop: '4px' }}>
                {progress.qualifiedWordNote}
              </p>
            ) : null}
          </div>

          {errorMsg ? (
            <div className="oms-alert oms-alert--error" role="alert">
              {errorMsg}
            </div>
          ) : null}

          {progress.earned ? (
            <div style={{ display: 'grid', gap: '10px' }}>
              {compatibleOpenRooms.length > 0 ? (
                <>
                  <div className="oms-field" style={{ textAlign: 'left' }}>
                    <label htmlFor="oms-treasure-room" className="oms-label">
                      Choose a room to display it (always free)
                    </label>
                    <select
                      id="oms-treasure-room"
                      className="oms-select"
                      value={chosenRoomId ?? ''}
                      onChange={(e) => setChosenRoomId(e.target.value as RoomId)}
                    >
                      {compatibleOpenRooms.map((rid) => (
                        <option key={rid} value={rid}>
                          {ROOM_BY_ID[rid].name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <StoryButton
                    variant="primary"
                    full
                    disabled={busy || !chosenRoomId}
                    onClick={handleDisplay}
                    testId="display-treasure-btn"
                  >
                    {busy ? 'Placing...' : 'Display'}
                  </StoryButton>

                  {displayState?.displayedRoomId ? (
                    <StoryButton
                      variant="secondary"
                      full
                      disabled={busy}
                      onClick={handleRemoveFromRoom}
                    >
                      Keep in My treasures instead
                    </StoryButton>
                  ) : null}
                </>
              ) : (
                <div className="oms-alert oms-alert--warn">
                  <strong>Safe in My treasures!</strong>
                  <p className="oms-help" style={{ marginTop: '4px', color: 'inherit' }}>
                    Open one of its matching rooms ({compatibleLockedRooms.map((r) => ROOM_BY_ID[r].name).join(', ')}) to display it there.
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="oms-alert">
              <strong>Not unlocked yet</strong>
              <p className="oms-help" style={{ marginTop: '4px' }}>
                Keep reading to earn this permanent heirloom. It costs 0 points once unlocked.
              </p>
            </div>
          )}

          <StoryLinkButton href="/treasures" variant="secondary" full>
            Back to My treasures
          </StoryLinkButton>
        </div>
      </ArchFrame>
    </div>
  );
}
