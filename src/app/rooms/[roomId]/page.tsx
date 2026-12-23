'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import type { RoomId, TreasureId } from '@/artwork/types';
import { isRoomId } from '@/config/balance';
import { TREASURE_MAP } from '@/domain/treasures';
import { AppShell } from '@/components/AppShell';
import { RoomFocusView } from '@/components/RoomFocusView';
import { LoadingParchment, StoryButton, StoryLinkButton } from '@/components/StorybookChrome';
import { usePendingSave } from '@/components/StillToSave';
import { apiFetch, ClientApiError, createOperationId } from '@/components/client-api';
import { getClientAssetById, getClientRoomArt } from '@/rendering/artwork-client';
import type { DisplayedTreasureItem } from '@/rendering/RoomScene';
import type { FinishedBookSpine } from '@/rendering/LivingRoomShelf';

interface HouseApiSummary {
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
  };
}

export default function RoomDetailPage() {
  const params = useParams<{ roomId: string }>();
  const router = useRouter();
  const { registerPending, clearPending } = usePendingSave();
  const rawRoomId = params?.roomId ?? '';

  const [house, setHouse] = useState<HouseApiSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const validRoomId: RoomId | null = isRoomId(rawRoomId) ? rawRoomId : null;
  const roomArt = validRoomId ? getClientRoomArt(validRoomId) : undefined;

  const loadRoom = useCallback(async () => {
    if (!validRoomId) {
      setLoading(false);
      return;
    }
    setErrorMsg(null);
    try {
      const state = await apiFetch<HouseApiSummary>('/api/house');
      setHouse(state);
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
        setErrorMsg('Could not load this room right now.');
      }
    } finally {
      setLoading(false);
    }
  }, [router, validRoomId]);

  useEffect(() => {
    void loadRoom();
  }, [loadRoom]);

  const handleUnlockRoom = useCallback(
    async (roomId: RoomId) => {
      const opId = createOperationId();
      const doUnlock = async () => {
        await apiFetch('/api/house/unlock', {
          method: 'POST',
          operationId: opId,
          body: { roomId },
        });
        clearPending(opId);
        await loadRoom();
      };
      try {
        await doUnlock();
      } catch (err) {
        if (err instanceof ClientApiError && err.kind === 'network') {
          registerPending({
            id: opId,
            label: 'Open room',
            detail: 'Connection lost while opening this room. Tap Check & retry.',
            retry: async () => {
              try {
                await doUnlock();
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
    [clearPending, loadRoom, registerPending],
  );

  const finishedBooks = useMemo<FinishedBookSpine[]>(() => {
    if (!house) return [];
    return house.shelf.spines.map((s) => ({
      workId: s.workId,
      title: s.title,
      author: s.author,
      readCount: s.completedCount,
      colourSeed: s.colourSeed,
    }));
  }, [house]);

  if (!validRoomId || !roomArt) {
    return (
      <AppShell>
        <div style={{ maxWidth: '460px', margin: '32px auto', display: 'grid', gap: '12px' }}>
          <div className="oms-alert oms-alert--error">Room not found in the house.</div>
          <StoryLinkButton href="/house" variant="primary" full>
            Back to My house
          </StoryLinkButton>
        </div>
      </AppShell>
    );
  }

  if (loading) {
    return (
      <AppShell>
        <LoadingParchment label={`Opening ${roomArt.name}...`} />
      </AppShell>
    );
  }

  if (errorMsg || !house) {
    return (
      <AppShell>
        <div style={{ maxWidth: '460px', margin: '32px auto', display: 'grid', gap: '12px' }}>
          <div className="oms-alert oms-alert--error" role="alert">
            {errorMsg ?? 'Could not open this room.'}
          </div>
          <StoryButton variant="primary" full onClick={() => void loadRoom()}>
            Try again
          </StoryButton>
        </div>
      </AppShell>
    );
  }

  const isUnlocked = house.milestones.openRoomIds.includes(validRoomId);
  const roomState = house.rooms[validRoomId];
  const displayedTreasures: DisplayedTreasureItem[] = (roomState?.displayedTreasures ?? []).map(
    (t) => ({
      treasureId: t.treasureId,
      assetId: TREASURE_MAP[t.treasureId]?.assetId ?? `awards-${t.treasureId}`,
      name: TREASURE_MAP[t.treasureId]?.name ?? t.treasureId,
      slotId: t.slotId,
    }),
  );

  return (
    <AppShell
      summary={{
        displayName: house.reader.displayName,
        role: 'reader',
        availablePoints: house.wallet.availablePoints,
        lifetimePoints: house.wallet.lifetimePoints,
        unclaimedKeys: house.milestones.unclaimedKeysCount,
        nextThreshold: house.milestones.nextThresholdPoints,
      }}
    >
      <RoomFocusView
        room={roomArt}
        getAsset={getClientAssetById}
        isUnlocked={isUnlocked}
        equippedSlots={roomState?.equipped ?? roomArt.starterLayout}
        finishedBooks={finishedBooks}
        displayedTreasures={displayedTreasures}
        unclaimedKeys={house.milestones.unclaimedKeysCount}
        lifetimePoints={house.wallet.lifetimePoints}
        nextThreshold={house.milestones.nextThresholdPoints}
        onOpenBookshelf={() =>
          router.push(finishedBooks.length > 0 ? '/books?tab=finished' : '/books/find')
        }
        onUnlockRoom={handleUnlockRoom}
      />
    </AppShell>
  );
}
