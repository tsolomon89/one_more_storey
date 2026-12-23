'use client';

import React, { Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import type { RoomId, TreasureId } from '@/artwork/types';
import { isValidTreasureId, TREASURE_MAP, type TreasureProgress } from '@/domain/treasures';
import { AppShell, type ShellSummary } from '@/components/AppShell';
import { TreasureDetailView } from '@/components/TreasuresView';
import { LoadingParchment, StoryButton, StoryLinkButton } from '@/components/StorybookChrome';
import { apiFetch, ClientApiError } from '@/components/client-api';
import { getClientAssetById, ROOMS_BY_ID } from '@/rendering/artwork-client';
import type { DisplayedTreasureItem } from '@/rendering/RoomScene';
import type { FinishedBookSpine } from '@/rendering/LivingRoomShelf';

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
}

interface HouseApiMini {
  reader: { displayName: string };
  wallet: { lifetimePoints: number; availablePoints: number };
  milestones: {
    openRoomIds: RoomId[];
    unclaimedKeysCount: number;
    nextThresholdPoints: number | null;
  };
  rooms: Record<
    string,
    {
      roomId: RoomId;
      equipped: Record<string, string>;
      displayedTreasures: Array<{ treasureId: TreasureId; slotId: string | null }>;
    }
  >;
  shelf: {
    spines: Array<{
      workId: string;
      title: string;
      author: string;
      colourSeed: string;
      completedCount: number;
    }>;
  };
}

function TreasureDetailPageInner() {
  const params = useParams<{ treasureId: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawId = params?.treasureId ?? '';
  const validId: TreasureId | null = isValidTreasureId(rawId) ? rawId : null;
  const placedParam = searchParams?.get('placed') === '1';

  const [tData, setTData] = useState<TreasuresApiResponse | null>(null);
  const [house, setHouse] = useState<HouseApiMini | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    if (!validId) {
      setLoading(false);
      return;
    }
    setErrorMsg(null);
    try {
      const [tRes, hRes] = await Promise.all([
        apiFetch<TreasuresApiResponse>('/api/treasures'),
        apiFetch<HouseApiMini>('/api/house'),
      ]);
      setTData(tRes);
      setHouse(hRes);
    } catch (err) {
      if (err instanceof ClientApiError) {
        if (err.kind === 'unauthorized') {
          router.replace('/login');
          return;
        }
        setErrorMsg(err.message);
      } else {
        setErrorMsg('Could not load this treasure right now.');
      }
    } finally {
      setLoading(false);
    }
  }, [router, validId]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const unlockedRoomIds = useMemo(
    () => new Set<RoomId>(house?.milestones.openRoomIds ?? ['living-room']),
    [house?.milestones.openRoomIds],
  );

  const layoutsByRoom = useMemo(() => {
    const out: Partial<Record<RoomId, Readonly<Record<string, string>>>> = {};
    if (!house) return out;
    for (const [rid, r] of Object.entries(house.rooms)) {
      out[rid as RoomId] = r.equipped;
    }
    return out;
  }, [house]);

  const displayedTreasuresByRoom = useMemo(() => {
    const out: Partial<Record<RoomId, readonly DisplayedTreasureItem[]>> = {};
    if (!house) return out;
    for (const [rid, r] of Object.entries(house.rooms)) {
      out[rid as RoomId] = r.displayedTreasures.map((t) => ({
        treasureId: t.treasureId,
        assetId: TREASURE_MAP[t.treasureId]?.assetId ?? `awards-${t.treasureId}`,
        name: TREASURE_MAP[t.treasureId]?.name ?? t.treasureId,
        slotId: t.slotId,
      }));
    }
    return out;
  }, [house]);

  const finishedBooks = useMemo<FinishedBookSpine[]>(() => {
    return (house?.shelf.spines ?? []).map((s) => ({
      workId: s.workId,
      title: s.title,
      author: s.author,
      readCount: s.completedCount,
      colourSeed: s.colourSeed,
    }));
  }, [house?.shelf.spines]);

  const handleDisplayInRoom = useCallback(
    async (roomId: RoomId | null) => {
      if (!validId) return;
      await apiFetch(`/api/treasures/${encodeURIComponent(validId)}/display`, {
        method: 'POST',
        body: {
          roomId,
          slotId: validId === 'golden-bookmark' ? 'bookshelf' : 'trophy-ledge',
        },
      });
      await loadData();
    },
    [loadData, validId],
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

  if (!validId) {
    return (
      <AppShell summary={summary}>
        <div style={{ maxWidth: '460px', margin: '32px auto', display: 'grid', gap: '12px' }}>
          <div className="oms-alert oms-alert--error">Treasure not found.</div>
          <StoryLinkButton href="/treasures" variant="primary" full>
            Back to My treasures
          </StoryLinkButton>
        </div>
      </AppShell>
    );
  }

  if (loading) {
    return (
      <AppShell summary={summary}>
        <LoadingParchment label="Opening treasure details..." />
      </AppShell>
    );
  }

  const item = tData?.treasures.find((t) => t.id === validId);
  if (errorMsg || !item || !house) {
    return (
      <AppShell summary={summary}>
        <div style={{ maxWidth: '460px', margin: '32px auto', display: 'grid', gap: '12px' }}>
          <div className="oms-alert oms-alert--error" role="alert">
            {errorMsg ?? 'Could not load treasure.'}
          </div>
          <StoryButton variant="primary" full onClick={() => void loadData()}>
            Try again
          </StoryButton>
        </div>
      </AppShell>
    );
  }

  const progress: TreasureProgress = {
    id: item.id,
    name: item.name,
    assetId: item.assetId,
    requirementLabel: item.requirementLabel,
    earned: item.earned,
    newlyEarned: false,
    current: item.current,
    target: item.target,
    percent: item.percent,
    progressText: item.progressText,
    qualifiedWordNote: item.qualifiedWordNote,
  };

  return (
    <AppShell summary={summary}>
      <TreasureDetailView
        treasureId={validId}
        progress={progress}
        displayState={{
          treasureId: validId,
          earnedAt: item.earnedAt,
          displayedRoomId: item.displayedRoomId,
          displayedSlotId: item.displayedSlotId,
        }}
        unlockedRoomIds={unlockedRoomIds}
        roomsById={ROOMS_BY_ID}
        layoutsByRoom={layoutsByRoom}
        finishedBooks={finishedBooks}
        displayedTreasuresByRoom={displayedTreasuresByRoom}
        getAsset={getClientAssetById}
        initialShowRoomConfirmation={placedParam}
        onDisplayInRoom={handleDisplayInRoom}
      />
    </AppShell>
  );
}

export default function TreasureDetailPage() {
  return (
    <Suspense fallback={<LoadingParchment label="Opening treasure..." />}>
      <TreasureDetailPageInner />
    </Suspense>
  );
}
