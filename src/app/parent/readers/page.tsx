'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Difficulty } from '@/domain/types';
import { AppShell } from '@/components/AppShell';
import {
  ParentReadersView,
  type ParentReaderBookItem,
  type ParentReaderSummary,
} from '@/components/ParentConsoleViews';
import { LoadingParchment, StoryButton } from '@/components/StorybookChrome';
import { apiFetch, ClientApiError } from '@/components/client-api';

interface ParentReadersApiResponse {
  family: { id: string; name: string };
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

export default function ParentReadersPage() {
  const router = useRouter();
  const [data, setData] = useState<ParentReadersApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setErrorMsg(null);
    try {
      const res = await apiFetch<ParentReadersApiResponse>('/api/parent/readers');
      setData(res);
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
        setErrorMsg('Could not load family readers right now.');
      }
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const mappedReaders = useMemo<ParentReaderSummary[]>(() => {
    return (data?.readers ?? []).map((r) => ({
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
  }, [data?.readers]);

  if (loading) {
    return (
      <AppShell summary={{ displayName: 'Parent', role: 'parent' }}>
        <LoadingParchment label="Loading reader accounts..." />
      </AppShell>
    );
  }

  if (errorMsg || !data) {
    return (
      <AppShell summary={{ displayName: 'Parent', role: 'parent' }}>
        <div style={{ maxWidth: '460px', margin: '32px auto', display: 'grid', gap: '12px' }}>
          <div className="oms-alert oms-alert--error" role="alert">
            {errorMsg ?? 'Could not load readers.'}
          </div>
          <StoryButton variant="primary" full onClick={() => void loadData()}>
            Try again
          </StoryButton>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell summary={{ displayName: data.family.name, role: 'parent' }}>
      <ParentReadersView
        familyName={data.family.name}
        readers={mappedReaders}
        onCreateReader={async (payload) => {
          await apiFetch('/api/parent/readers', {
            method: 'POST',
            body: payload,
          });
          await loadData();
        }}
        onResetPassword={async (readerId, newPassword) => {
          await apiFetch(`/api/parent/readers/${encodeURIComponent(readerId)}/reset-password`, {
            method: 'POST',
            body: { newPassword },
          });
          await loadData();
        }}
        onCloseVisits={async (readerId) => {
          await apiFetch(`/api/parent/readers/${encodeURIComponent(readerId)}/close-visits`, {
            method: 'POST',
          });
          await loadData();
        }}
        onUpdateDefaultDifficulty={async (readerId, difficulty) => {
          await apiFetch(`/api/parent/readers/${encodeURIComponent(readerId)}/difficulty`, {
            method: 'PATCH',
            body: { defaultDifficulty: difficulty },
          });
          await loadData();
        }}
        onLoadReaderBooks={async (readerId) => {
          const res = await apiFetch<{ books: ParentReaderBookItem[] }>(
            `/api/parent/readers/${encodeURIComponent(readerId)}/books`,
          );
          return res.books;
        }}
      />
    </AppShell>
  );
}
