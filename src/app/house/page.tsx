'use client';

import React, { Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import type { RoomId, TreasureId } from '@/artwork/types';
import { TREASURE_MAP } from '@/domain/treasures';
import { AppShell } from '@/components/AppShell';
import { HouseDashboardView } from '@/components/HouseDashboardView';
import { LoadingParchment, StoryButton } from '@/components/StorybookChrome';
import { usePendingSave } from '@/components/StillToSave';
import { apiFetch, ClientApiError, createOperationId } from '@/components/client-api';
import { getClientAssetById, ROOMS_BY_ID } from '@/rendering/artwork-client';
import type { DisplayedTreasureItem } from '@/rendering/RoomScene';
import type { FinishedBookSpine } from '@/rendering/LivingRoomShelf';

interface HouseApiResponse {
  reader: {
    id: string;
    displayName: string;
    playerId: string;
    defaultDifficulty: string;
  };
  wallet: {
    lifetimePoints: number;
    availablePoints: number;
  };
  milestones: {
    openRoomIds: RoomId[];
    openRoomsCount: number;
    unclaimedKeysCount: number;
    nextThresholdPoints: number | null;
  };
  rooms: Record<
    string,
    {
      roomId: RoomId;
      open: boolean;
      revision: number;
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
    totalDistinctFinished: number;
  };
}

function HousePageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialChoose = searchParams?.get('choose') === '1';
  const { registerPending, clearPending } = usePendingSave();

  const [data, setData] = useState<HouseApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const loadHouse = useCallback(async () => {
    setLoadError(null);
    try {
      const state = await apiFetch<HouseApiResponse>('/api/house');
      setData(state);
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
        setLoadError(err.message);
      } else {
        setLoadError('Could not load your house right now.');
      }
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    void loadHouse();
  }, [loadHouse]);

  const unlockedRoomIds = useMemo(
    () => new Set<RoomId>(data?.milestones.openRoomIds ?? ['living-room']),
    [data?.milestones.openRoomIds],
  );

  const layoutsByRoom = useMemo(() => {
    const out: Partial<Record<RoomId, Readonly<Record<string, string>>>> = {};
    if (!data) return out;
    for (const [rid, room] of Object.entries(data.rooms)) {
      out[rid as RoomId] = room.equipped;
    }
    return out;
  }, [data]);

  const displayedTreasuresByRoom = useMemo(() => {
    const out: Partial<Record<RoomId, readonly DisplayedTreasureItem[]>> = {};
    if (!data) return out;
    for (const [rid, room] of Object.entries(data.rooms)) {
      out[rid as RoomId] = room.displayedTreasures.map((t) => ({
        treasureId: t.treasureId,
        assetId: TREASURE_MAP[t.treasureId]?.assetId ?? `awards-${t.treasureId}`,
        name: TREASURE_MAP[t.treasureId]?.name ?? t.treasureId,
        slotId: t.slotId,
      }));
    }
    return out;
  }, [data]);

  const finishedBooks = useMemo<FinishedBookSpine[]>(() => {
    if (!data) return [];
    return data.shelf.spines.map((s) => ({
      workId: s.workId,
      title: s.title,
      author: s.author,
      readCount: s.completedCount,
      colourSeed: s.colourSeed,
    }));
  }, [data]);

  const handleUnlockRoom = useCallback(
    async (roomId: RoomId) => {
      const opId = createOperationId();
      const attemptUnlock = async (): Promise<void> => {
        await apiFetch('/api/house/unlock', {
          method: 'POST',
          operationId: opId,
          body: { roomId },
        });
        clearPending(opId);
        await loadHouse();
      };

      try {
        await attemptUnlock();
      } catch (err) {
        if (err instanceof ClientApiError && err.kind === 'network') {
          registerPending({
            id: opId,
            label: 'Open room',
            detail: 'Connection dropped before we confirmed opening this room. Tap Check & retry.',
            retry: async () => {
              try {
                await attemptUnlock();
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
    [clearPending, loadHouse, registerPending],
  );

  if (loading) {
    return (
      <AppShell twilight>
        <LoadingParchment label="Opening your house..." />
      </AppShell>
    );
  }

  if (loadError || !data) {
    return (
      <AppShell twilight>
        <div style={{ maxWidth: '460px', margin: '32px auto', display: 'grid', gap: '12px' }}>
          <div className="oms-alert oms-alert--error" role="alert">
            {loadError ?? 'Your house could not be loaded.'}
          </div>
          <StoryButton variant="primary" full onClick={() => void loadHouse()}>
            Try again
          </StoryButton>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell
      twilight
      summary={{
        displayName: data.reader.displayName,
        role: 'reader',
        availablePoints: data.wallet.availablePoints,
        lifetimePoints: data.wallet.lifetimePoints,
        unclaimedKeys: data.milestones.unclaimedKeysCount,
        nextThreshold: data.milestones.nextThresholdPoints,
      }}
    >
      <HouseDashboardView
        displayName={data.reader.displayName}
        availablePoints={data.wallet.availablePoints}
        lifetimePoints={data.wallet.lifetimePoints}
        unclaimedKeys={data.milestones.unclaimedKeysCount}
        nextThreshold={data.milestones.nextThresholdPoints}
        unlockedRoomIds={unlockedRoomIds}
        roomsById={ROOMS_BY_ID}
        getAsset={getClientAssetById}
        layoutsByRoom={layoutsByRoom}
        finishedBooks={finishedBooks}
        displayedTreasuresByRoom={displayedTreasuresByRoom}
        initialChooseMode={initialChoose}
        onEnterRoom={(roomId) => router.push(`/rooms/${encodeURIComponent(roomId)}`)}
        onUnlockRoom={handleUnlockRoom}
      />
    </AppShell>
  );
}

export default function HousePage() {
  return (
    <Suspense fallback={<LoadingParchment label="Opening your house..." />}>
      <HousePageInner />
    </Suspense>
  );
}
