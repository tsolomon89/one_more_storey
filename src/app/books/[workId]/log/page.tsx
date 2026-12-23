'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { AppShell, type ShellSummary } from '@/components/AppShell';
import { ReadingLogView } from '@/components/ReadingLogView';
import { LoadingParchment, StoryButton, StoryLinkButton } from '@/components/StorybookChrome';
import { usePendingSave } from '@/components/StillToSave';
import { apiFetch, ClientApiError, createOperationId } from '@/components/client-api';
import { getClientAssetById, resolveBookCoverSvg } from '@/rendering/artwork-client';

interface BookDetailApiResponse {
  work: {
    id: string;
    title: string;
    author: string;
    coverUrl: string | null;
  };
  editions: Array<{
    format: 'paper' | 'kindle';
    pageCount: number | null;
  }>;
  activeAttempt: {
    id: string;
    format: 'paper' | 'kindle';
    currentPage: number | null;
    totalPages: number | null;
    percentRead: number | null;
  } | null;
  history: Array<{ attemptId: string }>;
}

interface HouseMini {
  reader: { displayName: string };
  wallet: { lifetimePoints: number; availablePoints: number };
  milestones: { unclaimedKeysCount: number; nextThresholdPoints: number | null };
}

function ReadingLogPageInner() {
  const params = useParams<{ workId: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { registerPending, clearPending } = usePendingSave();

  const workId = params?.workId ?? '';
  const formatParam = searchParams?.get('format');

  const [detail, setDetail] = useState<BookDetailApiResponse | null>(null);
  const [house, setHouse] = useState<HouseMini | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadData = useCallback(async () => {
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
        setErrorMsg('Could not load reading log right now.');
      }
    } finally {
      setLoading(false);
    }
  }, [router, workId]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const handleSaveProgress = useCallback(
    async (payload: {
      format: 'paper' | 'kindle';
      currentPage?: number | null;
      totalPages?: number | null;
      percentRead?: number | null;
    }) => {
      const opId = createOperationId();
      const doSave = async () => {
        if (!detail?.activeAttempt) {
          await apiFetch('/api/reading/start', {
            method: 'POST',
            operationId: opId,
            body: {
              workId,
              format: payload.format,
              totalPages: payload.totalPages ?? null,
            },
          });
        }
        await apiFetch('/api/reading/progress', {
          method: 'PATCH',
          body: {
            workId,
            format: payload.format,
            currentPage: payload.currentPage,
            totalPages: payload.totalPages,
            percentRead: payload.percentRead,
          },
        });
        clearPending(opId);
        await loadData();
      };

      try {
        await doSave();
      } catch (err) {
        if (err instanceof ClientApiError && err.kind === 'network') {
          registerPending({
            id: opId,
            label: 'Save reading progress',
            detail: 'Connection dropped before saving your place. Tap Check & retry.',
            retry: async () => {
              try {
                await doSave();
                return true;
              } catch {
                return false;
              }
            },
          });
        }
        throw err;
      }
    },
    [clearPending, detail?.activeAttempt, loadData, registerPending, workId],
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
        <LoadingParchment label="Opening reading log..." />
      </AppShell>
    );
  }

  if (errorMsg || !detail) {
    return (
      <AppShell summary={summary}>
        <div style={{ maxWidth: '460px', margin: '32px auto', display: 'grid', gap: '12px' }}>
          <div className="oms-alert oms-alert--error" role="alert">
            {errorMsg ?? 'Book not found.'}
          </div>
          <StoryButton variant="primary" full onClick={() => void loadData()}>
            Try again
          </StoryButton>
          <StoryLinkButton href="/books" variant="secondary" full>
            Back to My bookshelf
          </StoryLinkButton>
        </div>
      </AppShell>
    );
  }

  const initialFormat: 'paper' | 'kindle' | null =
    formatParam === 'choose'
      ? null
      : formatParam === 'paper' || formatParam === 'kindle'
        ? formatParam
        : detail.activeAttempt?.format ?? null;

  const fallbackPaperPages =
    detail.editions.find((e) => e.format === 'paper' && e.pageCount)?.pageCount ?? null;

  return (
    <AppShell summary={summary}>
      <ReadingLogView
        workId={detail.work.id}
        title={detail.work.title}
        author={detail.work.author}
        coverUrl={detail.work.coverUrl}
        coverSvgAsset={resolveBookCoverSvg(detail.work.coverUrl)}
        paperIconAsset={getClientAssetById('library-reading-paper')}
        kindleIconAsset={getClientAssetById('library-reading-device')}
        initialFormat={initialFormat}
        initialCurrentPage={detail.activeAttempt?.currentPage ?? null}
        initialTotalPages={detail.activeAttempt?.totalPages ?? fallbackPaperPages}
        initialPercent={detail.activeAttempt?.percentRead ?? null}
        isReread={detail.history.length > 0}
        onSaveProgress={handleSaveProgress}
      />
    </AppShell>
  );
}

export default function ReadingLogPage() {
  return (
    <Suspense fallback={<LoadingParchment label="Opening reading log..." />}>
      <ReadingLogPageInner />
    </Suspense>
  );
}
