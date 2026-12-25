'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import type { SvgAssetDef } from '@/artwork/types';
import { BookCoverView } from '@/rendering/BookCoverView';
import {
  ArchFrame,
  BrassStarIcon,
  RibbonBanner,
  StoryButton,
  StoryLinkButton,
} from './StorybookChrome';

export interface ShelfBookItem {
  workId: string;
  title: string;
  author: string | null;
  coverUrl: string | null;
  coverSvgAsset?: SvgAssetDef | null;
  status: 'want_to_read' | 'reading' | 'finished';
  isFavourite: boolean;
  readCount: number;
  hasPendingAward?: boolean;
  percentRead?: number | null;
  lastCompletedAt?: string | null;
  lastPointsAwarded?: number | null;
  nextAwardPoints?: number | null;
  nextAwardPending?: boolean;
}

export type BookshelfTab = 'reading' | 'finished' | 'want_to_read' | 'favourites';

const TAB_DEFS: ReadonlyArray<{ id: BookshelfTab; label: string }> = [
  { id: 'reading', label: 'Reading' },
  { id: 'finished', label: 'Finished' },
  { id: 'want_to_read', label: 'Want to read' },
  { id: 'favourites', label: 'Favourites' },
];

export interface BookshelfViewProps {
  books: readonly ShelfBookItem[];
  initialTab?: BookshelfTab;
  showGoldenBookmarkOnFirstFinished?: boolean;
  onToggleFavourite?: (workId: string, nextValue: boolean) => Promise<void>;
}

/**
 * Storybook wooden bookshelf view matching Board 02 screen 1 (My bookshelf).
 * Supports Reading, Finished, Want to read, and Favourites filters, local search,
 * long-title wrapping, and graceful scaling to 100+ finished works.
 */
