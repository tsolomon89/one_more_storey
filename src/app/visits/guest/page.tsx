'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { RoomId } from '@/artwork/types';
import { TREASURE_MAP } from '@/domain/treasures';
import type { GuestHouseProjection } from '@/domain/visits';
import { AppShell } from '@/components/AppShell';
import {
  ArchFrame,
  LoadingParchment,
  RibbonBanner,
  StoryButton,
  StoryLinkButton,
} from '@/components/StorybookChrome';
import { apiFetch, ClientApiError } from '@/components/client-api';
import { getClientAssetById, resolveBookCoverSvg, ROOMS_BY_ID } from '@/rendering/artwork-client';
import { HouseCutaway } from '@/rendering/HouseCutaway';
import { BookCoverView } from '@/rendering/BookCoverView';
import type { DisplayedTreasureItem } from '@/rendering/RoomScene';
import type { FinishedBookSpine } from '@/rendering/LivingRoomShelf';

const GUEST_RECHECK_INTERVAL_MS = 20_000;

/**
 * Read-only Guest House view matching Board 05 screen 3:
 * - Persistent "Guest" badge & "Go home" button
 * - Zero editing, decorating, buying, or logging controls
 * - Periodic (20s) + foreground/visibility recheck that immediately clears view & covers on access loss
 */
export default function VisitGuestHousePage() {
  const router = useRouter();
  const [guest, setGuest] = useState<GuestHouseProjection | null>(null);
  const [loading, setLoading] = useState(true);
  const [endedMessage, setEndedMessage] = useState<string | null>(null);

  const fetchGuest = useCallback(
    async (background = false) => {
      try {
        const res = await apiFetch<{ guest: GuestHouseProjection }>('/api/visits/guest');
        setGuest(res.guest);
        setEndedMessage(null);
      } catch (err) {
        if (err instanceof ClientApiError) {
          if (err.status === 401 && err.code === 'UNAUTHENTICATED') {
            router.replace('/login');
            return;
          }
          // Immediately clear all guest state & any previously displayed covers!
          setGuest(null);
          setEndedMessage(
            err.message || 'This house visit has ended. Enter the house key to visit again.',
          );
        } else if (!background) {
          setEndedMessage('Could not check this house visit right now.');
        }
      } finally {
        setLoading(false);
      }
    },
    [router],
  );

  useEffect(() => {
    void fetchGuest(false);

    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void fetchGuest(true);
      }
    }, GUEST_RECHECK_INTERVAL_MS);

    const onVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        void fetchGuest(true);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityOrFocus);
    window.addEventListener('focus', onVisibilityOrFocus);

    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibilityOrFocus);
      window.removeEventListener('focus', onVisibilityOrFocus);
    };
  }, [fetchGuest]);

  const handleGoHome = async () => {
    try {
      await apiFetch('/api/visits/exit', { method: 'POST' });
    } catch {
      // Safe to return home even if grant already ended
    } finally {
      setGuest(null);
      router.push('/house');
    }
  };

  const unlockedRoomIds = useMemo(
    () => new Set<RoomId>(guest?.openRoomIds ?? []),
    [guest?.openRoomIds],
  );

  const layoutsByRoom = useMemo(() => {
    const out: Partial<Record<RoomId, Readonly<Record<string, string>>>> = {};
    if (!guest) return out;
    for (const [rid, room] of Object.entries(guest.rooms)) {
      out[rid as RoomId] = room.equipped;
    }
    return out;
  }, [guest]);

  const displayedTreasuresByRoom = useMemo(() => {
    const out: Partial<Record<RoomId, readonly DisplayedTreasureItem[]>> = {};
    if (!guest) return out;
    for (const [rid, room] of Object.entries(guest.rooms)) {
      out[rid as RoomId] = room.displayedTreasures.map((t) => ({
        treasureId: t.treasureId,
        assetId: TREASURE_MAP[t.treasureId]?.assetId ?? `awards-${t.treasureId}`,
        name: TREASURE_MAP[t.treasureId]?.name ?? t.treasureId,
        slotId: t.slotId,
      }));
    }
    return out;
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

  if (loading) {
    return (
      <AppShell twilight guestMode>
        <LoadingParchment label="Stepping inside as a guest..." />
      </AppShell>
    );
  }

  if (endedMessage || !guest) {
    return (
      <AppShell twilight guestMode>
        <div style={{ maxWidth: '480px', margin: '32px auto' }}>
          <ArchFrame>
            <div style={{ display: 'grid', gap: '14px', textAlign: 'center' }} data-testid="visit-ended-card">
              <RibbonBanner title="Visit ended" />
              <p style={{ color: 'var(--oms-ink-soft)' }}>
                {endedMessage ?? 'This house is closed to visitors right now.'}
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
      <div style={{ maxWidth: '820px', margin: '0 auto', display: 'grid', gap: '16px' }} data-testid="visit-guest-house">
        <ArchFrame soft>
          <div style={{ display: 'grid', gap: '14px' }}>
            <div style={{ textAlign: 'center', display: 'grid', gap: '8px', justifyItems: 'center' }}>
              <RibbonBanner title="Visiting" subtitle={`${guest.ownerDisplayName}'s house (${guest.ownerPlayerId})`} />
              <span className="oms-badge oms-badge--guest" data-testid="guest-view-badge">
                &#9733; Guest · View only &#9733;
              </span>
            </div>

            <HouseCutaway
              roomsById={ROOMS_BY_ID}
              getAsset={getClientAssetById}
              unlockedRoomIds={unlockedRoomIds}
              layoutsByRoom={layoutsByRoom}
              finishedBooks={shelfSpines}
              anonymousBookshelf={!guest.shareFinishedBooks}
              displayedTreasuresByRoom={displayedTreasuresByRoom}
              onSelectRoom={(roomId) => {
                if (unlockedRoomIds.has(roomId)) {
                  router.push(`/visits/guest/${encodeURIComponent(roomId)}`);
                }
              }}
            />

            {/* Shared finished covers ONLY when owner explicitly enabled sharing */}
            {guest.shareFinishedBooks && guest.shelfSpines.length > 0 ? (
              <section
                className="oms-card"
                style={{ display: 'grid', gap: '10px' }}
                data-testid="guest-shared-books"
              >
                <h2 style={{ fontSize: '1.08rem' }}>
                  {guest.ownerDisplayName}&apos;s finished books
                </h2>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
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
                        <strong style={{ fontSize: '0.88rem', overflowWrap: 'anywhere' }}>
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

            <StoryButton
              variant="primary"
              full
              onClick={handleGoHome}
              testId="guest-go-home-btn"
            >
              Go home
            </StoryButton>
          </div>
        </ArchFrame>
      </div>
    </AppShell>
  );
}
