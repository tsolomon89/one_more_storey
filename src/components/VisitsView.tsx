'use client';

import React, { useState } from 'react';
import type { SvgAssetDef } from '@/artwork/types';
import { SvgAssetView } from '@/rendering/SvgAssetView';
import {
  ArchFrame,
  RibbonBanner,
  StoryButton,
  StoryInput,
  StoryLinkButton,
  StorySwitch,
} from './StorybookChrome';

export interface OwnerVisitPolicyModel {
  playerId: string;
  enabled: boolean;
  hasSecret: boolean;
  shareFinishedBooks: boolean;
  accessVersion: number;
  suggestedPhrases?: readonly string[];
}

export interface VisitSettingsViewProps {
  policy: OwnerVisitPolicyModel;
  keyAsset?: SvgAssetDef | null;
  onUpdatePolicy: (payload: {
    enabled?: boolean;
    secret?: string;
    shareFinishedBooks?: boolean;
    closeVisits?: boolean;
  }) => Promise<void>;
}

/**
 * Owner "My house key" panel matching Board 05 screen 1.
 * Keeps login username private; manages Allow visits, shareable Player ID,
 * separate Visit secret (masked with reveal & suggested unrelated-word phrases),
 * Close visits, and Show my finished books to visitors switch.
 */
export function VisitSettingsView({
  policy,
  keyAsset,
  onUpdatePolicy,
}: VisitSettingsViewProps) {
  const [editingSecret, setEditingSecret] = useState(!policy.hasSecret);
  const [newSecret, setNewSecret] = useState('');
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const run = async (
    payload: Parameters<VisitSettingsViewProps['onUpdatePolicy']>[0],
    successMsg: string,
  ) => {
    if (busy) return;
    setErrorMsg(null);
    setFeedback(null);
    setBusy(true);
    try {
      await onUpdatePolicy(payload);
      setFeedback(successMsg);
      if (payload.secret) {
        setNewSecret('');
        setEditingSecret(false);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not update visit settings.');
    } finally {
      setBusy(false);
    }
  };

  const handleToggleAllow = async (next: boolean) => {
    if (next && !policy.hasSecret) {
      setEditingSecret(true);
      setErrorMsg('Choose a visit secret first, then your door will open for visits.');
      return;
    }
    await run(
      { enabled: next },
      next
        ? 'Your house is now open to visitors with your Player ID and visit secret.'
        : 'Visits are now closed and any current visitors have been signed out.',
    );
  };

  const handleSaveSecret = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newSecret.trim();
    if (!cleaned) {
      setErrorMsg('Please type a memorable visit secret or tap a suggested phrase.');
      return;
    }
    await run(
      { secret: cleaned, enabled: true },
      'Visit secret updated! Previous visitors will need the new secret.',
    );
  };

  return (
    <div style={{ maxWidth: '560px', margin: '0 auto', display: 'grid', gap: '16px' }}>
      <ArchFrame>
        <div style={{ display: 'grid', gap: '14px' }}>
          <RibbonBanner title="My house key" subtitle="Share visits safely — never your password" />

          {keyAsset ? (
            <div style={{ width: '112px', margin: '-6px auto 0' }}>
              <SvgAssetView asset={keyAsset} width="100%" decorative />
            </div>
          ) : null}

          <StorySwitch
            label="Allow visits"
            checked={policy.enabled}
            disabled={busy}
            onChange={handleToggleAllow}
            helpText="Off by default. Turn off any time to close the front door right away."
          />

          {/* Shareable Player ID (NEVER login username!) */}
          <div className="oms-switch-row" data-testid="owner-player-id-row">
            <span className="oms-label">Player ID</span>
            <strong
              style={{
                fontSize: '1.1rem',
                letterSpacing: '0.06em',
                padding: '4px 12px',
                borderRadius: '999px',
                background: 'var(--oms-paper-warm)',
                border: '1.5px solid var(--oms-oak-mid)',
              }}
              data-testid="owner-player-id"
            >
              {policy.playerId}
            </strong>
          </div>

          {/* Masked Visit secret indicator */}
          <div className="oms-switch-row">
            <span className="oms-label">Visit secret</span>
            <span style={{ fontWeight: 700, letterSpacing: '0.14em' }} data-testid="owner-secret-mask">
              {policy.hasSecret ? '••••••••' : 'Not set yet'}
            </span>
          </div>

          <StorySwitch
            label="Show my finished books to visitors"
            checked={policy.shareFinishedBooks}
            disabled={busy}
            onChange={(next) =>
              run(
                { shareFinishedBooks: next },
                next
                  ? 'Visitors can now see your finished book titles and covers only.'
                  : 'Visitors now see colourful decorative spines only.',
              )
            }
            helpText="Dates, points, reading lists and progress are always kept private."
          />

          {editingSecret ? (
            <form
              onSubmit={handleSaveSecret}
              className="oms-card"
              style={{ display: 'grid', gap: '12px' }}
              data-testid="visit-secret-form"
            >
              <StoryInput
                label="New visit secret"
                type="password"
                value={newSecret}
                onChange={setNewSecret}
                placeholder="e.g. lantern-meadow-teacup"
                allowReveal
                helpText="Use a memorable phrase of unrelated words. Do not reuse your login password."
              />

              {policy.suggestedPhrases && policy.suggestedPhrases.length > 0 ? (
                <div style={{ display: 'grid', gap: '6px' }}>
                  <span className="oms-help">Or pick a suggested phrase:</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {policy.suggestedPhrases.map((phrase) => (
                      <button
                        key={phrase}
                        type="button"
                        className="oms-badge"
                        style={{ cursor: 'pointer', minHeight: '38px' }}
                        onClick={() => setNewSecret(phrase)}
                      >
                        {phrase}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <StoryButton type="submit" variant="primary" disabled={busy || !newSecret.trim()} testId="save-visit-secret-btn">
                  {busy ? 'Saving...' : 'Save secret & open door'}
                </StoryButton>
                {policy.hasSecret ? (
                  <StoryButton variant="secondary" onClick={() => setEditingSecret(false)}>
                    Cancel
                  </StoryButton>
                ) : null}
              </div>
            </form>
          ) : null}

          {errorMsg ? (
            <div className="oms-alert oms-alert--error" role="alert">
              {errorMsg}
            </div>
          ) : null}

          {feedback ? (
            <div className="oms-alert oms-alert--success" role="status">
              {feedback}
            </div>
          ) : null}

          <div style={{ display: 'grid', gap: '10px' }}>
            {!editingSecret ? (
              <StoryButton
                variant="primary"
                full
                disabled={busy}
                onClick={() => setEditingSecret(true)}
                testId="change-secret-btn"
              >
                Change secret
              </StoryButton>
            ) : null}

            {policy.enabled ? (
              <StoryButton
                variant="secondary"
                full
                disabled={busy}
                onClick={() =>
                  run(
                    { closeVisits: true, enabled: false },
                    'Visits closed. All active guests have been signed out.',
                  )
                }
                testId="close-visits-btn"
              >
                Close visits
              </StoryButton>
            ) : null}

            <StoryLinkButton href="/visits/enter" variant="primary" full testId="go-visit-house-btn">
              Visit a house
            </StoryLinkButton>
          </div>
        </div>
      </ArchFrame>
    </div>
  );
}

export interface VisitEnterViewProps {
  doorAsset?: SvgAssetDef | null;
  onSubmitVisit: (playerId: string, secret: string) => Promise<void>;
}

/**
 * Visitor entry screen matching Board 05 screen 2.
 * Always shows one uniform friendly error message on unknown ID / closed door / wrong secret.
 */
export function VisitEnterView({ doorAsset, onSubmitVisit }: VisitEnterViewProps) {
  const [playerId, setPlayerId] = useState('');
  const [secret, setSecret] = useState('');
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setErrorMsg(null);
    setBusy(true);
    try {
      await onSubmitVisit(playerId.trim().toUpperCase(), secret);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'We could not open that house right now. Check the Player ID and visit secret, and ask if visits are open.',
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ maxWidth: '540px', margin: '0 auto' }}>
      <ArchFrame>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '14px' }}>
          <RibbonBanner title="Visit a house" subtitle="Your login password always stays private" />

          {doorAsset ? (
            <div style={{ width: '100%', maxWidth: '280px', margin: '-6px auto 0', borderRadius: '18px', overflow: 'hidden' }}>
              <SvgAssetView asset={doorAsset} width="100%" decorative />
            </div>
          ) : null}

          <StoryInput
            label="Player ID"
            value={playerId}
            onChange={setPlayerId}
            placeholder="e.g. ABC-12"
            required
            disabled={busy}
            autoComplete="off"
          />

          <StoryInput
            label="Visit secret"
            type="password"
            value={secret}
            onChange={setSecret}
            placeholder="Enter the house visit secret"
            required
            disabled={busy}
            allowReveal
            autoComplete="off"
            helpText="Enter the owner's separate visit secret — never enter a login password here."
          />

          {errorMsg ? (
            <div className="oms-alert oms-alert--error" role="alert" data-testid="visit-enter-error">
              {errorMsg}
            </div>
          ) : null}

          <div style={{ display: 'grid', gap: '10px' }}>
            <StoryButton
              type="submit"
              variant="primary"
              full
              disabled={busy || !playerId.trim() || !secret}
              testId="visit-submit-btn"
            >
              {busy ? 'Knocking...' : 'Visit'}
            </StoryButton>
            <StoryLinkButton href="/house" variant="secondary" full testId="visit-go-home-btn">
              Go home
            </StoryLinkButton>
          </div>
        </form>
      </ArchFrame>
    </div>
  );
}
