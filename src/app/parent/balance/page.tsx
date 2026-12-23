'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { EditableBalanceSettings } from '@/config/balance';
import { AppShell } from '@/components/AppShell';
import {
  ParentBalanceView,
  type ParentAuditItem,
} from '@/components/ParentConsoleViews';
import { LoadingParchment, StoryButton } from '@/components/StorybookChrome';
import { apiFetch, ClientApiError } from '@/components/client-api';

interface BalanceGetResponse {
  revision: number;
  settings: EditableBalanceSettings;
}

interface OverviewAuditMini {
  family: { name: string };
  auditLogs: Array<{
    id: string;
    action: string;
    targetType: string;
    targetId: string;
    actorDisplayName: string;
    createdAt: string;
  }>;
}

interface BalancePreviewResponse {
  currentRevision: number;
  impact: {
    changedBandCount?: number;
    changedPriceCount?: number;
    changedThresholdCount?: number;
    readerMilestoneImpacts?: Array<{
      displayName: string;
      newlyGrantedOrdinals: number[];
    }>;
  };
}

export default function ParentBalancePage() {
  const router = useRouter();
  const [balanceData, setBalanceData] = useState<BalanceGetResponse | null>(null);
  const [overview, setOverview] = useState<OverviewAuditMini | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setErrorMsg(null);
    try {
      const [bRes, oRes] = await Promise.all([
        apiFetch<BalanceGetResponse>('/api/parent/balance'),
        apiFetch<OverviewAuditMini>('/api/parent/overview'),
      ]);
      setBalanceData(bRes);
      setOverview(oRes);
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
        setErrorMsg('Could not load balance settings right now.');
      }
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  if (loading) {
    return (
      <AppShell summary={{ displayName: 'Parent', role: 'parent' }}>
        <LoadingParchment label="Loading balance settings..." />
      </AppShell>
    );
  }

  if (errorMsg || !balanceData || !overview) {
    return (
      <AppShell summary={{ displayName: 'Parent', role: 'parent' }}>
        <div style={{ maxWidth: '460px', margin: '32px auto', display: 'grid', gap: '12px' }}>
          <div className="oms-alert oms-alert--error" role="alert">
            {errorMsg ?? 'Could not load balance settings.'}
          </div>
          <StoryButton variant="primary" full onClick={() => void loadData()}>
            Try again
          </StoryButton>
        </div>
      </AppShell>
    );
  }

  const auditItems: ParentAuditItem[] = overview.auditLogs.map((l) => ({
    id: l.id,
    action: l.action,
    targetType: l.targetType,
    targetId: l.targetId,
    createdAt: l.createdAt,
    summary: `by ${l.actorDisplayName}`,
  }));

  return (
    <AppShell summary={{ displayName: overview.family.name, role: 'parent' }}>
      <ParentBalanceView
        settings={balanceData.settings}
        auditLogs={auditItems}
        exportUrl="/api/parent/export"
        onPreviewSettings={async (next) => {
          try {
            const res = await apiFetch<BalancePreviewResponse>('/api/parent/balance', {
              method: 'POST',
              body: { settings: next, preview: true },
            });
            const extraKeys = (res.impact.readerMilestoneImpacts ?? [])
              .filter((r) => r.newlyGrantedOrdinals.length > 0)
              .map((r) => ({
                displayName: r.displayName,
                extraKeys: r.newlyGrantedOrdinals.length,
              }));
            return {
              valid: true,
              impactSummary:
                'Settings are valid. Past awards, earned rooms, and owned furniture remain untouched.',
              newlyGrantedKeysByReader: extraKeys,
            };
          } catch (err) {
            if (err instanceof ClientApiError) {
              const errs = Array.isArray(err.details?.errors)
                ? (err.details?.errors as string[])
                : [err.message];
              return {
                valid: false,
                errors: errs,
                impactSummary: err.message,
              };
            }
            throw err;
          }
        }}
        onSaveSettings={async (next) => {
          await apiFetch('/api/parent/balance', {
            method: 'POST',
            body: {
              settings: next,
              preview: false,
              expectedRevision: balanceData.revision,
            },
          });
          await loadData();
        }}
      />
    </AppShell>
  );
}
