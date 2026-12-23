'use client';

import React, { useMemo, useState } from 'react';
import type { RoomArtDefinition, RoomId, SvgAssetDef } from '@/artwork/types';
import { ROOM_BY_ID, ROOM_IDS } from '@/config/balance';
import { BookCoverView } from '@/rendering/BookCoverView';
import { RoomScene } from '@/rendering/RoomScene';
import {
  ArchFrame,
  BrassKeyIcon,
  BrassStarIcon,
  LeafSprig,
  RibbonBanner,
  StoryButton,
  StoryLinkButton,
} from './StorybookChrome';

export interface FinishQuoteInfo {
  status: 'known' | 'pending';
  points: number | null;
  readingOrdinal: number;
  settingsVersion: number;
}

export interface FinishCommitResult {
  attemptId: string;
  pricingStatus: 'settled' | 'pending';
  pointsAwarded: number | null;
  availablePoints: number;
  lifetimePoints: number;
  newlyEarnedKeys: number;
  unclaimedKeys: number;
  newlyEarnedTreasures: Array<{ id: string; name: string }>;
}

export interface FinishFlowViewProps {
  workId: string;
  title: string;
  author: string | null;
  coverUrl: string | null;
  coverSvgAsset?: SvgAssetDef | null;
  percentRead?: number | null;
  quote: FinishQuoteInfo;
  /** Optional pre-committed celebration result (e.g. if arriving directly on celebration state). */
  initialResult?: FinishCommitResult | null;
  /** Optional initial step for deep links or deterministic states. */
  initialStep?: 'ready' | 'celebrate' | 'choose';
  unlockedRoomIds: ReadonlySet<RoomId>;
  roomsById: Readonly<Partial<Record<RoomId, RoomArtDefinition>>>;
  getAsset: (assetId: string) => SvgAssetDef | undefined;
  onConfirmFinish: () => Promise<FinishCommitResult>;
  onUnlockRoom: (roomId: RoomId) => Promise<void>;
}

/**
 * Three-stage Finishing a Book flow matching Board 03 screens 1-3:
 * 1. Ready to finish confirmation (with explicit Cancel, never pays before confirm)
 * 2. Celebration ("Book finished! +40 points" or "On your shelf · points pending", treasure toast)
 * 3. Room choice ("A new room!" with live RoomScene previews, "See all", "Open room", "Choose later")
 */
