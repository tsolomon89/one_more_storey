'use client';

import React, { useMemo, useState } from 'react';
import type { SvgAssetDef } from '@/artwork/types';
import { BookCoverView } from '@/rendering/BookCoverView';
import { SvgAssetView } from '@/rendering/SvgAssetView';
import { getClientAssetById } from '@/rendering/artwork-client';
import {
  ArchFrame,
  RibbonBanner,
  StoryButton,
  StoryInput,
  StoryLinkButton,
} from './StorybookChrome';

export interface ReadingLogViewProps {
  workId: string;
  title: string;
  author: string | null;
  coverUrl: string | null;
  coverSvgAsset?: SvgAssetDef | null;
  paperIconAsset?: SvgAssetDef | null;
  kindleIconAsset?: SvgAssetDef | null;
  initialFormat: 'paper' | 'kindle' | null;
  initialCurrentPage: number | null;
  initialTotalPages: number | null;
  initialPercent: number | null;
  isReread?: boolean;
  onSaveProgress: (payload: {
    format: 'paper' | 'kindle';
    currentPage?: number | null;
    totalPages?: number | null;
    percentRead?: number | null;
  }) => Promise<void>;
}

/**
 * Reading Log view matching Board 10 (Choose format -> Paper book -> Kindle)
 * and Board 09 screen 3 (My progress 60% -> Save progress / I finished it!).
 * Explicitly never awards points for progress updates or reaching 100%.
 */
