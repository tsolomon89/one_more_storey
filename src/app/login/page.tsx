'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { architectureAssets } from '@/artwork/shared/architecture';
import { interfaceAssets } from '@/artwork/shared/interface';
import { SvgAssetView } from '@/rendering/SvgAssetView';
import { ArchFrame, StoryButton, StoryInput } from '@/components/StorybookChrome';
import { apiFetch, ClientApiError } from '@/components/client-api';

interface LoginResponse {
  account: {
    id: string;
    role: 'parent' | 'reader';
    username: string;
    displayName: string;
  };
}

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const doorAsset = useMemo(
    () => architectureAssets.find((a) => a.id === 'architecture-door-arch'),
    [],
  );
  const ribbonAsset = useMemo(
    () => interfaceAssets.find((a) => a.id === 'interface-title-ribbon'),
    [],
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMessage(null);
    setSubmitting(true);

    try {
      const result = await apiFetch<LoginResponse>('/api/auth/login', {
        method: 'POST',
        body: {
          username: username.trim(),
          password,
        },
      });
      if (result.account.role === 'parent') {
        router.replace('/parent');
      } else {
        router.replace('/house');
      }
      router.refresh();
    } catch (err) {
      if (err instanceof ClientApiError) {
        setErrorMessage(err.message);
      } else {
        setErrorMessage('Could not sign in right now. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="oms-main oms-main--narrow" id="main-content" style={{ paddingBottom: '28px' }}>
      <ArchFrame>
        <div style={{ display: 'grid', gap: '12px' }}>
          {/* Illustrated title ribbon matching Board 01 screen 1 */}
          <div style={{ position: 'relative', textAlign: 'center', margin: '-6px -6px 0' }}>
            {ribbonAsset ? (
              <div style={{ position: 'relative', width: '100%', maxWidth: '340px', margin: '0 auto' }}>
                <SvgAssetView asset={ribbonAsset} width="100%" decorative />
                <h1
                  style={{
                    position: 'absolute',
                    inset: '14% 14% 26%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 'clamp(1.2rem, 5vw, 1.55rem)',
                    lineHeight: 1.05,
                    color: 'var(--oms-ink)',
                  }}
                >
                  One More Storey
                </h1>
              </div>
            ) : (
              <h1 style={{ fontSize: '1.6rem' }}>One More Storey</h1>
            )}
          </div>

          {/* Arched wisteria cottage front door illustration */}
          {doorAsset ? (
            <div
              style={{
                width: '100%',
                maxWidth: '320px',
                margin: '-10px auto 0',
                borderRadius: '20px',
                overflow: 'hidden',
              }}
            >
              <SvgAssetView
                asset={doorAsset}
                width="100%"
                ariaLabel="Wisteria-framed green wooden cottage front door with a glowing round window"
              />
            </div>
          ) : null}

          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '12px' }} noValidate>
            <StoryInput
              label="Username"
              name="username"
              value={username}
              onChange={setUsername}
              placeholder="Enter your username"
              autoComplete="username"
              required
              disabled={submitting}
            />

            <StoryInput
              label="Password"
              name="password"
              type="password"
              value={password}
              onChange={setPassword}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              disabled={submitting}
              allowReveal
            />

            {errorMessage ? (
              <div className="oms-alert oms-alert--error" role="alert" data-testid="login-error">
                {errorMessage}
              </div>
            ) : null}

            <StoryButton
              type="submit"
              variant="primary"
              full
              disabled={submitting || !username.trim() || !password}
              testId="login-submit-btn"
            >
              {submitting ? 'Opening door...' : 'Come in'}
            </StoryButton>
          </form>
        </div>
      </ArchFrame>
    </main>
  );
}
