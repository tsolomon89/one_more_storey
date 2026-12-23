'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import type { RoomId } from '@/artwork/types';
import { isRoomId, ROOM_BY_ID } from '@/config/balance';
import { TREASURE_MAP } from '@/domain/treasures';
import type { GuestBookSpineDto, GuestRoomDto } from '@/domain/visits';
import { AppShell } from '@/components/AppShell';
import {
  ArchFrame,
  LoadingParchment,
  RibbonBanner,
  StoryButton,
  StoryLinkButton,
} from '@/components/StorybookChrome';
import { apiFetch, ClientApiError } from '@/components/client-api';
import {
  getClientAssetById,
  getClientRoomArt,
  resolveBookCoverSvg,
} from '@/rendering/artwork-client';
import { RoomScene, type DisplayedTreasureItem } from '@/rendering/RoomScene';
import { BookCoverView } from '@/rendering/BookCoverView';
import type { FinishedBookSpine } from '@/rendering/LivingRoomShelf';

const GUEST_RECHECK_INTERVAL_MS = 20_000;

interface GuestRoomApiPayload {
  guest: {
    mode: 'guest';
    ownerPlayerId: string;
    ownerDisplayName: string;
    shareFinishedBooks: boolean;
    openRoomIds: RoomId[];
    room: GuestRoomDto;
    finishedBookCount: number;
    shelfSpines: GuestBookSpineDto[];
  };
}

