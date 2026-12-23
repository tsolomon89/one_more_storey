'use client';

import React, { useState } from 'react';
import type { SvgAssetDef } from '@/artwork/types';
import { DIFFICULTY_LABELS, type Difficulty } from '@/domain/types';
import { BookCoverView } from '@/rendering/BookCoverView';
import {
  ArchFrame,
  BrassStarIcon,
  RibbonBanner,
  StoryButton,
  StoryLinkButton,
} from './StorybookChrome';

export interface BookHistoryAttempt {
  attemptId: string;
  ordinalForWork: number | null;
  format: 'paper' | 'kindle';
  completedAt: string | null;
  pricingStatus: 'unpriced' | 'pending' | 'settled';
  pointsAwarded: number | null;
  difficultySnapshot: Difficulty | null;
}

export interface BookDetailModel {
  workId: string;
  title: string;
  author: string | null;
  coverUrl: string | null;
  coverSvgAsset?: SvgAssetDef | null;
  wordCount: number | null;
  wordBandLabel: string | null;
  isConfirmedWordless: boolean;
  seriesName?: string | null;
  seriesOrder?: number | null;
  seriesTotalVolumes?: number | null;
  status: 'none' | 'want_to_read' | 'reading' | 'finished';
  difficulty: Difficulty;
  isFavourite: boolean;
  activeAttempt: {
    attemptId: string;
    format: 'paper' | 'kindle';
    currentPage: number | null;
    totalPages: number | null;
    percentRead: number | null;
  } | null;
  completedAttempts: readonly BookHistoryAttempt[];
  nextAwardQuote: {
    status: 'known' | 'pending';
    points: number | null;
    readingOrdinal: number;
    isReread: boolean;
  };
}

export interface BookDetailViewProps {
  book: BookDetailModel;
  showGoldenBookmark?: boolean;
  rereadPromptMode?: boolean;
  onStartReading: () => Promise<void>;
  onSaveForLater: () => Promise<void>;
  onToggleFavourite: (next: boolean) => Promise<void>;
  onStartReread: () => Promise<void>;
}