export function FinishFlowView({
  workId,
  title,
  author,
  coverUrl,
  coverSvgAsset,
  percentRead,
  quote,
  initialResult = null,
  initialStep = 'ready',
  unlockedRoomIds,
  roomsById,
  getAsset,
  onConfirmFinish,
  onUnlockRoom,
}: FinishFlowViewProps) {
  const [step, setStep] = useState<'ready' | 'celebrate' | 'choose'>(
    initialResult ? (initialStep === 'choose' ? 'choose' : 'celebrate') : initialStep,
  );
  const [result, setResult] = useState<FinishCommitResult | null>(initialResult);
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showAllRooms, setShowAllRooms] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState<RoomId | null>(null);

  const lockedRooms = useMemo(
    () => ROOM_IDS.filter((id) => !unlockedRoomIds.has(id)),
    [unlockedRoomIds],
  );

  // Featured preview candidates (Enchanted Library, Observatory, Art Studio first if locked, matching Board 03!)
  const orderedLockedRooms = useMemo(() => {
    const preferred: RoomId[] = ['enchanted-library', 'observatory', 'art-studio', 'secret-garden'];
    const head = preferred.filter((id) => lockedRooms.includes(id));
    const tail = lockedRooms.filter((id) => !head.includes(id));
    return [...head, ...tail];
  }, [lockedRooms]);

  const visibleCandidates = showAllRooms ? orderedLockedRooms : orderedLockedRooms.slice(0, 3);
  const effectiveSelectedRoom = selectedRoomId ?? visibleCandidates[0] ?? null;

  const handleConfirm = async () => {
    if (busy) return;
    setErrorMsg(null);
    setBusy(true);
    try {
      const committed = await onConfirmFinish();
      setResult(committed);
      setStep('celebrate');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not finish this book right now.');
    } finally {
      setBusy(false);
    }
  };

  const handleOpenRoom = async () => {
    if (!effectiveSelectedRoom || busy) return;
    setErrorMsg(null);
    setBusy(true);
    try {
      await onUnlockRoom(effectiveSelectedRoom);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not open that room right now.');
      setBusy(false);
    }
  };

  // Screen 3: Choose a room ("A new room!")
  if (step === 'choose') {
    return (
      <div style={{ maxWidth: '580px', margin: '0 auto' }}>
        <ArchFrame>
          <div style={{ display: 'grid', gap: '14px', textAlign: 'center' }}>
            <RibbonBanner title="A new room!" />
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
              <BrassKeyIcon size={34} />
              <span style={{ fontWeight: 700, color: 'var(--oms-ink-soft)' }}>
                Pick any room in the house to light up
              </span>
            </div>

            {lockedRooms.length === 0 ? (
              <div className="oms-card">
                <p style={{ fontWeight: 700 }}>Every room in your house is already open!</p>
                <div style={{ marginTop: '12px' }}>
                  <StoryLinkButton href="/house" variant="primary" full>
                    Go to My house
                  </StoryLinkButton>
                </div>
              </div>
            ) : (
              <>
                <div style={{ display: 'grid', gap: '12px' }} data-testid="room-choice-cards">
                  {visibleCandidates.map((roomId) => {
                    const def = ROOM_BY_ID[roomId];
                    const art = roomsById[roomId];
                    const isSelected = effectiveSelectedRoom === roomId;
                    return (
                      <button
                        key={roomId}
                        type="button"
                        onClick={() => setSelectedRoomId(roomId)}
                        className={`oms-card ${isSelected ? 'oms-card--selected' : ''}`}
                        style={{
                          padding: '10px',
                          cursor: 'pointer',
                          display: 'grid',
                          gap: '8px',
                          textAlign: 'center',
                        }}
                        aria-pressed={isSelected}
                        data-testid={`choose-room-option-${roomId}`}
                      >
                        {art ? (
                          <RoomScene
                            room={art}
                            getAsset={getAsset}
                            equippedSlots={art.lookA}
                            instanceSalt={`preview-${roomId}`}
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
                          <BrassStarIcon size={16} />
                          <strong style={{ fontSize: '1.08rem' }}>{def.name}</strong>
                          <BrassStarIcon size={16} />
                        </div>
                        <span className="oms-help">
                          Storey {def.storey} · {def.family} · {def.feature}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {orderedLockedRooms.length > 3 ? (
                  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                    <LeafSprig />
                    <StoryButton
                      variant="ghost"
                      small
                      onClick={() => setShowAllRooms((v) => !v)}
                      testId="choose-room-see-all"
                    >
                      {showAllRooms
                        ? 'Show fewer'
                        : `See all (${orderedLockedRooms.length} rooms)`}
                    </StoryButton>
                    <LeafSprig flip />
                  </div>
                ) : null}

                {errorMsg ? (
                  <div className="oms-alert oms-alert--error" role="alert">
                    {errorMsg}
                  </div>
                ) : null}

                <div style={{ display: 'grid', gap: '10px' }}>
                  <StoryButton
                    variant="primary"
                    full
                    disabled={busy || !effectiveSelectedRoom}
                    onClick={handleOpenRoom}
                    testId="open-room-confirm-btn"
                  >
                    {busy
                      ? 'Opening room...'
                      : effectiveSelectedRoom
                        ? `Open ${ROOM_BY_ID[effectiveSelectedRoom].name}`
                        : 'Open room'}
                  </StoryButton>
                  <StoryLinkButton href="/house" variant="secondary" full testId="choose-later-btn">
                    Choose later
                  </StoryLinkButton>
                </div>
              </>
            )}
          </div>
        </ArchFrame>
      </div>
    );
  }

  // Screen 2: Celebration ("Book finished! +40 points" or "On your shelf · points pending")
  if (step === 'celebrate' && result) {
    const hasKey = result.unclaimedKeys > 0 && lockedRooms.length > 0;
    return (
      <div style={{ maxWidth: '540px', margin: '0 auto' }}>
        <ArchFrame>
          <div style={{ display: 'grid', gap: '16px', textAlign: 'center' }} data-testid="finish-celebration">
            <RibbonBanner title="Book finished!" />

            <div style={{ display: 'grid', justifyItems: 'center', gap: '8px' }}>
              <BookCoverView
                title={title}
                author={author}
                coverUrl={coverUrl}
                svgAsset={coverSvgAsset}
                size="lg"
                showGoldenBookmark={result.newlyEarnedTreasures.some(
                  (t) => t.id === 'golden-bookmark',
                )}
              />
              <div className="oms-wood-plank" style={{ maxWidth: '300px' }} aria-hidden="true" />
            </div>

            {result.pricingStatus === 'settled' ? (
              <div
                style={{ display: 'grid', gap: '4px', justifyItems: 'center' }}
                data-testid="celebrate-points"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <LeafSprig />
                  <span style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--oms-ink)' }}>
                    +{result.pointsAwarded ?? 0} points
                  </span>
                  <LeafSprig flip />
                </div>
                <span className="oms-help">
                  {result.availablePoints} available · {result.lifetimePoints} lifetime
                </span>
              </div>
            ) : (
              <div className="oms-alert oms-alert--warn" data-testid="celebrate-pending">
                <strong>On your shelf · points pending</strong>
                <p className="oms-help" style={{ marginTop: '4px', color: 'inherit' }}>
                  Your finish is safely recorded! Once a parent picks the word band, your points
                  will arrive automatically.
                </p>
              </div>
            )}

            {result.newlyEarnedTreasures.length > 0 ? (
              <div className="oms-alert oms-alert--success" data-testid="newly-earned-treasures">
                <strong>
                  New treasure earned:{' '}
                  {result.newlyEarnedTreasures.map((t) => t.name).join(', ')}!
                </strong>
              </div>
            ) : null}

            <div style={{ display: 'grid', gap: '10px' }}>
              {hasKey ? (
                <StoryButton
                  variant="primary"
                  full
                  onClick={() => setStep('choose')}
                  testId="choose-a-room-btn"
                >
                  Choose a room
                </StoryButton>
              ) : null}

              <StoryLinkButton
                href="/books?tab=finished"
                variant={hasKey ? 'secondary' : 'primary'}
                full
                testId="see-my-shelf-btn"
              >
                See my shelf
              </StoryLinkButton>

              <StoryLinkButton href="/rooms/living-room/decorate" variant="secondary" full>
                Decorate
              </StoryLinkButton>
            </div>
          </div>
        </ArchFrame>
      </div>
    );
  }

  // Screen 1: Ready to finish confirmation (still unpaid; explicit Cancel)
  return (
    <div style={{ maxWidth: '540px', margin: '0 auto' }}>
      <ArchFrame>
        <div style={{ display: 'grid', gap: '16px', textAlign: 'center' }} data-testid="finish-ready">
          <RibbonBanner title={title} subtitle="Ready to finish this book?" />

          <div style={{ display: 'grid', justifyItems: 'center', gap: '8px' }}>
            <BookCoverView
              title={title}
              author={author}
              coverUrl={coverUrl}
              svgAsset={coverSvgAsset}
              size="lg"
            />
            <div className="oms-wood-plank" style={{ maxWidth: '300px' }} aria-hidden="true" />
          </div>

          <div className="oms-progress-track" aria-hidden="true">
            <div
              className="oms-progress-fill"
              style={{ width: `${Math.max(85, percentRead ?? 95)}%` }}
            />
          </div>

          <div className="oms-card" style={{ display: 'grid', gap: '6px' }}>
            {quote.status === 'known' ? (
              <>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    fontSize: '1.2rem',
                    fontWeight: 700,
                  }}
                >
                  <BrassStarIcon size={22} />
                  <span>
                    Finishing now awards +{quote.points}{' '}
                    {quote.points === 1 ? 'point' : 'points'}
                  </span>
                </div>
                <span className="oms-help">
                  {quote.readingOrdinal === 1
                    ? 'First completion for this story.'
                    : `Read #${quote.readingOrdinal} for this story.`}
                </span>
              </>
            ) : (
              <>
                <strong>On your shelf · points pending</strong>
                <span className="oms-help">
                  This book does not have a word band yet, so your finish will save now and a
                  parent can set the band later.
                </span>
              </>
            )}
          </div>

          {errorMsg ? (
            <div className="oms-alert oms-alert--error" role="alert">
              {errorMsg}
            </div>
          ) : null}

          <div style={{ display: 'grid', gap: '10px' }}>
            <StoryButton
              variant="primary"
              full
              disabled={busy}
              onClick={handleConfirm}
              testId="confirm-finish-btn"
            >
              {busy ? 'Finishing...' : 'I finished it!'}
            </StoryButton>
            <StoryLinkButton
              href={`/books/${encodeURIComponent(workId)}/log`}
              variant="secondary"
              full
              testId="cancel-finish-btn"
            >
              Cancel
            </StoryLinkButton>
          </div>
        </div>
      </ArchFrame>
    </div>
  );
}
