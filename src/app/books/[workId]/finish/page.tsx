'use client';

import React, { Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import type { RoomId, TreasureId } from '@/artwork/types';
import { TREASURE_MAP } from '@/domain/treasures';
import { AppShell, type ShellSummary } from '@/components/AppShell';
import {
  FinishFlowView,
  type FinishCommitResult,
} from '@/components/FinishFlowView';
import { LoadingParchment, StoryButton, StoryLinkButton } from '@/components/StorybookChrome';
import { usePendingSave } from '@/components/StillToSave';
import { apiFetch, ClientApiError, createOperationId } from '@/components/client-api';
import {
  getClientAssetById,
  resolveBookCoverSvg,
  ROOMS_BY_ID,
} from '@/rendering/artwork-client';

interface BookDetailApiResponse {
  work: {
    id: string;
    title: string;
    author: string;
    coverUrl: string | null;
  };
  activeAttempt: {
    id: string;
    percentRead: number | null;
  } | null;
  history: Array<{
    attemptId: string;
    pricingStatus: 'unpriced' | 'pending' | 'settled';
    pointsAwarded: number | null;
  }>;
  nextQuote: {
    status: 'known' | 'pending';
    points: number | null;
    bandIndex: number | null;
    readingOrdinal: number;
    settingsVersion: number;
  };
  settingsRevision: number;
}

interface HouseApiMini {
  reader: { displayName: string };
  wallet: { lifetimePoints: number; availablePoints: number };
  milestones: {
    openRoomIds: RoomId[];
    unclaimedKeysCount: number;
    nextThresholdPoints: number | null;
  };
  treasures: { earnedIds: TreasureId[] };
}

interface FinishApiResponse {
  attemptId: string;
  pricingStatus: 'settled' | 'pending';
  pointsAwarded: number | null;
  wallet: { lifetimePoints: number; availablePoints: number };
  newlyGrantedMilestones: Array<{ milestoneOrdinal: number }>;
  milestones: { unclaimedKeysCount: number };
  newlyEarnedTreasures: TreasureId[];
}

function FinishPageInner() {
  const params = useParams<{ workId: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { registerPending, clearPending } = usePendingSave();

  const workId = params?.workId ?? '';
  const stepParam = searchParams?.get('step');
  const initialStep: 'ready' | 'celebrate' | 'choose' =
    stepParam === 'choose' ? 'choose' : stepParam === 'celebrate' ? 'celebrate' : 'ready';

  const [detail, setDetail] = useState<BookDetailApiResponse | null>(null);
  const [house, setHouse] = useState<HouseApiMini | null>(null);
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
        apiFetch<HouseApiMini>('/api/house'),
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
        setErrorMsg('Could not load finish screen right now.');
      }
    } finally {
      setLoading(false);
    }
  }, [router, workId]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const unlockedRoomIds = useMemo(
    () => new Set<RoomId>(house?.milestones.openRoomIds ?? ['living-room']),
    [house?.milestones.openRoomIds],
  );

  // If navigating directly to `?step=celebrate` or `?step=choose` on an already-finished book,
  // hydrate celebration info cleanly from committed server history (never fabricate awards!).
  const preCommittedResult = useMemo<FinishCommitResult | null>(() => {
    if (!detail || !house || initialStep === 'ready') return null;
    const latest = detail.history[detail.history.length - 1];
    if (!latest) return null;
    return {
      attemptId: latest.attemptId,
      pricingStatus: latest.pricingStatus === 'pending' ? 'pending' : 'settled',
      pointsAwarded: latest.pointsAwarded,
      availablePoints: house.wallet.availablePoints,
      lifetimePoints: house.wallet.lifetimePoints,
      newlyEarnedKeys: house.milestones.unclaimedKeysCount,
      unclaimedKeys: house.milestones.unclaimedKeysCount,
      newlyEarnedTreasures: house.treasures.earnedIds.includes('golden-bookmark')
        ? [{ id: 'golden-bookmark', name: 'Golden Bookmark' }]
        : [],
    };
  }, [detail, house, initialStep]);

  const handleConfirmFinish = useCallback(async (): Promise<FinishCommitResult> => {
    if (!detail) {
      throw new Error('Book details have not loaded yet.');
    }
    const opId = createOperationId();

    const submitFinish = async (): Promise<FinishCommitResult> => {
      if (!detail.activeAttempt) {
        await apiFetch('/api/reading/start', {
          method: 'POST',
          operationId: createOperationId(),
          body: { workId, format: 'paper' },
        });
      }
      const res = await apiFetch<FinishApiResponse>('/api/reading/finish', {
        method: 'POST',
        operationId: opId,
        body: {
          workId,
          attemptId: detail.activeAttempt?.id ?? null,
          expectedQuote: {
            status: detail.nextQuote.status,
            points: detail.nextQuote.points,
            bandIndex: detail.nextQuote.bandIndex,
            settingsVersion: detail.nextQuote.settingsVersion,
          },
        },
      });
      clearPending(opId);
      await loadData();
      return {
        attemptId: res.attemptId,
        pricingStatus: res.pricingStatus,
        pointsAwarded: res.pointsAwarded,
        availablePoints: res.wallet.availablePoints,
        lifetimePoints: res.wallet.lifetimePoints,
        newlyEarnedKeys: res.newlyGrantedMilestones.length,
        unclaimedKeys: res.milestones.unclaimedKeysCount,
        newlyEarnedTreasures: res.newlyEarnedTreasures.map((id) => ({
          id,
          name: TREASURE_MAP[id]?.name ?? id,
        })),
      };
    };

    try {
      return await submitFinish();
    } catch (err) {
      if (err instanceof ClientApiError && err.kind === 'stale_quote') {
        await loadData();
      } else if (err instanceof ClientApiError && err.kind === 'network') {
        registerPending({
          id: opId,
          label: `Finish ${detail.work.title}`,
          detail:
            'Connection dropped before we confirmed finishing this book. Tap Check & retry safely.',
          retry: async () => {
            try {
              await submitFinish();
              return true;
            } catch {
              return false;
            }
          },
        });
      }
      throw err;
    }
  }, [clearPending, detail, loadData, registerPending, workId]);

  const handleUnlockRoom = useCallback(
    async (roomId: RoomId) => {
      const opId = createOperationId();
      await apiFetch('/api/house/unlock', {
        method: 'POST',
        operationId: opId,
        body: { roomId },
      });
      router.push(`/rooms/${encodeURIComponent(roomId)}`);
    },
    [router],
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
        <LoadingParchment label="Preparing celebration..." />
      </AppShell>
    );
  }

  if (errorMsg || !detail || !house) {
    return (
      <AppShell summary={summary}>
        <div style={{ maxWidth: '460px', margin: '32px auto', display: 'grid', gap: '12px' }}>
          <div className="oms-alert oms-alert--error" role="alert">
            {errorMsg ?? 'Could not load this book.'}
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

  return (
    <AppShell summary={summary}>
      <FinishFlowView
        workId={detail.work.id}
        title={detail.work.title}
        author={detail.work.author}
        coverUrl={detail.work.coverUrl}
        coverSvgAsset={resolveBookCoverSvg(detail.work.coverUrl)}
        percentRead={detail.activeAttempt?.percentRead ?? null}
        quote={{
          status: detail.nextQuote.status,
          points: detail.nextQuote.points,
          readingOrdinal: detail.nextQuote.readingOrdinal,
          settingsVersion: detail.nextQuote.settingsVersion,
        }}
        initialResult={preCommittedResult}
        initialStep={initialStep}
        unlockedRoomIds={unlockedRoomIds}
        roomsById={ROOMS_BY_ID}
        getAsset={getClientAssetById}
        onConfirmFinish={handleConfirmFinish}
        onUnlockRoom={handleUnlockRoom}
      />
    </AppShell>
  );
}

export default function BookFinishPage() {
  return (
    <Suspense fallback={<LoadingParchment label="Preparing celebration..." />}>
      <FinishPageInner />
    </Suspense>
  );
}