function formatDateUk(iso: string | null): string {
  if (!iso) return 'Date recorded';
  try {
    return new Intl.DateTimeFormat('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

/**
 * Book detail & Reading Again view matching Board 02 screen 3 and Board 09 screens 1-2.
 */
export function BookDetailView({
  book,
  showGoldenBookmark = false,
  rereadPromptMode = false,
  onStartReading,
  onSaveForLater,
  onToggleFavourite,
  onStartReread,
}: BookDetailViewProps) {
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [showRereadConfirm, setShowRereadConfirm] = useState(rereadPromptMode);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const readCount = book.completedAttempts.length;
  const totalEarned = book.completedAttempts.reduce(
    (sum, a) => sum + (a.pricingStatus === 'settled' ? (a.pointsAwarded ?? 0) : 0),
    0,
  );
  const hasPending = book.completedAttempts.some((a) => a.pricingStatus === 'pending');

  const runAction = async (key: string, fn: () => Promise<void>) => {
    if (busyAction) return;
    setErrorMsg(null);
    setBusyAction(key);
    try {
      await fn();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not save right now.');
    } finally {
      setBusyAction(null);
    }
  };

  // Board 09 screen 2: explicit "Second read" / "Read again" confirmation card showing next award up front!
  if (showRereadConfirm && readCount > 0 && !book.activeAttempt) {
    const ordinalText =
      book.nextAwardQuote.readingOrdinal === 2
        ? 'Second read'
        : book.nextAwardQuote.readingOrdinal === 3
          ? 'Third read'
          : `Read #${book.nextAwardQuote.readingOrdinal}`;

    return (
      <div style={{ maxWidth: '520px', margin: '0 auto' }}>
        <ArchFrame>
          <div style={{ display: 'grid', gap: '16px', textAlign: 'center' }}>
            <RibbonBanner title={book.title} />

            <div style={{ display: 'grid', justifyItems: 'center', gap: '8px' }}>
              <BookCoverView
                title={book.title}
                author={book.author}
                coverUrl={book.coverUrl}
                svgAsset={book.coverSvgAsset}
                size="md"
                showGoldenBookmark={showGoldenBookmark}
              />
              <div className="oms-wood-plank" style={{ maxWidth: '280px' }} aria-hidden="true" />
            </div>

            <div style={{ display: 'grid', justifyItems: 'center', gap: '10px' }}>
              <span className="oms-badge" style={{ fontSize: '1rem', padding: '6px 18px' }}>
                {ordinalText}
              </span>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontSize: '1.45rem',
                  fontWeight: 700,
                }}
                data-testid="reread-award-preview"
              >
                <BrassStarIcon size={34} />
                <span>
                  {book.nextAwardQuote.status === 'known'
                    ? `${book.nextAwardQuote.points} ${
                        book.nextAwardQuote.points === 1 ? 'point' : 'points'
                      }`
                    : 'Points pending'}
                </span>
              </div>

              {book.nextAwardQuote.status === 'known' && book.nextAwardQuote.points === 0 ? (
                <p className="oms-help">
                  You have already earned all points for this book, but your reading history and
                  known words still grow!
                </p>
              ) : null}
            </div>

            {errorMsg ? (
              <div className="oms-alert oms-alert--error" role="alert">
                {errorMsg}
              </div>
            ) : null}

            <div style={{ display: 'grid', gap: '10px' }}>
              <StoryButton
                variant="primary"
                full
                disabled={busyAction !== null}
                onClick={() => runAction('reread', onStartReread)}
                testId="start-again-btn"
              >
                {busyAction === 'reread' ? 'Starting...' : 'Start again'}
              </StoryButton>
              <StoryButton
                variant="secondary"
                full
                disabled={busyAction !== null}
                onClick={() => setShowRereadConfirm(false)}
              >
                Back
              </StoryButton>
            </div>
          </div>
        </ArchFrame>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '620px', margin: '0 auto', display: 'grid', gap: '16px' }}>
      <ArchFrame>
        <div style={{ display: 'grid', gap: '16px' }}>
          <RibbonBanner
            title={readCount > 0 && !book.activeAttempt ? 'Finished' : book.title}
            subtitle={readCount > 0 && !book.activeAttempt ? book.title : book.author ?? undefined}
          />

          {/* Large illustrated cover resting on wooden shelf (Boards 02 & 09) */}
          <div style={{ display: 'grid', justifyItems: 'center', gap: '8px' }}>
            <BookCoverView
              title={book.title}
              author={book.author}
              coverUrl={book.coverUrl}
              svgAsset={book.coverSvgAsset}
              size="lg"
              showGoldenBookmark={showGoldenBookmark && readCount > 0}
            />
            <div className="oms-wood-plank" style={{ maxWidth: '320px' }} aria-hidden="true" />
          </div>

          {/* Author, word length / band, series & difficulty metadata */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            {book.author ? <span className="oms-badge">By {book.author}</span> : null}
            {book.isConfirmedWordless ? (
              <span className="oms-badge">Wordless picture book</span>
            ) : book.wordCount !== null ? (
              <span className="oms-badge">
                {book.wordCount.toLocaleString('en-GB')} known words
              </span>
            ) : book.wordBandLabel ? (
              <span className="oms-badge">{book.wordBandLabel}</span>
            ) : (
              <span className="oms-badge oms-badge--pending">Length not set yet</span>
            )}
            <span className="oms-badge">{DIFFICULTY_LABELS[book.difficulty]}</span>
            {book.seriesName ? (
              <span className="oms-badge">
                Series: {book.seriesName}
                {book.seriesOrder && book.seriesTotalVolumes
                  ? ` (${book.seriesOrder} of ${book.seriesTotalVolumes})`
                  : ''}
              </span>
            ) : null}
          </div>

          {/* Exact award preview or finished summary card */}
          {readCount > 0 && !book.activeAttempt ? (
            <div
              className="oms-card"
              style={{ textAlign: 'center', display: 'grid', gap: '6px' }}
              data-testid="finished-summary-card"
            >
              <strong style={{ fontSize: '1.1rem' }}>
                {readCount === 1 ? 'Read once' : `Read ${readCount} times`}
              </strong>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  fontSize: '1.08rem',
                  fontWeight: 700,
                }}
              >
                <BrassStarIcon size={20} />
                <span>{totalEarned} points earned</span>
              </div>
              {hasPending ? (
                <span className="oms-badge oms-badge--pending" style={{ justifySelf: 'center' }}>
                  On your shelf · points pending
                </span>
              ) : null}
            </div>
          ) : (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                fontSize: '1.25rem',
                fontWeight: 700,
              }}
              data-testid="book-award-preview"
            >
              <BrassStarIcon size={24} />
              <span>
                {book.nextAwardQuote.status === 'known'
                  ? `${book.nextAwardQuote.points} ${
                      book.nextAwardQuote.points === 1 ? 'point' : 'points'
                    }`
                  : 'Points pending (parent sets length)'}
              </span>
            </div>
          )}

          {errorMsg ? (
            <div className="oms-alert oms-alert--error" role="alert">
              {errorMsg}
            </div>
          ) : null}

          {/* Primary actions */}
          <div style={{ display: 'grid', gap: '10px' }}>
            {book.activeAttempt ? (
              <>
                <StoryLinkButton
                  href={`/books/${encodeURIComponent(book.workId)}/log`}
                  variant="primary"
                  full
                  testId="continue-reading-btn"
                >
                  {book.activeAttempt.percentRead !== null
                    ? `Update progress (${book.activeAttempt.percentRead}%)`
                    : 'Log reading progress'}
                </StoryLinkButton>
                <StoryLinkButton
                  href={`/books/${encodeURIComponent(book.workId)}/finish`}
                  variant="secondary"
                  full
                  testId="go-to-finish-btn"
                >
                  I finished it!
                </StoryLinkButton>
              </>
            ) : readCount > 0 ? (
              <StoryButton
                variant="primary"
                full
                onClick={() => setShowRereadConfirm(true)}
                testId="read-again-btn"
              >
                Read again
              </StoryButton>
            ) : (
              <>
                <StoryButton
                  variant="primary"
                  full
                  disabled={busyAction !== null}
                  onClick={() => runAction('start', onStartReading)}
                  testId="start-reading-btn"
                >
                  {busyAction === 'start' ? 'Starting...' : 'Start reading'}
                </StoryButton>
                <StoryButton
                  variant="secondary"
                  full
                  disabled={busyAction !== null || book.status === 'want_to_read'}
                  onClick={() => runAction('save', onSaveForLater)}
                  testId="save-for-later-btn"
                >
                  {book.status === 'want_to_read'
                    ? 'Saved in Want to read'
                    : busyAction === 'save'
                      ? 'Saving...'
                      : 'Save for later'}
                </StoryButton>
              </>
            )}

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <StoryButton
                variant="secondary"
                small
                disabled={busyAction !== null}
                onClick={() => runAction('fav', () => onToggleFavourite(!book.isFavourite))}
                testId="favourite-toggle-btn"
              >
                {book.isFavourite ? '♥ In favourites' : '♡ Add to favourites'}
              </StoryButton>
              <StoryLinkButton href="/books" variant="ghost" small>
                Back to My bookshelf
              </StoryLinkButton>
            </div>
          </div>

          {/* Full dated reading history (every read preserved, never discarded) */}
          {book.completedAttempts.length > 0 ? (
            <section
              className="oms-card"
              style={{ display: 'grid', gap: '10px' }}
              aria-label="Reading history"
              data-testid="book-reading-history"
            >
              <h2 style={{ fontSize: '1.08rem' }}>Reading history</h2>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '8px' }}>
                {book.completedAttempts.map((attempt) => (
                  <li
                    key={attempt.attemptId}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                      flexWrap: 'wrap',
                      paddingBottom: '8px',
                      borderBottom: '1px solid rgba(140, 88, 38, 0.2)',
                    }}
                  >
                    <div style={{ display: 'grid', gap: '2px' }}>
                      <strong>
                        Read #{attempt.ordinalForWork ?? 1} ·{' '}
                        {attempt.format === 'kindle' ? 'Kindle' : 'Paper book'}
                      </strong>
                      <span className="oms-help">{formatDateUk(attempt.completedAt)}</span>
                    </div>
                    <div>
                      {attempt.pricingStatus === 'pending' ? (
                        <span className="oms-badge oms-badge--pending">Points pending</span>
                      ) : (
                        <span className="oms-badge oms-badge--gold">
                          +{attempt.pointsAwarded ?? 0}{' '}
                          {(attempt.pointsAwarded ?? 0) === 1 ? 'point' : 'points'}
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </ArchFrame>
    </div>
  );
}
