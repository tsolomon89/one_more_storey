'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppShell, type ShellSummary } from '@/components/AppShell';
import {
  VisitSettingsView,
  type OwnerVisitPolicyModel,
} from '@/components/VisitsView';
import { LoadingParchment, StoryButton } from '@/components/StorybookChrome';
import { apiFetch, ClientApiError } from '@/components/client-api';
import { getClientAssetById } from '@/rendering/artwork-client';

interface HouseMini {
  reader: { displayName: string };
  wallet: { lifetimePoints: number; availablePoints: number };
  milestones: { unclaimedKeysCount: number; nextThresholdPoints: number | null };
}

export default function VisitsSettingsPage() {
  const router = useRouter();
  const [policy, setPolicy] = useState<OwnerVisitPolicyModel | null>(null);
  const [house, setHouse] = useState<HouseMini | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setErrorMsg(null);
    try {
      const [settingsRes, houseRes] = await Promise.all([
        apiFetch<OwnerVisitPolicyModel>('/api/visits/settings'),
        apiFetch<HouseMini>('/api/house'),
      ]);
      setPolicy(settingsRes);
      setHouse(houseRes);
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
        setErrorMsg('Could not load visit settings right now.');
      }
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const handleUpdatePolicy = useCallback(
    async (payload: {
      enabled?: boolean;
      secret?: string;
      shareFinishedBooks?: boolean;
      closeVisits?: boolean;
    }) => {
      const updated = await apiFetch<OwnerVisitPolicyModel>('/api/visits/settings', {
        method: 'PATCH',
        body: {
          enabled: payload.enabled,
          newSecret: payload.secret,
          shareFinishedBooks: payload.shareFinishedBooks,
          closeVisits: payload.closeVisits,
        },
      });
      setPolicy(updated);
    },
    [],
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
        <LoadingParchment label="Opening your house key..." />
      </AppShell>
    );
  }

  if (errorMsg || !policy) {
    return (
      <AppShell summary={summary}>
        <div style={{ maxWidth: '460px', margin: '32px auto', display: 'grid', gap: '12px' }}>
          <div className="oms-alert oms-alert--error" role="alert">
            {errorMsg ?? 'Could not load visit settings.'}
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
      <VisitSettingsView
        policy={policy}
        keyAsset={getClientAssetById('interface-key-visit')}
        onUpdatePolicy={handleUpdatePolicy}
      />
    </AppShell>
  );
}
