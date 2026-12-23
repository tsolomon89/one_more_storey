'use client';

import React, { useMemo, useState } from 'react';
import type { RoomArtDefinition, RoomId, SvgAssetDef } from '@/artwork/types';
import { ROOM_BY_ID, ROOM_IDS } from '@/config/balance';
import { HouseCutaway } from '@/rendering/HouseCutaway';
import { RoomScene, type DisplayedTreasureItem } from '@/rendering/RoomScene';
import type { FinishedBookSpine } from '@/rendering/LivingRoomShelf';
import {
  ArchFrame,
  BrassKeyIcon,
  BrassStarIcon,
  LeafSprig,
  RibbonBanner,
  StoryButton,
  StoryLinkButton,
} from './StorybookChrome';

export interface HouseDashboardViewProps {
  displayName: string;
  availablePoints: number;
  lifetimePoints: number;
  unclaimedKeys: number;
  nextThreshold: number | null;
  unlockedRoomIds: ReadonlySet<RoomId>;
  roomsById: Readonly<Partial<Record<RoomId, RoomArtDefinition>>>;
  getAsset: (assetId: string) => SvgAssetDef | undefined;
  layoutsByRoom: Readonly<Partial<Record<RoomId, Readonly<Record<string, string>>>>>;
  finishedBooks: readonly FinishedBookSpine[];
  displayedTreasuresByRoom: Readonly<Partial<Record<RoomId, readonly DisplayedTreasureItem[]>>>;
  initialChooseMode?: boolean;
  onEnterRoom: (roomId: RoomId) => void;
  onUnlockRoom: (roomId: RoomId) => Promise<void>;
}

/**
 * Main House Cutaway page matching:
 * - Board 01 screen 2 (Mobile "My house" cutaway + summary + Room List / Storey stepper)
 * - Board 07 (Laptop side-by-side cutaway house + "One new room!" picker panel when keys > 0)
 */
