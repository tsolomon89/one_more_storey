'use client';

import React, { Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import type {
  DesignCollection,
  PriceTier,
  RoomId,
  ShopCategory,
  SlotType,
  TreasureId,
} from '@/artwork/types';
import { isRoomId } from '@/config/balance';
import { TREASURE_MAP } from '@/domain/treasures';
import { AppShell } from '@/components/AppShell';
import { DecoratorView, type DecorateOption } from '@/components/DecoratorView';
import { LoadingParchment, StoryButton, StoryLinkButton } from '@/components/StorybookChrome';
import { usePendingSave } from '@/components/StillToSave';
import { apiFetch, ClientApiError, createOperationId } from '@/components/client-api';
import { getClientAssetById, getClientRoomArt } from '@/rendering/artwork-client';
import type { DisplayedTreasureItem } from '@/rendering/RoomScene';
import type { FinishedBookSpine } from '@/rendering/LivingRoomShelf';

interface RoomDecorateApiResponse {
  roomId: RoomId;
  open: boolean;
  revision: number;
  equipped: Record<string, string>;
  wallet: { lifetimePoints: number; availablePoints: number };
  slots: Array<{
    slotId: string;
    label: string;
    slotType: SlotType;
    editable: boolean;
    protected: boolean;
    equippedItemId: string | null;
    options: Array<{
      id: string;
      assetId: string;
      name: string;
      ariaLabel: string;
      category: ShopCategory;
      tier: PriceTier;
      collections: DesignCollection[];
      nativeRoomId: RoomId | null;
      crossRoomCompatible: boolean;
      isEquipped: boolean;
      price: number;
      isOwned?: boolean;
      owned?: boolean;
      isFreeStarter?: boolean;
      action?: 'use' | 'buy-and-use' | 'insufficient';
    }>;
  }>;
  shelf?: {
    spines: Array<{
      workId: string;
      title: string;
      author: string;
      colourSeed: string;
      completedCount: number;
    }>;
  };
}

interface HouseSummaryMini {
  reader: { displayName: string };
  milestones: { unclaimedKeysCount: number; nextThresholdPoints: number | null };
  rooms: Record<
    string,
    { displayedTreasures: Array<{ treasureId: TreasureId; slotId: string | null }> }
  >;
}

function DecoratePageInner() {
  const params = useParams<{ roomId: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { registerPending, clearPending } = usePendingSave();

  const rawRoomId = params?.roomId ?? '';
  const validRoomId: RoomId | null = isRoomId(rawRoomId) ? rawRoomId : null;
  const roomArt = validRoomId ? getClientRoomArt(validRoomId) : undefined;

  const initialSlotId = searchParams?.get('slot') ?? null;
  const initialPreviewItemId = searchParams?.get('preview') ?? null;
  const initialSaved = searchParams?.get('saved') === '1';

  const [ctx, setCtx] = useState<RoomDecorateApiResponse | null>(null);
  const [houseSummary, setHouseSummary] = useState<HouseSummaryMini | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    if (!validRoomId) {
      setLoading(false);
      return;
    }
    setErrorMsg(null);
    try {
      const [roomRes, houseRes] = await Promise.all([
        apiFetch<RoomDecorateApiResponse>(`/api/house/rooms/${encodeURIComponent(validRoomId)}`),
        apiFetch<HouseSummaryMini>('/api/house'),
      ]);
      setCtx(roomRes);
      setHouseSummary(houseRes);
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
        setErrorMsg('Could not load decorating options right now.');
      }
    } finally {
      setLoading(false);
    }
  }, [router, validRoomId]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const optionsBySlot = useMemo(() => {
    const map: Record<string, DecorateOption[]> = {};
    if (!ctx) return map;
    for (const slot of ctx.slots) {
      map[slot.slotId] = slot.options.map((opt) => ({
        item: {
          id: opt.id,
          assetId: opt.assetId,
          name: opt.name,
          ariaLabel: opt.ariaLabel,
          category: opt.category,
          tier: opt.tier,
          slotType: slot.slotType,
          nativeRoomId: opt.nativeRoomId,
          nativeSlotId: slot.slotId,
          crossRoomCompatible: opt.crossRoomCompatible,
          starter: Boolean(opt.isFreeStarter),
          freeStarterAlt: false,
          collections: opt.collections,
        },
        price: opt.price,
        owned: Boolean(opt.isOwned || opt.owned || opt.isFreeStarter || opt.price === 0),
        equipped: opt.isEquipped,
      }));
    }
    return map;
  }, [ctx]);

  const finishedBooks = useMemo<FinishedBookSpine[]>(() => {
    return (ctx?.shelf?.spines ?? []).map((s) => ({
      workId: s.workId,
      title: s.title,
      author: s.author,
      readCount: s.completedCount,
      colourSeed: s.colourSeed,
    }));
  }, [ctx?.shelf?.spines]);

  const displayedTreasures = useMemo<DisplayedTreasureItem[]>(() => {
    if (!validRoomId || !houseSummary) return [];
    const list = houseSummary.rooms[validRoomId]?.displayedTreasures ?? [];
    return list.map((t) => ({
      treasureId: t.treasureId,
      assetId: TREASURE_MAP[t.treasureId]?.assetId ?? `awards-${t.treasureId}`,
      name: TREASURE_MAP[t.treasureId]?.name ?? t.treasureId,
      slotId: t.slotId,
    }));
  }, [houseSummary, validRoomId]);

  const handleCommitSlot = useCallback(
    async (payload: {
      slotId: string;
      itemId: string;
      expectedPrice: number;
      expectedRevision: number;
    }) => {
      if (!validRoomId) return;
      const opId = createOperationId();
      const intent = payload.expectedPrice > 0 ? 'buy-and-equip' : 'equip';

      const submit = async () => {
        await apiFetch(`/api/house/rooms/${encodeURIComponent(validRoomId)}/layout`, {
          method: 'POST',
          operationId: opId,
          body: {
            slotId: payload.slotId,
            itemId: payload.itemId,
            expectedRevision: payload.expectedRevision,
            intent,
            expectedPrice: payload.expectedPrice,
          },
        });
        clearPending(opId);
        await loadData();
      };

      try {
        await submit();
      } catch (err) {
        if (err instanceof ClientApiError && err.kind === 'network') {
          registerPending({
            id: opId,
            label: intent === 'buy-and-equip' ? 'Buy and place item' : 'Save room change',
            detail:
              'Connection lost before your change was confirmed. Your choice is safe here to check & retry.',
            retry: async () => {
              try {
                await submit();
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
    [clearPending, loadData, registerPending, validRoomId],
  );

  if (!validRoomId || !roomArt) {
    return (
      <AppShell>
        <div style={{ maxWidth: '460px', margin: '32px auto', display: 'grid', gap: '12px' }}>
          <div className="oms-alert oms-alert--error">Room not found.</div>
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
        <LoadingParchment label={`Opening ${roomArt.name} decorator...`} />
      </AppShell>
    );
  }

  if (errorMsg || !ctx) {
    return (
      <AppShell>
        <div style={{ maxWidth: '460px', margin: '32px auto', display: 'grid', gap: '12px' }}>
          <div className="oms-alert oms-alert--error" role="alert">
            {errorMsg ?? 'Could not open decorator.'}
          </div>
          <StoryButton variant="primary" full onClick={() => void loadData()}>
            Try again
          </StoryButton>
        </div>
      </AppShell>
    );
  }

  if (!ctx.open) {
    return (
      <AppShell
        summary={{
          displayName: houseSummary?.reader.displayName ?? 'Reader',
          role: 'reader',
          availablePoints: ctx.wallet.availablePoints,
          lifetimePoints: ctx.wallet.lifetimePoints,
          unclaimedKeys: houseSummary?.milestones.unclaimedKeysCount ?? 0,
          nextThreshold: houseSummary?.milestones.nextThresholdPoints ?? null,
        }}
      >
        <div style={{ maxWidth: '500px', margin: '32px auto', display: 'grid', gap: '12px' }}>
          <div className="oms-alert oms-alert--warn">
            <strong>{roomArt.name} is still closed.</strong> Open this room with an earned room key
            before decorating it.
          </div>
          <StoryLinkButton href={`/rooms/${encodeURIComponent(validRoomId)}`} variant="primary" full>
            Preview {roomArt.name}
          </StoryLinkButton>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell
      summary={{
        displayName: houseSummary?.reader.displayName ?? 'Reader',
        role: 'reader',
        availablePoints: ctx.wallet.availablePoints,
        lifetimePoints: ctx.wallet.lifetimePoints,
        unclaimedKeys: houseSummary?.milestones.unclaimedKeysCount ?? 0,
        nextThreshold: houseSummary?.milestones.nextThresholdPoints ?? null,
      }}
    >
      <DecoratorView
        room={roomArt}
        getAsset={getClientAssetById}
        equippedSlots={ctx.equipped}
        revision={ctx.revision}
        availablePoints={ctx.wallet.availablePoints}
        lifetimePoints={ctx.wallet.lifetimePoints}
        optionsBySlot={optionsBySlot}
        finishedBooks={finishedBooks}
        displayedTreasures={displayedTreasures}
        initialSlotId={initialSlotId}
        initialPreviewItemId={initialPreviewItemId}
        initialSaved={initialSaved}
        onCommitSlot={handleCommitSlot}
        onRefreshRoom={loadData}
      />
    </AppShell>
  );
}

export default function RoomDecoratePage() {
  return (
    <Suspense fallback={<LoadingParchment label="Opening decorator..." />}>
      <DecoratePageInner />
    </Suspense>
  );
}
