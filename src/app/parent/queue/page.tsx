'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { EditableBalanceSettings } from '@/config/balance';
import type { Difficulty } from '@/domain/types';
import { AppShell } from '@/components/AppShell';
import {
  ParentQueueView,
  type ParentPendingWorkItem,
  type ParentReaderSummary,
} from '@/components/ParentConsoleViews';
import { LoadingParchment, StoryButton } from '@/components/StorybookChrome';
import { apiFetch, ClientApiError } from '@/components/client-api';

interface ParentQueueApiResponse {
  allWorks: Array<{
    id: string;
    title: string;
    author: string;
    wordCount: number | null;
    wordBandIndex: number | null;
    isConfirmedWordless: boolean;
    wordSource: string | null;
    seriesName: string | null;
    seriesOrder: number | null;
    seriesTotalVolumes: number | null;
    pendingAttemptsCount: number;
    pendingByReader: Array<{ readerId: string }>;
    readerDifficulties: Array<{
      readerId: string;
      displayName: string;
      difficulty: Difficulty;
    }>;
  }>;
}

interface ParentOverviewMini {
  family: { name: string };
  readers: Array<{
    id: string;
    username: string;
    displayName: string;
    playerId: string;
    defaultDifficulty: Difficulty;
    active: boolean;
    wallet: { lifetimePoints: number; availablePoints: number };
    openRoomsCount: number;
    distinctFinishedWorks: number;
    pendingCount: number;
    visitsEnabled: boolean;
    shareFinishedBooks: boolean;
  }>;
}

interface BalanceApiResponse {
  settings: EditableBalanceSettings;
}