export default function VisitGuestRoomPage() {
  const params = useParams<{ roomId: string }>();
  const router = useRouter();
  const rawRoomId = params?.roomId ?? '';
  const validRoomId: RoomId | null = isRoomId(rawRoomId) ? rawRoomId : null;
  const roomArt = validRoomId ? getClientRoomArt(validRoomId) : undefined;

  const [guest, setGuest] = useState<GuestRoomApiPayload['guest'] | null>(null);
  const [loading, setLoading] = useState(true);
  const [endedMsg, setEndedMsg] = useState<string | null>(null);

  const loadRoom = useCallback(
    async (background = false) => {
      if (!validRoomId) {
        setLoading(false);
        return;
      }
      try {
        const res = await apiFetch<GuestRoomApiPayload>(
          `/api/visits/guest/rooms/${encodeURIComponent(validRoomId)}`,
        );
        setGuest(res.guest);
        setEndedMsg(null);
      } catch (err) {
        if (err instanceof ClientApiError) {
          if (err.status === 401 && err.code === 'UNAUTHENTICATED') {
            router.replace('/login');
            return;
          }
          setGuest(null);
          setEndedMsg(err.message || 'This house visit is no longer active.');
        } else if (!background) {
          setEndedMsg('Could not load this room right now.');
        }
      } finally {
        setLoading(false);
      }
    },
    [router, validRoomId],
  );

  useEffect(() => {
    void loadRoom(false);
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void loadRoom(true);
      }
    }, GUEST_RECHECK_INTERVAL_MS);
    const onFocus = () => {
      if (document.visibilityState === 'visible') {
        void loadRoom(true);
      }
    };
    document.addEventListener('visibilitychange', onFocus);
    window.addEventListener('focus', onFocus);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onFocus);
      window.removeEventListener('focus', onFocus);
    };
  }, [loadRoom]);

  const handleGoHome = async () => {
    try {
      await apiFetch('/api/visits/exit', { method: 'POST' });
    } catch {
      // ignore
    } finally {
      setGuest(null);
      router.push('/house');
    }
  };

  const displayedTreasures = useMemo<DisplayedTreasureItem[]>(() => {
    if (!guest) return [];
    return guest.room.displayedTreasures.map((t) => ({
      treasureId: t.treasureId,
      assetId: TREASURE_MAP[t.treasureId]?.assetId ?? `awards-${t.treasureId}`,
      name: TREASURE_MAP[t.treasureId]?.name ?? t.treasureId,
      slotId: t.slotId,
    }));
  }, [guest]);

  const shelfSpines = useMemo<FinishedBookSpine[]>(() => {
    if (!guest) return [];
    return guest.shelfSpines.map((s) => ({
      workId: s.id,
      title: s.title ?? '',
      author: s.author ?? null,
      colourSeed: s.colourSeed,
    }));
  }, [guest]);

  if (!validRoomId || !roomArt) {
    return (
      <AppShell twilight guestMode>
        <div style={{ maxWidth: '460px', margin: '32px auto', display: 'grid', gap: '12px' }}>
          <div className="oms-alert oms-alert--error">Room not found.</div>
          <StoryLinkButton href="/visits/guest" variant="primary" full>
            Back to visited house
          </StoryLinkButton>
        </div>
      </AppShell>
    );
  }

  if (loading) {
    return (
      <AppShell twilight guestMode>
        <LoadingParchment label={`Looking into ${ROOM_BY_ID[validRoomId].name}...`} />
      </AppShell>
    );
  }

  if (endedMsg || !guest) {
    return (
      <AppShell twilight guestMode>
        <div style={{ maxWidth: '480px', margin: '32px auto' }}>
          <ArchFrame>
            <div style={{ display: 'grid', gap: '14px', textAlign: 'center' }} data-testid="visit-ended-card">
              <RibbonBanner title="Visit ended" />
              <p style={{ color: 'var(--oms-ink-soft)' }}>
                {endedMsg ?? 'This house visit is no longer active.'}
              </p>
              <StoryLinkButton href="/visits/enter" variant="primary" full>
                Enter a house key
              </StoryLinkButton>
              <StoryLinkButton href="/house" variant="secondary" full>
                Go home
              </StoryLinkButton>
            </div>
          </ArchFrame>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell twilight guestMode>
      <div style={{ maxWidth: '700px', margin: '0 auto', display: 'grid', gap: '16px' }} data-testid="visit-guest-room">
        <ArchFrame>
          <div style={{ display: 'grid', gap: '14px' }}>
            <div style={{ textAlign: 'center', display: 'grid', gap: '8px', justifyItems: 'center' }}>
              <RibbonBanner
                title="Visiting"
                subtitle={`${guest.ownerDisplayName}'s ${roomArt.name}`}
              />
              <span className="oms-badge oms-badge--guest" data-testid="guest-room-badge">
                &#9733; Guest &#9733;
              </span>
            </div>

            <RoomScene
              room={roomArt}
              getAsset={getClientAssetById}
              equippedSlots={guest.room.equipped}
              finishedBooks={validRoomId === 'living-room' ? shelfSpines : undefined}
              anonymousBookshelf={!guest.shareFinishedBooks}
              displayedTreasures={displayedTreasures}
              instanceSalt={`guest-${validRoomId}`}
            />

            {validRoomId === 'living-room' && guest.shareFinishedBooks && guest.shelfSpines.length > 0 ? (
              <section
                className="oms-card"
                style={{ display: 'grid', gap: '10px' }}
                data-testid="guest-room-shared-books"
              >
                <h2 style={{ fontSize: '1.05rem' }}>Finished books on this shelf</h2>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(145px, 1fr))',
                    gap: '10px',
                  }}
                >
                  {guest.shelfSpines.map((book) => (
                    <div
                      key={book.id}
                      style={{ display: 'flex', gap: '8px', alignItems: 'center' }}
                    >
                      <BookCoverView
                        title={book.title ?? 'Book'}
                        author={book.author}
                        coverUrl={book.coverUrl}
                        svgAsset={resolveBookCoverSvg(book.coverUrl)}
                        size="sm"
                      />
                      <div style={{ minWidth: 0 }}>
                        <strong style={{ fontSize: '0.86rem', overflowWrap: 'anywhere' }}>
                          {book.title}
                        </strong>
                        {book.author ? (
                          <div className="oms-help" style={{ overflowWrap: 'anywhere' }}>
                            {book.author}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            <div style={{ display: 'grid', gap: '10px' }}>
              <StoryLinkButton href="/visits/guest" variant="secondary" full>
                Back to {guest.ownerDisplayName}&apos;s house
              </StoryLinkButton>
              <StoryButton variant="primary" full onClick={handleGoHome} testId="guest-room-go-home-btn">
                Go home
              </StoryButton>
            </div>
          </div>
        </ArchFrame>
      </div>
    </AppShell>
  );
}
