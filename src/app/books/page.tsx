'use client';

import React, { Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AppShell, type ShellSummary } from '@/components/AppShell';
import {
  BookshelfView,
  type BookshelfTab,
  type ShelfBookItem,
} from '@/components/BookshelfView';
import { LoadingParchment, StoryButton } from '@/components/StorybookChrome';
import { apiFetch, ClientApiError } from '@/components/client-api';
import { resolveBookCoverSvg } from '@/rendering/artwork-client';

interface BooksListApiItem {
  workId: string;
  title: string;
  author: string;
  coverUrl: string | null;
  status: 'want_to_read' | 'reading' | 'finished';
  isFavourite: boolean;
  completedCount: number;
  lastCompletedAt: string | null;
  hasPending: boolean;
  activeAttempt: {
    percentRead: number | null;
  } | null;
  nextQuote: {
    status: 'known' | 'pending';
    points: number | null;
  };
}

interface HouseMini {
  reader: { displayName: string };
  wallet: { lifetimePoints: number; availablePoints: number };
  milestones: { unclaimedKeysCount: number; nextThresholdPoints: number | null };
  treasures: { earnedIds: string[] };
}

function BooksPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawTab = searchParams?.get('tab') ?? 'reading';
  const initialTab: BookshelfTab =
    rawTab === 'finished' || rawTab === 'want_to_read' || rawTab === 'favourites'
      ? rawTab
      : 'reading';

  const [books, setBooks] = useState<BooksListApiItem[]>([]);
  const [house, setHouse] = useState<HouseMini | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadBooks = useCallback(async () => {
    setErrorMsg(null);
    try {
      const [booksRes, houseRes] = await Promise.all([
        apiFetch<{ books: BooksListApiItem[] }>('/api/books?tab=all'),
        apiFetch<HouseMini>('/api/house'),
      ]);
      setBooks(booksRes.books);
      setHouse(houseRes);
    } catch (err) {
      if (err instanceof ClientApiError) {
        if (err.kind === 'unauthorized') {
          router.replace('/login');
          return;
        }
        if (err.kind === 'forbidden') {
          router.replace('/parent');
          return;
        }
        setErrorMsg(err.message);
      } else {
        setErrorMsg('Could not load your bookshelf right now.');
      }
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    void loadBooks();
  }, [loadBooks]);

  const mappedBooks = useMemo<ShelfBookItem[]>(() => {
    return books.map((b) => ({
      workId: b.workId,
      title: b.title,
      author: b.author,
      coverUrl: b.coverUrl,
      coverSvgAsset: resolveBookCoverSvg(b.coverUrl),
      status: b.status,
      isFavourite: b.isFavourite,
      readCount: b.completedCount,
      hasPendingAward: b.hasPending,
      percentRead: b.activeAttempt?.percentRead ?? null,
      lastCompletedAt: b.lastCompletedAt,
      nextAwardPoints: b.nextQuote.points,
      nextAwardPending: b.nextQuote.status === 'pending',
    }));
  }, [books]);

  const handleToggleFavourite = useCallback(
    async (workId: string, nextValue: boolean) => {
      await apiFetch(`/api/books/${encodeURIComponent(workId)}`, {
        method: 'PATCH',
        body: { isFavourite: nextValue },
      });
      await loadBooks();
    },
    [loadBooks],
  );

  const summary: ShellSummary | null = house
    ? {
        displayName: house.reader.displayName,
        role: 'reader',
        availablePoints: house.wallet.availablePoints,
        lifetimePoints: house.wallet.lifetimePoints,
        unclaimedKeys: house.milestones.unclaimedKeysCount,
        nextThreshold: house.milestones.nextThresholdPoints,
      }
    : null;

  if (loading) {
    return (
      <AppShell summary={summary}>
        <LoadingParchment label="Opening your bookshelf..." />
      </AppShell>
    );
  }

  if (errorMsg) {
    return (
      <AppShell summary={summary}>
        <div style={{ maxWidth: '460px', margin: '32px auto', display: 'grid', gap: '12px' }}>
          <div className="oms-alert oms-alert--error" role="alert">
            {errorMsg}
          </div>
          <StoryButton variant="primary" full onClick={() => void loadBooks()}>
            Try again
          </StoryButton>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell summary={summary}>
      <BookshelfView
        books={mappedBooks}
        initialTab={initialTab}
        showGoldenBookmarkOnFirstFinished={Boolean(
          house?.treasures.earnedIds.includes('golden-bookmark'),
        )}
        onToggleFavourite={handleToggleFavourite}
      />
    </AppShell>
  );
}

export default function BooksPage() {
  return (
    <Suspense fallback={<LoadingParchment label="Opening your bookshelf..." />}>
      <BooksPageInner />
    </Suspense>
  );
}
