'use client';

import React, { useState } from 'react';
import type { RoomArtDefinition, RoomId, SvgAssetDef } from '@/artwork/types';
import { ROOM_BY_ID } from '@/config/balance';
import { RoomScene, type DisplayedTreasureItem } from '@/rendering/RoomScene';
import type { FinishedBookSpine } from '@/rendering/LivingRoomShelf';
import {
  ArchFrame,
  BrassKeyIcon,
  RibbonBanner,
  StoryButton,
  StoryLinkButton,
} from './StorybookChrome';

export interface RoomFocusViewProps {
  room: RoomArtDefinition;
  getAsset: (assetId: string) => SvgAssetDef | undefined;
  isUnlocked: boolean;
  equippedSlots: Readonly<Record<string, string>>;
  finishedBooks?: readonly FinishedBookSpine[];
  displayedTreasures?: readonly DisplayedTreasureItem[];
  unclaimedKeys: number;
  lifetimePoints: number;
  nextThreshold: number | null;
  onOpenBookshelf?: () => void;
  onUnlockRoom?: (roomId: RoomId) => Promise<void>;
}

/**
 * Focused room view matching Board 01 screen 3 (Living Room: Open bookshelf + Decorate)
 * and locked-room preview (large art preview with Open room if key available, or points to next threshold).
 */
export function RoomFocusView({
  room,
  getAsset,
  isUnlocked,
  equippedSlots,
  finishedBooks = [],
  displayedTreasures = [],
  unclaimedKeys,
  lifetimePoints,
  nextThreshold,
  onOpenBookshelf,
  onUnlockRoom,
}: RoomFocusViewProps) {
  const def = ROOM_BY_ID[room.roomId];
  const [previewLook, setPreviewLook] = useState<'A' | 'B'>('A');
  const [unlocking, setUnlocking] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const isLivingRoom = room.roomId === 'living-room';
  const displayedSlots = isUnlocked
    ? equippedSlots
    : previewLook === 'A'
      ? room.lookA
      : room.lookB;

  const pointsRemaining =
    nextThreshold !== null ? Math.max(0, nextThreshold - lifetimePoints) : null;

  const handleOpenRoom = async () => {
    if (!onUnlockRoom || unlocking) return;
    setErrorMsg(null);
    setUnlocking(true);
    try {
      await onUnlockRoom(room.roomId);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not open this room right now.');
    } finally {
      setUnlocking(false);
    }
  };

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', display: 'grid', gap: '16px' }}>
      <ArchFrame>
        <div style={{ display: 'grid', gap: '14px' }}>
          <RibbonBanner
            title={room.name}
            subtitle={
              isUnlocked
                ? `Storey ${def.storey} · ${def.family}`
                : `Preview · Storey ${def.storey} · ${def.family}`
            }
          />

          <RoomScene
            room={room}
            getAsset={getAsset}
            equippedSlots={displayedSlots}
            finishedBooks={isLivingRoom ? finishedBooks : undefined}
            displayedTreasures={isUnlocked ? displayedTreasures : undefined}
            onBookshelfClick={isLivingRoom && isUnlocked ? onOpenBookshelf : undefined}
            instanceSalt={`focus-${room.roomId}`}
          />

          {!isUnlocked ? (
            <div style={{ display: 'grid', gap: '12px', textAlign: 'center' }} data-testid="locked-room-preview">
              {/* Toggle between the two illustrated looks while previewing (zero ownership granted!) */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <StoryButton
                  variant={previewLook === 'A' ? 'primary' : 'secondary'}
                  small
                  onClick={() => setPreviewLook('A')}
                >
                  Look A: {room.lookNames[0]}
                </StoryButton>
                <StoryButton
                  variant={previewLook === 'B' ? 'primary' : 'secondary'}
                  small
                  onClick={() => setPreviewLook('B')}
                >
                  Look B: {room.lookNames[1]}
                </StoryButton>
              </div>

              {errorMsg ? (
                <div className="oms-alert oms-alert--error" role="alert">
                  {errorMsg}
                </div>
              ) : null}

              {unclaimedKeys > 0 && onUnlockRoom ? (
                <div className="oms-card" style={{ display: 'grid', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                    <BrassKeyIcon size={28} />
                    <strong>
                      You have {unclaimedKeys} {unclaimedKeys === 1 ? 'room key' : 'room keys'} ready!
                    </strong>
                  </div>
                  <p className="oms-help">
                    Opening {room.name} uses one key and unlocks a complete starter look forever
                    without spending any points.
                  </p>
                  <StoryButton
                    variant="primary"
                    full
                    disabled={unlocking}
                    onClick={handleOpenRoom}
                    testId="open-locked-room-btn"
                  >
                    {unlocking ? 'Opening room...' : 'Open room'}
                  </StoryButton>
                </div>
              ) : (
                <div className="oms-card" style={{ display: 'grid', gap: '6px' }}>
                  <strong>This room is still closed</strong>
                  <p className="oms-help" style={{ color: 'var(--oms-ink-soft)' }}>
                    {pointsRemaining !== null
                      ? `Earn ${pointsRemaining} more lifetime ${
                          pointsRemaining === 1 ? 'point' : 'points'
                        } (reaching ${nextThreshold}) to earn your next room key.`
                      : 'Keep reading to earn more keys!'}
                  </p>
                </div>
              )}

              <StoryLinkButton href="/house" variant="secondary" full>
                Back to My house
              </StoryLinkButton>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '10px' }}>
              {isLivingRoom ? (
                <StoryLinkButton
                  href={finishedBooks.length > 0 ? '/books?tab=finished' : '/books/find'}
                  variant="primary"
                  full
                  testId="open-bookshelf-btn"
                >
                  Open bookshelf
                </StoryLinkButton>
              ) : null}

              <StoryLinkButton
                href={`/rooms/${encodeURIComponent(room.roomId)}/decorate`}
                variant="primary"
                full
                testId="decorate-room-btn"
              >
                Decorate
              </StoryLinkButton>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <StoryLinkButton href="/house" variant="secondary" full>
                  My house
                </StoryLinkButton>
                <StoryLinkButton href="/books" variant="secondary" full>
                  My books
                </StoryLinkButton>
              </div>
            </div>
          )}
        </div>
      </ArchFrame>
    </div>
  );
}
