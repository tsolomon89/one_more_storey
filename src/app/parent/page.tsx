'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppShell } from '@/components/AppShell';
import {
  ArchFrame,
  LoadingParchment,
  RibbonBanner,
  StoryButton,
  StoryLinkButton,
} from '@/components/StorybookChrome';
import { apiFetch, ClientApiError } from '@/components/client-api';

interface ParentOverviewResponse {
  family: { id: string; name: string };
  settingsRevision: number;
  pendingAttemptsCount: number;
  totalWorksCount: number;
  worksMissingExactCount: number;
  readers: Array<{
    id: string;
    username: string;
    displayName: string;
    playerId: string;
    defaultDifficulty: string;
    wallet: { lifetimePoints: number; availablePoints: number };
    openRoomsCount: number;
    unclaimedKeysCount: number;
    distinctFinishedWorks: number;
    pendingCount: number;
    visitsEnabled: boolean;
  }>;
  auditLogs: Array<{
    id: string;
    action: string;
    targetType: string;
    targetId: string;
    actorDisplayName: string;
    createdAt: string;
  }>;
}

export default function ParentOverviewPage() {
  const router = useRouter();
  const [data, setData] = useState<ParentOverviewResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setErrorMsg(null);
    try {
      const res = await apiFetch<ParentOverviewResponse>('/api/parent/overview');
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
        setErrorMsg('Could not load family overview right now.');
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
        <LoadingParchment label="Opening family console..." />
      </AppShell>
    );
  }

  if (errorMsg || !data) {
    return (
      <AppShell summary={{ displayName: 'Parent', role: 'parent' }}>
        <div style={{ maxWidth: '460px', margin: '32px auto', display: 'grid', gap: '12px' }}>
          <div className="oms-alert oms-alert--error" role="alert">
            {errorMsg ?? 'Could not open family console.'}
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
      <div style={{ maxWidth: '1040px', margin: '0 auto', display: 'grid', gap: '18px' }} data-testid="parent-overview">
        <ArchFrame soft>
          <div style={{ display: 'grid', gap: '18px' }}>
            <RibbonBanner
              title={data.family.name}
              subtitle="Parent administration — manage readers, word counts, balance & exports"
            />

            {/* Top summary badges */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
              <span className="oms-badge oms-badge--forest">
                {data.readers.length} {data.readers.length === 1 ? 'reader' : 'readers'}
              </span>
              <span className="oms-badge">{data.totalWorksCount} family books</span>
              <span
                className={`oms-badge ${
                  data.pendingAttemptsCount > 0 ? 'oms-badge--pending' : 'oms-badge--forest'
                }`}
              >
                {data.pendingAttemptsCount} pending finishes
              </span>
              <span className="oms-badge">
                {data.worksMissingExactCount} books without exact word count
              </span>
            </div>

            {/* Quick navigation cards */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                gap: '12px',
              }}
            >
              <div className="oms-card" style={{ display: 'grid', gap: '8px' }}>
                <h2 style={{ fontSize: '1.1rem' }}>Readers & Logins</h2>
                <p className="oms-help">
                  Add readers, reset forgotten logins, adjust challenge level, or close visits.
                </p>
                <StoryLinkButton href="/parent/readers" variant="primary" small>
                  Manage readers
                </StoryLinkButton>
              </div>

              <div className="oms-card" style={{ display: 'grid', gap: '8px' }}>
                <h2 style={{ fontSize: '1.1rem' }}>Pending & Metadata Queue</h2>
                <p className="oms-help">
                  Resolve pending book lengths, backfill exact word counts, define series & merge
                  duplicates.
                </p>
                <StoryLinkButton href="/parent/queue" variant="primary" small>
                  Open queue ({data.pendingAttemptsCount})
                </StoryLinkButton>
              </div>

              <div className="oms-card" style={{ display: 'grid', gap: '8px' }}>
                <h2 style={{ fontSize: '1.1rem' }}>Balance & Export</h2>
                <p className="oms-help">
                  Preview & tune word bands, item prices, unlock thresholds, or export family JSON.
                </p>
                <StoryLinkButton href="/parent/balance" variant="primary" small>
                  Balance & export
                </StoryLinkButton>
              </div>
            </div>

            {/* Reader snapshots */}
            <section style={{ display: 'grid', gap: '10px' }}>
              <h2 style={{ fontSize: '1.15rem' }}>Readers at a glance</h2>
              {data.readers.length === 0 ? (
                <div className="oms-card">
                  <p className="oms-help">
                    No reader accounts yet. Add your first reader in Manage readers.
                  </p>
                </div>
              ) : (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                    gap: '12px',
                  }}
                >
                  {data.readers.map((r) => (
                    <div key={r.id} className="oms-card" style={{ display: 'grid', gap: '6px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <strong style={{ fontSize: '1.08rem' }}>{r.displayName}</strong>
                        <span className="oms-badge">{r.playerId}</span>
                      </div>
                      <span className="oms-help">
                        {r.wallet.availablePoints} available · {r.wallet.lifetimePoints} lifetime pts
                      </span>
                      <span className="oms-help">
                        {r.openRoomsCount} / 15 rooms open · {r.distinctFinishedWorks} books finished
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Recent audit log */}
            <section className="oms-card" style={{ display: 'grid', gap: '8px' }}>
              <h2 style={{ fontSize: '1.08rem' }}>Recent changes</h2>
              {data.auditLogs.length === 0 ? (
                <p className="oms-help">No administrative changes recorded yet.</p>
              ) : (
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '6px' }}>
                  {data.auditLogs.slice(0, 8).map((log) => (
                    <li
                      key={log.id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: '8px',
                        flexWrap: 'wrap',
                        fontSize: '0.9rem',
                        borderBottom: '1px solid rgba(140, 88, 38, 0.2)',
                        paddingBottom: '5px',
                      }}
                    >
                      <span>
                        <strong>{log.action}</strong> ({log.targetType})
                      </span>
                      <span className="oms-help">
                        {log.actorDisplayName} · {log.createdAt.slice(0, 16).replace('T', ' ')}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </ArchFrame>
      </div>
    </AppShell>
  );
}
