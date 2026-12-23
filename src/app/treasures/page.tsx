'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { RoomId, TreasureId } from '@/artwork/types';
import type { TreasureProgress } from '@/domain/treasures';
import { AppShell, type ShellSummary } from '@/components/AppShell';
import {
  TreasuresShelfView,
  type TreasureDisplayState,
} from '@/components/TreasuresView';
import { LoadingParchment, StoryButton } from '@/components/StorybookChrome';
import { apiFetch, ClientApiError } from '@/components/client-api';
import { getClientAssetById } from '@/rendering/artwork-client';

interface TreasuresApiResponse {
  treasures: Array<{
    id: TreasureId;
    name: string;
    assetId: string;
    requirementLabel: string;
    earned: boolean;
    earnedAt: string | null;
    current: number;
    target: number;
    percent: number;
    progressText: string;
    qualifiedWordNote: string | null;
    displayedRoomId: RoomId | null;
    displayedSlotId: string | null;
  }>;
  stats: {
    hasQualifiedWordCount: boolean;
    readsWithoutExactWords: number;
  };
}

interface HouseMini {
  reader: { displayName: string };
  wallet: { lifetimePoints: number; availablePoints: number };
  milestones: { unclaimedKeysCount: number; nextThresholdPoints: number | null };
}

export default function TreasuresPage() {
  const router = useRouter();
  const [data, setData] = useState<TreasuresApiResponse | null>(null);
  const [house, setHouse] = useState<HouseMini | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setErrorMsg(null);
    try {
      const [tRes, hRes] = await Promise.all([
        apiFetch<TreasuresApiResponse>('/api/treasures'),
        apiFetch<HouseMini>('/api/house'),
      ]);
      setData(tRes);
      setHouse(hRes);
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
        setErrorMsg('Could not load your treasures right now.');
      }
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const { progressByTreasure, displayStateByTreasure, qualifiedWordNote } = useMemo(() => {
    const progress = {} as Record<TreasureId, TreasureProgress>;
    const display: Partial<Record<TreasureId, TreasureDisplayState>> = {};
    let wordNote: string | null = null;
    for (const t of data?.treasures ?? []) {
      progress[t.id] = {
        id: t.id,
        name: t.name,
        assetId: t.assetId,
        requirementLabel: t.requirementLabel,
        earned: t.earned,
        newlyEarned: false,
        current: t.current,
        target: t.target,
        percent: t.percent,
        progressText: t.progressText,
        qualifiedWordNote: t.qualifiedWordNote,
      };
      display[t.id] = {
        treasureId: t.id,
        earnedAt: t.earnedAt,
        displayedRoomId: t.displayedRoomId,
        displayedSlotId: t.displayedSlotId,
      };
      if (t.qualifiedWordNote && !wordNote) {
        wordNote = t.qualifiedWordNote;
      }
    }
    return {
      progressByTreasure: progress,
      displayStateByTreasure: display,
      qualifiedWordNote: wordNote,
    };
  }, [data]);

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
        <LoadingParchment label="Opening your treasure shelf..." />
      </AppShell>
    );
  }

  if (errorMsg || !data) {
    return (
      <AppShell summary={summary}>
        <div style={{ maxWidth: '460px', margin: '32px auto', display: 'grid', gap: '12px' }}>
          <div className="oms-alert oms-alert--error" role="alert">
            {errorMsg ?? 'Could not load treasures.'}
          </div>
          <StoryButton variant="primary" full onClick={() => void loadData()}>
            Try again
          </StoryButton>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell summary={summary}>
      <TreasuresShelfView
        progressByTreasure={progressByTreasure}
        displayStateByTreasure={displayStateByTreasure}
        getAsset={getClientAssetById}
        qualifiedWordNote={qualifiedWordNote}
      />
    </AppShell>
  );
}
