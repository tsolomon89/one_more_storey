'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppShell, type ShellSummary } from '@/components/AppShell';
import { VisitEnterView } from '@/components/VisitsView';
import { apiFetch, ClientApiError } from '@/components/client-api';
import { getClientAssetById } from '@/rendering/artwork-client';

interface HouseMini {
  reader: { displayName: string };
  wallet: { lifetimePoints: number; availablePoints: number };
  milestones: { unclaimedKeysCount: number; nextThresholdPoints: number | null };
}

export default function VisitEnterPage() {
  const router = useRouter();
  const [summary, setSummary] = useState<ShellSummary | null>(null);

  useEffect(() => {
    void (async () => {
      try {
        const house = await apiFetch<HouseMini>('/api/house');
        setSummary({
          displayName: house.reader.displayName,
          role: 'reader',
          availablePoints: house.wallet.availablePoints,
          lifetimePoints: house.wallet.lifetimePoints,
          unclaimedKeys: house.milestones.unclaimedKeysCount,
          nextThreshold: house.milestones.nextThresholdPoints,
        });
      } catch (err) {
        if (err instanceof ClientApiError && err.kind === 'unauthorized') {
          router.replace('/login');
        }
      }
    })();
  }, [router]);

  const handleEnter = useCallback(
    async (playerId: string, secret: string) => {
      await apiFetch('/api/visits/enter', {
        method: 'POST',
        body: { playerId, secret },
      });
      router.push('/visits/guest');
    },
    [router],
  );

  return (
    <AppShell summary={summary}>
      <VisitEnterView
        doorAsset={getClientAssetById('architecture-door-arch')}
        onSubmitVisit={handleEnter}
      />
    </AppShell>
  );
}