export function BookshelfView({
  books,
  initialTab = 'reading',
  showGoldenBookmarkOnFirstFinished = false,
  onToggleFavourite,
}: BookshelfViewProps) {
  const [activeTab, setActiveTab] = useState<BookshelfTab>(initialTab);
  const [filterText, setFilterText] = useState('');
  const [busyFavId, setBusyFavId] = useState<string | null>(null);

  const counts = useMemo(() => {
    let reading = 0;
    let finished = 0;
    let wantToRead = 0;
    let favourites = 0;
    for (const b of books) {
      if (b.status === 'reading') reading += 1;
      if (b.status === 'finished' || b.readCount > 0) finished += 1;
      if (b.status === 'want_to_read') wantToRead += 1;
      if (b.isFavourite) favourites += 1;
    }
    return { reading, finished, want_to_read: wantToRead, favourites };
  }, [books]);

  const filteredBooks = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return books.filter((b) => {
      const inTab =
        activeTab === 'reading'
          ? b.status === 'reading'
          : activeTab === 'finished'
            ? b.status === 'finished' || b.readCount > 0
            : activeTab === 'want_to_read'
              ? b.status === 'want_to_read'
              : b.isFavourite;
      if (!inTab) return false;
      if (!q) return true;
      return (
        b.title.toLowerCase().includes(q) ||
        (b.author ? b.author.toLowerCase().includes(q) : false)
      );
    });
  }, [activeTab, books, filterText]);

  // Chunk into wooden shelves of 2 items per shelf row (2 columns on desktop/tablet, 1 column on phones)
  const shelfRows = useMemo(() => {
    const rows: ShelfBookItem[][] = [];
    for (let i = 0; i < filteredBooks.length; i += 2) {
      rows.push(filteredBooks.slice(i, i + 2));
    }
    return rows;
  }, [filteredBooks]);

  const handleFav = async (book: ShelfBookItem) => {
    if (!onToggleFavourite || busyFavId) return;
    setBusyFavId(book.workId);
    try {
      await onToggleFavourite(book.workId, !book.isFavourite);
    } finally {
      setBusyFavId(null);
    }
  };

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', display: 'grid', gap: '16px' }}>
      <ArchFrame>
        <div style={{ display: 'grid', gap: '14px' }}>
          <RibbonBanner title="My bookshelf" subtitle="All your stories in one quiet place" />

          {/* Shelf tabs: Reading, Finished, Want to read, Favourites */}
          <div className="oms-tabs" role="tablist" aria-label="Bookshelf categories">
            {TAB_DEFS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className="oms-tab"
                onClick={() => setActiveTab(tab.id)}
                data-testid={`shelf-tab-${tab.id}`}
              >
                {tab.label} ({counts[tab.id]})
              </button>
            ))}
          </div>

          {/* Search within own books (scales effortlessly to 100+ titles) */}
          {books.length > 0 ? (
            <div className="oms-field">
              <label htmlFor="oms-shelf-filter" className="sr-only">
                Filter books on your shelf
              </label>
              <input
                id="oms-shelf-filter"
                type="search"
                className="oms-input"
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                placeholder="Filter by title or author..."
              />
            </div>
          ) : null}

          {/* Wooden shelves */}
          {filteredBooks.length === 0 ? (
            <div
              className="oms-card"
              style={{ textAlign: 'center', display: 'grid', gap: '12px', padding: '24px 16px' }}
              data-testid="bookshelf-empty"
            >
              <p style={{ fontWeight: 700, fontSize: '1.08rem' }}>
                {filterText.trim()
                  ? 'No matching books on this shelf.'
                  : activeTab === 'reading'
                    ? 'No books open right now.'
                    : activeTab === 'finished'
                      ? 'Your finished shelf is ready for its first story.'
                      : activeTab === 'want_to_read'
                        ? 'No saved books yet.'
                        : 'No favourite books starred yet.'}
              </p>
              <p className="oms-help">
                {filterText.trim()
                  ? 'Try clearing your filter or checking another tab.'
                  : 'Search for a book or add one by hand to begin.'}
              </p>
              {filterText.trim() ? (
                <StoryButton variant="secondary" onClick={() => setFilterText('')}>
                  Clear filter
                </StoryButton>
              ) : null}
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '18px' }} data-testid="bookshelf-rows">
              {shelfRows.map((row, rowIdx) => (
                <div key={`shelf-row-${rowIdx}`} style={{ display: 'grid', gap: '8px' }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))',
                      gap: '12px',
                      alignItems: 'stretch',
                    }}
                  >
                    {row.map((book, colIdx) => {
                      const isFirstFinished =
                        showGoldenBookmarkOnFirstFinished &&
                        activeTab === 'finished' &&
                        rowIdx === 0 &&
                        colIdx === 0;
                      const showPercentBadge =
                        book.status === 'reading' && typeof book.percentRead === 'number';
                      const showReadCountBadge = book.readCount > 0;
                      const showPendingBadge = Boolean(book.hasPendingAward);
                      const hasBadges =
                        showPercentBadge || showReadCountBadge || showPendingBadge;
                      return (
                        <article
                          key={book.workId}
                          className="oms-card"
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '10px',
                            padding: '12px',
                            minWidth: 0,
                          }}
                          data-testid={`shelf-book-${book.workId}`}
                        >
                          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                            <Link
                              href={`/books/${encodeURIComponent(book.workId)}`}
                              aria-label={`Open ${book.title}`}
                              style={{ flexShrink: 0 }}
                            >
                              <BookCoverView
                                title={book.title}
                                author={book.author}
                                coverUrl={book.coverUrl}
                                svgAsset={book.coverSvgAsset}
                                size="sm"
                                showGoldenBookmark={isFirstFinished}
                              />
                            </Link>
                            <div style={{ minWidth: 0, flex: 1, display: 'grid', gap: '4px' }}>
                              <Link
                                href={`/books/${encodeURIComponent(book.workId)}`}
                                style={{
                                  fontWeight: 700,
                                  fontSize: '0.98rem',
                                  color: 'var(--oms-ink)',
                                  textDecoration: 'none',
                                  overflowWrap: 'anywhere',
                                }}
                              >
                                {book.title}
                              </Link>
                              {book.author ? (
                                <span
                                  className="oms-help"
                                  style={{ overflowWrap: 'anywhere' }}
                                >
                                  {book.author}
                                </span>
                              ) : null}
                            </div>
                          </div>

                          {hasBadges ? (
                            <div
                              style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: '6px',
                              }}
                            >
                              {showPercentBadge ? (
                                <span className="oms-badge oms-badge--forest">
                                  {book.percentRead}% read
                                </span>
                              ) : null}
                              {showReadCountBadge ? (
                                <span className="oms-badge oms-badge--gold">
                                  <BrassStarIcon size={12} />
                                  {book.readCount === 1
                                    ? 'Read once'
                                    : `Read ${book.readCount} times`}
                                </span>
                              ) : null}
                              {showPendingBadge ? (
                                <span className="oms-badge oms-badge--pending">
                                  Points pending
                                </span>
                              ) : null}
                            </div>
                          ) : null}

                          <div
                            style={{
                              marginTop: 'auto',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: '8px',
                            }}
                          >
                            <StoryLinkButton
                              href={
                                book.status === 'reading'
                                  ? `/books/${encodeURIComponent(book.workId)}/log`
                                  : `/books/${encodeURIComponent(book.workId)}`
                              }
                              variant="secondary"
                              small
                            >
                              {book.status === 'reading' ? 'Log progress' : 'Open book'}
                            </StoryLinkButton>
                            {onToggleFavourite ? (
                              <button
                                type="button"
                                className="oms-btn oms-btn--ghost oms-btn--sm"
                                onClick={() => handleFav(book)}
                                disabled={busyFavId === book.workId}
                                aria-label={
                                  book.isFavourite
                                    ? `Remove ${book.title} from favourites`
                                    : `Add ${book.title} to favourites`
                                }
                                aria-pressed={book.isFavourite}
                                style={{
                                  width: '44px',
                                  height: '44px',
                                  padding: 0,
                                  flexShrink: 0,
                                  borderRadius: '50%',
                                }}
                              >
                                <span
                                  aria-hidden="true"
                                  style={{
                                    color: book.isFavourite ? 'var(--oms-berry)' : 'var(--oms-ink-muted)',
                                    fontSize: '1.25rem',
                                    lineHeight: 1,
                                  }}
                                >
                                  {book.isFavourite ? '♥' : '♡'}
                                </span>
                              </button>
                            ) : null}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                  <div className="oms-wood-plank" aria-hidden="true" />
                </div>
              ))}
            </div>
          )}

          {/* Primary CTA matching Board 02 screen 1 */}
          <div style={{ display: 'grid', gap: '10px', marginTop: '4px' }}>
            <StoryLinkButton href="/books/find" variant="primary" full testId="find-book-cta">
              Find a book
            </StoryLinkButton>
            <StoryLinkButton href="/rooms/living-room" variant="secondary" full>
              Back to Living Room
            </StoryLinkButton>
          </div>
        </div>
      </ArchFrame>
    </div>
  );
}