export default function ParentQueuePage() {
  const router = useRouter();
  const [queueData, setQueueData] = useState<ParentQueueApiResponse | null>(null);
  const [overview, setOverview] = useState<ParentOverviewMini | null>(null);
  const [settings, setSettings] = useState<EditableBalanceSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setErrorMsg(null);
    try {
      const [qRes, oRes, bRes] = await Promise.all([
        apiFetch<ParentQueueApiResponse>('/api/parent/queue'),
        apiFetch<ParentOverviewMini>('/api/parent/overview'),
        apiFetch<BalanceApiResponse>('/api/parent/balance'),
      ]);
      setQueueData(qRes);
      setOverview(oRes);
      setSettings(bRes.settings);
    } catch (err) {
      if (err instanceof ClientApiError) {
        if (err.kind === 'unauthorized') {
          router.replace('/login');
          return;
        }
        if (err.kind === 'forbidden') {
          router.replace('/house');
          return;
        }
        setErrorMsg(err.message);
      } else {
        setErrorMsg('Could not load metadata queue right now.');
      }
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const works = useMemo<ParentPendingWorkItem[]>(() => {
    const raw = queueData?.allWorks ?? [];
    const sorted = [...raw].sort((a, b) => b.pendingAttemptsCount - a.pendingAttemptsCount);
    return sorted.map((w) => ({
      workId: w.id,
      title: w.title,
      author: w.author,
      wordCount: w.wordCount,
      wordBandIndex: w.wordBandIndex,
      isConfirmedWordless: w.isConfirmedWordless,
      wordSource: w.wordSource,
      seriesName: w.seriesName,
      seriesOrder: w.seriesOrder,
      seriesTotalVolumes: w.seriesTotalVolumes,
      pendingAttemptsCount: w.pendingAttemptsCount,
      affectedReaders: w.readerDifficulties.map((rd) => ({
        readerId: rd.readerId,
        displayName: rd.displayName,
        difficulty: rd.difficulty,
        pendingAttempts: w.pendingByReader.filter((p) => p.readerId === rd.readerId).length,
      })),
    }));
  }, [queueData?.allWorks]);

  const readers = useMemo<ParentReaderSummary[]>(() => {
    return (overview?.readers ?? []).map((r) => ({
      id: r.id,
      username: r.username,
      displayName: r.displayName,
      playerId: r.playerId,
      defaultDifficulty: r.defaultDifficulty,
      availablePoints: r.wallet.availablePoints,
      lifetimePoints: r.wallet.lifetimePoints,
      unlockedRoomCount: r.openRoomsCount,
      finishedWorkCount: r.distinctFinishedWorks,
      pendingCount: r.pendingCount,
      visitsEnabled: r.visitsEnabled,
      shareFinishedBooks: r.shareFinishedBooks,
      active: r.active,
    }));
  }, [overview?.readers]);

  if (loading) {
    return (
      <AppShell summary={{ displayName: 'Parent', role: 'parent' }}>
        <LoadingParchment label="Loading resolution queue..." />
      </AppShell>
    );
  }

  if (errorMsg || !queueData || !overview || !settings) {
    return (
      <AppShell summary={{ displayName: 'Parent', role: 'parent' }}>
        <div style={{ maxWidth: '460px', margin: '32px auto', display: 'grid', gap: '12px' }}>
          <div className="oms-alert oms-alert--error" role="alert">
            {errorMsg ?? 'Could not load queue.'}
          </div>
          <StoryButton variant="primary" full onClick={() => void loadData()}>
            Try again
          </StoryButton>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell summary={{ displayName: overview.family.name, role: 'parent' }}>
      <ParentQueueView
        works={works}
        readers={readers}
        settings={settings}
        onResolveWork={async (payload) => {
          const wordRes = await apiFetch<{
            settledAttempts?: Array<{ attemptId: string; pointsAwarded: number }>;
          }>(`/api/parent/works/${encodeURIComponent(payload.workId)}/words`, {
            method: 'PATCH',
            body: {
              wordCount: payload.wordCount,
              wordBandIndex: payload.wordBandIndex,
              isConfirmedWordless: payload.isConfirmedWordless,
            },
          });

          if (
            payload.seriesName !== undefined ||
            payload.seriesOrder !== undefined ||
            payload.seriesTotalVolumes !== undefined
          ) {
            await apiFetch(`/api/parent/works/${encodeURIComponent(payload.workId)}`, {
              method: 'PATCH',
              body: {
                seriesName: payload.seriesName,
                seriesOrder: payload.seriesOrder,
                seriesTotalVolumes: payload.seriesTotalVolumes,
              },
            });
          }

          await loadData();
          const settledCount = wordRes.settledAttempts?.length ?? 0;
          return {
            settledAttempts: settledCount,
            message:
              settledCount > 0
                ? `Saved book metadata and settled ${settledCount} pending finish(es)!`
                : 'Saved book metadata and word count.',
          };
        }}
        onUpdateReaderWorkDifficulty={async (readerId, workId, difficulty) => {
          await apiFetch(`/api/parent/readers/${encodeURIComponent(readerId)}/difficulty`, {
            method: 'PATCH',
            body: { workId, workDifficulty: difficulty },
          });
          await loadData();
        }}
        onPreviewMerge={async (sourceWorkId, targetWorkId) => {
          const res = await apiFetch<{
            preview: {
              summary: string;
              readerImpacts: Array<{ combinedCompletions: number }>;
            };
          }>('/api/parent/works/merge', {
            method: 'POST',
            body: { sourceWorkId, targetWorkId, preview: true },
          });
          const totalAttempts = res.preview.readerImpacts.reduce(
            (sum, r) => sum + r.combinedCompletions,
            0,
          );
          return {
            summary: res.preview.summary,
            affectedAttempts: totalAttempts,
            affectedReaders: res.preview.readerImpacts.length,
          };
        }}
        onConfirmMerge={async (sourceWorkId, targetWorkId) => {
          await apiFetch('/api/parent/works/merge', {
            method: 'POST',
            body: { sourceWorkId, targetWorkId, preview: false },
          });
          await loadData();
        }}
      />
    </AppShell>
  );
}