export function ReadingLogView({
  workId,
  title,
  author,
  coverUrl,
  coverSvgAsset,
  paperIconAsset,
  kindleIconAsset,
  initialFormat,
  initialCurrentPage,
  initialTotalPages,
  initialPercent,
  isReread = false,
  onSaveProgress,
}: ReadingLogViewProps) {
  const resolvedPaperIcon = paperIconAsset ?? getClientAssetById('library-reading-paper') ?? null;
  const resolvedKindleIcon = kindleIconAsset ?? getClientAssetById('library-reading-device') ?? null;
  const [format, setFormat] = useState<'paper' | 'kindle' | null>(initialFormat);
  const [currentPage, setCurrentPage] = useState(
    initialCurrentPage !== null ? String(initialCurrentPage) : '',
  );
  const [totalPages, setTotalPages] = useState(
    initialTotalPages !== null ? String(initialTotalPages) : '',
  );
  const [percent, setPercent] = useState<number>(
    initialPercent !== null ? Math.max(0, Math.min(100, Math.round(initialPercent))) : 0,
  );
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const computedPaperPercent = useMemo(() => {
    const cur = Number.parseInt(currentPage, 10);
    const tot = Number.parseInt(totalPages, 10);
    if (!Number.isInteger(cur) || !Number.isInteger(tot) || tot <= 0 || cur < 0) return null;
    return Math.min(100, Math.round((cur / tot) * 100));
  }, [currentPage, totalPages]);

  const displayedPercent = format === 'paper' ? (computedPaperPercent ?? 0) : percent;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!format || saving) return;
    setErrorMsg(null);
    setSavedNotice(null);

    if (format === 'paper') {
      const cur = currentPage.trim() ? Number.parseInt(currentPage.trim(), 10) : 0;
      const tot = totalPages.trim() ? Number.parseInt(totalPages.trim(), 10) : null;
      if (!Number.isInteger(cur) || cur < 0) {
        setErrorMsg('Current page must be 0 or higher.');
        return;
      }
      if (tot !== null && (!Number.isInteger(tot) || tot <= 0)) {
        setErrorMsg('Total pages must be a whole number above zero.');
        return;
      }
      if (tot !== null && cur > tot) {
        setErrorMsg('Current page cannot be greater than total pages.');
        return;
      }
      const pct = tot && tot > 0 ? Math.min(100, Math.round((cur / tot) * 100)) : null;
      setSaving(true);
      try {
        await onSaveProgress({
          format: 'paper',
          currentPage: cur,
          totalPages: tot,
          percentRead: pct,
        });
        setSavedNotice(
          tot ? `Saved page ${cur} of ${tot} (${pct}%).` : `Saved page ${cur}.`,
        );
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : 'Could not save progress right now.');
      } finally {
        setSaving(false);
      }
    } else {
      const clamped = Math.max(0, Math.min(100, Math.round(percent)));
      setSaving(true);
      try {
        await onSaveProgress({
          format: 'kindle',
          currentPage: null,
          totalPages: null,
          percentRead: clamped,
        });
        setSavedNotice(`Saved ${clamped}% on Kindle.`);
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : 'Could not save progress right now.');
      } finally {
        setSaving(false);
      }
    }
  };

  // Board 10 screen 1: Format Chooser
  if (!format) {
    return (
      <div style={{ maxWidth: '540px', margin: '0 auto' }}>
        <ArchFrame>
          <div style={{ display: 'grid', gap: '16px', textAlign: 'center' }}>
            <RibbonBanner title={title} subtitle="How are you reading?" />

            <div style={{ display: 'grid', justifyItems: 'center', gap: '8px' }}>
              <BookCoverView
                title={title}
                author={author}
                coverUrl={coverUrl}
                svgAsset={coverSvgAsset}
                size="md"
              />
              <div className="oms-wood-plank" style={{ maxWidth: '280px' }} aria-hidden="true" />
            </div>

            <div style={{ display: 'grid', gap: '12px' }}>
              <button
                type="button"
                className="oms-card"
                onClick={() => setFormat('paper')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '14px',
                  minHeight: '64px',
                  cursor: 'pointer',
                  fontSize: '1.15rem',
                  fontWeight: 700,
                }}
                data-testid="choose-format-paper"
              >
                {resolvedPaperIcon ? (
                  <SvgAssetView asset={resolvedPaperIcon} width={44} height={44} decorative />
                ) : null}
                <span>Paper book</span>
              </button>

              <button
                type="button"
                className="oms-card"
                onClick={() => setFormat('kindle')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '14px',
                  minHeight: '64px',
                  cursor: 'pointer',
                  fontSize: '1.15rem',
                  fontWeight: 700,
                }}
                data-testid="choose-format-kindle"
              >
                {resolvedKindleIcon ? (
                  <SvgAssetView asset={resolvedKindleIcon} width={44} height={44} decorative />
                ) : null}
                <span>Kindle</span>
              </button>
            </div>

            <StoryLinkButton href={`/books/${encodeURIComponent(workId)}`} variant="ghost" full>
              Back to book
            </StoryLinkButton>
          </div>
        </ArchFrame>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '540px', margin: '0 auto' }}>
      <ArchFrame>
        <form onSubmit={handleSave} style={{ display: 'grid', gap: '16px' }}>
          <RibbonBanner
            title={isReread ? 'My progress' : format === 'paper' ? 'Paper book' : 'Kindle'}
            subtitle={title}
          />

          {/* Live progress summary bar matching Board 09 screen 3 */}
          <div style={{ display: 'grid', gap: '8px', textAlign: 'center' }}>
            <div
              style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--oms-ink)' }}
              data-testid="progress-percent-display"
            >
              {displayedPercent}%
            </div>
            <div
              className="oms-progress-track"
              role="progressbar"
              aria-valuenow={displayedPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Reading progress"
            >
              <div
                className={`oms-progress-fill ${isReread ? 'oms-progress-fill--gold' : ''}`}
                style={{ width: `${displayedPercent}%` }}
              />
            </div>
            <span className="oms-help">
              Saving your place helps you remember where you left off. Points are awarded only when
              you confirm &ldquo;I finished it!&rdquo;.
            </span>
          </div>

          {format === 'paper' ? (
            <div style={{ display: 'grid', gap: '12px' }}>
              <StoryInput
                label="Current page"
                type="number"
                inputMode="numeric"
                min={0}
                value={currentPage}
                onChange={setCurrentPage}
                placeholder="e.g. 24"
              />
              <StoryInput
                label="Total pages"
                type="number"
                inputMode="numeric"
                min={1}
                value={totalPages}
                onChange={setTotalPages}
                placeholder="e.g. 40"
              />
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '10px', textAlign: 'center' }}>
              <label htmlFor="oms-kindle-percent" className="oms-label">
                Percentage read
              </label>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '12px',
                }}
              >
                <button
                  type="button"
                  className="oms-btn oms-btn--primary"
                  style={{ width: '48px', height: '48px', padding: 0, borderRadius: '50%', fontSize: '1.5rem' }}
                  onClick={() => setPercent((p) => Math.max(0, p - 5))}
                  aria-label="Decrease percentage by 5"
                  data-testid="kindle-minus-btn"
                >
                  −
                </button>
                <input
                  id="oms-kindle-percent"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={100}
                  className="oms-input oms-input--no-spin"
                  style={{
                    width: '132px',
                    padding: '10px 12px',
                    textAlign: 'center',
                    fontSize: '1.5rem',
                    fontWeight: 700,
                  }}
                  value={percent}
                  onChange={(e) => {
                    const n = Number.parseInt(e.target.value, 10);
                    setPercent(Number.isNaN(n) ? 0 : Math.max(0, Math.min(100, n)));
                  }}
                  data-testid="kindle-percent-input"
                />
                <button
                  type="button"
                  className="oms-btn oms-btn--primary"
                  style={{ width: '48px', height: '48px', padding: 0, borderRadius: '50%', fontSize: '1.5rem' }}
                  onClick={() => setPercent((p) => Math.min(100, p + 5))}
                  aria-label="Increase percentage by 5"
                  data-testid="kindle-plus-btn"
                >
                  +
                </button>
              </div>
              <span className="oms-help">Manual percentage entry — no Amazon sign-in needed.</span>
            </div>
          )}

          {errorMsg ? (
            <div className="oms-alert oms-alert--error" role="alert">
              {errorMsg}
            </div>
          ) : null}

          {savedNotice ? (
            <div className="oms-alert oms-alert--success" role="status" data-testid="progress-saved-notice">
              {savedNotice}
            </div>
          ) : null}

          <div style={{ display: 'grid', gap: '10px' }}>
            <StoryButton type="submit" variant="primary" full disabled={saving} testId="save-progress-btn">
              {saving ? 'Saving...' : 'Save progress'}
            </StoryButton>

            <StoryLinkButton
              href={`/books/${encodeURIComponent(workId)}/finish`}
              variant="secondary"
              full
              testId="finish-from-log-btn"
            >
              I finished it!
            </StoryLinkButton>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <button
                type="button"
                className="oms-btn oms-btn--ghost oms-btn--sm"
                style={{ padding: '6px 8px', fontSize: '0.88rem', whiteSpace: 'nowrap' }}
                onClick={() => setFormat(format === 'paper' ? 'kindle' : 'paper')}
              >
                Switch to {format === 'paper' ? 'Kindle' : 'Paper book'}
              </button>
              <StoryLinkButton
                href={`/books/${encodeURIComponent(workId)}`}
                variant="ghost"
                small
                className="oms-log-back-link"
              >
                Back to book
              </StoryLinkButton>
            </div>
          </div>
        </form>
      </ArchFrame>
    </div>
  );
}
