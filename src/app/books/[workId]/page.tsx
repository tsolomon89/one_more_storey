'use client';

import React, { Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import type { Difficulty } from '@/domain/types';
import { AppShell, type ShellSummary } from '@/components/AppShell';
import { BookDetailView, type BookDetailModel } from '@/components/BookDetailView';
import { LoadingParchment, StoryButton, StoryLinkButton } from '@/components/StorybookChrome';
import { apiFetch, ClientApiError, createOperationId } from '@/components/client-api';
import { resolveBookCoverSvg } from '@/rendering/artwork-client';

interface BookDetailApiResponse {
  work: {
    id: string;
    title: string;
    author: string;
    seriesName: string | null;
    seriesOrder: number | null;
    seriesTotalVolumes: number | null;
    coverUrl: string | null;
    wordCount: number | null;
    wordBand: { minWords: number; maxWords: number | null; basePoints: number } | null;
    isConfirmedWordless: boolean;
  };
  readerBook: {
    onShelf: boolean;
    status: 'want_to_read' | 'reading' | 'finished';
    difficulty: Difficulty;
    isFavourite: boolean;
  };
  activeAttempt: {
    id: string;
    format: 'paper' | 'kindle';
    currentPage: number | null;
    totalPages: number | null;
    percentRead: number | null;
  } | null;
  history: Array<{
    attemptId: string;
    ordinal: number;
    format: 'paper' | 'kindle';
    completedAt: string;
    pricingStatus: 'unpriced' | 'pending' | 'settled';
    pointsAwarded: number | null;
    difficulty: Difficulty | null;
  }>;
  nextQuote: {
    status: 'known' | 'pending';
    points: number | null;
    readingOrdinal: number;
    isReread: boolean;
  };
}

interface HouseMini {
  reader: { displayName: string };
  wallet: { lifetimePoints: number; availablePoints: number };
  milestones: { unclaimedKeysCount: number; nextThresholdPoints: number | null };
  treasures: { earnedIds: string[] };
}

function BookDetailPageInner() {
  const params = useParams<{ workId: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const workId = params?.workId ?? '';
  const rereadPrompt = searchParams?.get('reread') === '1';

  const [detail, setDetail] = useState<BookDetailApiResponse | null>(null);
  const [house, setHouse] = useState<HouseMini | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadDetail = useCallback(async () => {
    if (!workId) {
      setLoading(false);
      return;
    }
    setErrorMsg(null);
    try {
      const [bookRes, houseRes] = await Promise.all([
        apiFetch<BookDetailApiResponse>(`/api/books/${encodeURIComponent(workId)}`),
        apiFetch<HouseMini>('/api/house'),
      ]);
      setDetail(bookRes);
      setHouse(houseRes);
    } catch (err) {
      if (err instanceof ClientApiError) {
        if (err.kind === 'unauthorized') {
          router.replace('/login');
          return;
        }
        setErrorMsg(err.message);
      } else {
        setErrorMsg('Could not load this book right now.');
      }
    } finally {
      setLoading(false);
    }
  }, [router, workId]);

  useEffect(() => {
    void loadDetail();
  }, [loadDetail]);

  const mappedBook = useMemo<BookDetailModel | null>(() => {
    if (!detail) return null;
    const band = detail.work.wordBand;
    const wordBandLabel = band
      ? `${band.minWords.toLocaleString('en-GB')}${
          band.maxWords !== null ? `–${band.maxWords.toLocaleString('en-GB')}` : '+'
        } words`
      : null;

    return {
      workId: detail.work.id,
      title: detail.work.title,
      author: detail.work.author,
      coverUrl: detail.work.coverUrl,
      coverSvgAsset: resolveBookCoverSvg(detail.work.coverUrl),
      wordCount: detail.work.wordCount,
      wordBandLabel,
      isConfirmedWordless: detail.work.isConfirmedWordless,
      seriesName: detail.work.seriesName,
      seriesOrder: detail.work.seriesOrder,
      seriesTotalVolumes: detail.work.seriesTotalVolumes,
      status: detail.readerBook.onShelf ? detail.readerBook.status : 'none',
      difficulty: detail.readerBook.difficulty,
      isFavourite: detail.readerBook.isFavourite,
      activeAttempt: detail.activeAttempt
        ? {
            attemptId: detail.activeAttempt.id,
            format: detail.activeAttempt.format,
            currentPage: detail.activeAttempt.currentPage,
            totalPages: detail.activeAttempt.totalPages,
            percentRead: detail.activeAttempt.percentRead,
          }
        : null,
      completedAttempts: detail.history.map((h) => ({
        attemptId: h.attemptId,
        ordinalForWork: h.ordinal,
        format: h.format,
        completedAt: h.completedAt,
        pricingStatus: h.pricingStatus,
        pointsAwarded: h.pointsAwarded,
        difficultySnapshot: h.difficulty,
      })),
      nextAwardQuote: {
        status: detail.nextQuote.status,
        points: detail.nextQuote.points,
        readingOrdinal: detail.nextQuote.readingOrdinal,
        isReread: detail.nextQuote.isReread,
      },
    };
  }, [detail]);

  const handleStartReading = useCallback(async () => {
    await apiFetch('/api/reading/start', {
      method: 'POST',
      operationId: createOperationId(),
      body: { workId, format: 'paper' },
    });
    router.push(`/books/${encodeURIComponent(workId)}/log?format=choose`);
  }, [router, workId]);

  const handleSaveForLater = useCallback(async () => {
    await apiFetch(`/api/books/${encodeURIComponent(workId)}`, {
      method: 'PATCH',
      body: { action: 'want_to_read' },
    });
    await loadDetail();
  }, [loadDetail, workId]);

  const handleToggleFavourite = useCallback(
    async (next: boolean) => {
      await apiFetch(`/api/books/${encodeURIComponent(workId)}`, {
        method: 'PATCH',
        body: { isFavourite: next },
      });
      await loadDetail();
    },
    [loadDetail, workId],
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
        <LoadingParchment label="Opening book details..." />
      </AppShell>
    );
  }

  if (errorMsg || !mappedBook) {
    return (
      <AppShell summary={summary}>
        <div style={{ maxWidth: '460px', margin: '32px auto', display: 'grid', gap: '12px' }}>
          <div className="oms-alert oms-alert--error" role="alert">
            {errorMsg ?? 'Book not found.'}
          </div>
          <StoryButton variant="primary" full onClick={() => void loadDetail()}>
            Try again
          </StoryButton>
          <StoryLinkButton href="/books" variant="secondary" full>
            Back to My bookshelf
          </StoryLinkButton>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell summary={summary}>
      <BookDetailView
        book={mappedBook}
        showGoldenBookmark={Boolean(house?.treasures.earnedIds.includes('golden-bookmark'))}
        rereadPromptMode={rereadPrompt}
        onStartReading={handleStartReading}
        onSaveForLater={handleSaveForLater}
        onToggleFavourite={handleToggleFavourite}
        onStartReread={handleStartReading}
      />
    </AppShell>
  );
}

export default function BookDetailPage() {
  return (
    <Suspense fallback={<LoadingParchment label="Opening book details..." />}>
      <BookDetailPageInner />
    </Suspense>
  );
}