export function HouseDashboardView({
  displayName,
  availablePoints,
  lifetimePoints,
  unclaimedKeys,
  nextThreshold,
  unlockedRoomIds,
  roomsById,
  getAsset,
  layoutsByRoom,
  finishedBooks,
  displayedTreasuresByRoom,
  initialChooseMode = false,
  onEnterRoom,
  onUnlockRoom,
}: HouseDashboardViewProps) {
  const lockedRooms = useMemo(
    () => ROOM_IDS.filter((id) => !unlockedRoomIds.has(id)),
    [unlockedRoomIds],
  );

  // Featured unclaimed rooms (Observatory & Secret Garden first if locked, matching Board 07!)
  const orderedLocked = useMemo(() => {
    const preferred: RoomId[] = ['observatory', 'secret-garden', 'enchanted-library', 'art-studio'];
    const head = preferred.filter((id) => lockedRooms.includes(id));
    const tail = lockedRooms.filter((id) => !head.includes(id));
    return [...head, ...tail];
  }, [lockedRooms]);

  const [choosingDeferred, setChoosingDeferred] = useState(false);
  const [showAllLocked, setShowAllLocked] = useState(false);
  const [selectedLockedId, setSelectedLockedId] = useState<RoomId | null>(
    orderedLocked[0] ?? null,
  );
  const [unlocking, setUnlocking] = useState(false);
  const [unlockError, setUnlockError] = useState<string | null>(null);

  const canChooseRoom = unclaimedKeys > 0 && lockedRooms.length > 0;
  const showChooserPanel = canChooseRoom && (!choosingDeferred || initialChooseMode);
  const effectiveSelected =
    selectedLockedId && lockedRooms.includes(selectedLockedId)
      ? selectedLockedId
      : (orderedLocked[0] ?? null);
  const visibleLockedCandidates = showAllLocked ? orderedLocked : orderedLocked.slice(0, 2);

  const pointsToNext =
    nextThreshold !== null ? Math.max(0, nextThreshold - lifetimePoints) : null;

  const handleSelectRoomFromHouse = (roomId: RoomId) => {
    if (!unlockedRoomIds.has(roomId) && showChooserPanel) {
      setSelectedLockedId(roomId);
      setUnlockError(null);
      return;
    }
    onEnterRoom(roomId);
  };

  const handleConfirmUnlock = async () => {
    if (!effectiveSelected || unlocking) return;
    setUnlockError(null);
    setUnlocking(true);
    try {
      await onUnlockRoom(effectiveSelected);
      setSelectedLockedId(null);
    } catch (err) {
      setUnlockError(err instanceof Error ? err.message : 'Could not open that room right now.');
    } finally {
      setUnlocking(false);
    }
  };

  return (
    <div className="oms-desktop-split" data-testid="house-dashboard">
      {/* Left / Main column: Full 5-storey Cutaway Dollhouse */}
      <ArchFrame soft>
        <div style={{ display: 'grid', gap: '12px' }}>
          <RibbonBanner
            title="My house"
            subtitle={`${displayName} · ${unlockedRoomIds.size} of 15 rooms open`}
          />

          {/* Compact stats bar (especially useful on narrow phones) */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
            data-testid="house-stats-bar"
          >
            <span className="oms-badge oms-badge--gold">
              <BrassStarIcon size={15} />
              {availablePoints} available
            </span>
            <span className="oms-badge">{lifetimePoints} lifetime</span>
            {unclaimedKeys > 0 ? (
              <span className="oms-badge oms-badge--forest" data-testid="unclaimed-keys-count">
                <BrassKeyIcon size={16} />
                {unclaimedKeys} {unclaimedKeys === 1 ? 'room choice' : 'room choices'}
              </span>
            ) : pointsToNext !== null ? (
              <span className="oms-badge" data-testid="next-threshold-badge">
                {pointsToNext} more {pointsToNext === 1 ? 'point' : 'points'} to next room
              </span>
            ) : (
              <span className="oms-badge oms-badge--forest">All 15 rooms earned!</span>
            )}
          </div>

          <HouseCutaway
            roomsById={roomsById}
            getAsset={getAsset}
            unlockedRoomIds={unlockedRoomIds}
            layoutsByRoom={layoutsByRoom}
            finishedBooks={finishedBooks}
            displayedTreasuresByRoom={displayedTreasuresByRoom}
            selectedRoomId={showChooserPanel ? effectiveSelected : null}
            onSelectRoom={handleSelectRoomFromHouse}
            unclaimedKeys={unclaimedKeys}
          />
        </div>
      </ArchFrame>

      {/* Right / Secondary panel: Room Chooser (Board 07!) OR Quick Actions & Progress */}
      <ArchFrame soft>
        {showChooserPanel ? (
          <div style={{ display: 'grid', gap: '14px', textAlign: 'center' }} data-testid="house-room-chooser-panel">
            <RibbonBanner
              as="h2"
              title={unclaimedKeys === 1 ? 'One new room!' : `${unclaimedKeys} new rooms!`}
            />

            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
              <BrassKeyIcon size={34} />
              <span className="oms-help" style={{ color: 'var(--oms-ink-soft)', fontWeight: 700 }}>
                Choose any locked room to open forever
              </span>
            </div>

            <div style={{ display: 'grid', gap: '12px' }}>
              {visibleLockedCandidates.map((roomId) => {
                const def = ROOM_BY_ID[roomId];
                const art = roomsById[roomId];
                const isSelected = effectiveSelected === roomId;
                return (
                  <button
                    key={roomId}
                    type="button"
                    onClick={() => {
                      setSelectedLockedId(roomId);
                      setUnlockError(null);
                    }}
                    className={`oms-card ${isSelected ? 'oms-card--selected' : ''}`}
                    style={{
                      padding: '10px',
                      cursor: 'pointer',
                      display: 'grid',
                      gap: '8px',
                      textAlign: 'center',
                    }}
                    aria-pressed={isSelected}
                    data-testid={`desktop-choose-card-${roomId}`}
                  >
                    {art ? (
                      <RoomScene
                        room={art}
                        getAsset={getAsset}
                        equippedSlots={art.lookA}
                        instanceSalt={`chooser-${roomId}`}
                        style={{ borderRadius: '14px' }}
                      />
                    ) : null}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                      }}
                    >
                      <BrassStarIcon size={15} />
                      <strong style={{ fontSize: '1.05rem' }}>{def.name}</strong>
                      <BrassStarIcon size={15} />
                    </div>
                    <span className="oms-help">
                      Storey {def.storey} · {def.position} · {def.family}
                    </span>
                  </button>
                );
              })}
            </div>

            {orderedLocked.length > 2 ? (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <LeafSprig />
                <StoryButton
                  variant="ghost"
                  small
                  onClick={() => setShowAllLocked((v) => !v)}
                  testId="desktop-choose-see-all"
                >
                  {showAllLocked
                    ? 'Show fewer'
                    : `See all ${orderedLocked.length} remaining rooms`}
                </StoryButton>
                <LeafSprig flip />
              </div>
            ) : null}

            {unlockError ? (
              <div className="oms-alert oms-alert--error" role="alert">
                {unlockError}
              </div>
            ) : null}

            <div style={{ display: 'grid', gap: '8px' }}>
              <StoryButton
                variant="primary"
                full
                disabled={unlocking || !effectiveSelected}
                onClick={handleConfirmUnlock}
                testId="desktop-choose-room-btn"
              >
                {unlocking
                  ? 'Opening room...'
                  : effectiveSelected
                    ? `Choose ${ROOM_BY_ID[effectiveSelected].name}`
                    : 'Choose room'}
              </StoryButton>
              <StoryButton
                variant="ghost"
                full
                disabled={unlocking}
                onClick={() => setChoosingDeferred(true)}
                testId="desktop-choose-later-btn"
              >
                Choose later
              </StoryButton>
            </div>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '14px' }}>
            <RibbonBanner as="h2" title="Your House" />

            <div className="oms-card" style={{ display: 'grid', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="oms-help">Available points</span>
                <strong style={{ fontSize: '1.15rem' }}>{availablePoints}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="oms-help">Lifetime points</span>
                <strong style={{ fontSize: '1.15rem' }}>{lifetimePoints}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="oms-help">Open rooms</span>
                <strong style={{ fontSize: '1.15rem' }}>{unlockedRoomIds.size} / 15</strong>
              </div>
              {nextThreshold !== null ? (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="oms-help">Next room at</span>
                  <strong>{nextThreshold} lifetime pts</strong>
                </div>
              ) : null}
            </div>

            {canChooseRoom ? (
              <StoryButton
                variant="primary"
                full
                onClick={() => setChoosingDeferred(false)}
                testId="resume-choose-room-btn"
              >
                <BrassKeyIcon size={20} />
                <span>
                  Choose a new room ({unclaimedKeys}{' '}
                  {unclaimedKeys === 1 ? 'key' : 'keys'} waiting)
                </span>
              </StoryButton>
            ) : null}

            <div style={{ display: 'grid', gap: '10px' }}>
              <StoryLinkButton href="/rooms/living-room" variant="primary" full>
                Enter Living Room
              </StoryLinkButton>
              <StoryLinkButton href="/books" variant="secondary" full>
                Open My bookshelf ({finishedBooks.length} finished)
              </StoryLinkButton>
              <StoryLinkButton href="/books/find" variant="secondary" full>
                Find a book
              </StoryLinkButton>
              <StoryLinkButton href="/treasures" variant="secondary" full>
                My treasures
              </StoryLinkButton>
              <StoryLinkButton href="/visits" variant="secondary" full>
                House visits
              </StoryLinkButton>
            </div>
          </div>
        )}
      </ArchFrame>
    </div>
  );
}
