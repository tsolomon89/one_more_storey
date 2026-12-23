'use client';

import React, { useEffect, useRef, useState } from 'react';
import type { SvgAssetDef } from '@/artwork/types';
import { BookCoverView } from '@/rendering/BookCoverView';
import {
  ArchFrame,
  RibbonBanner,
  StoryButton,
  StoryInput,
  StoryLinkButton,
} from './StorybookChrome';

export interface BookSearchResultItem {
  id: string;
  existingWorkId?: string | null;
  title: string;
  author: string | null;
  isbn: string | null;
  pageCount: number | null;
  wordCount: number | null;
  isConfirmedWordless?: boolean;
  coverUrl: string | null;
  coverSvgAsset?: SvgAssetDef | null;
  provider: 'openlibrary' | 'googlebooks' | 'manual' | 'fixture' | 'family';
  providerId: string;
  sourceLabel?: string;
}

export interface ManualBookInput {
  title: string;
  author: string;
  isbn: string;
  format: 'paper' | 'kindle';
  pageCount: number | null;
  wordCount: number | null;
  isConfirmedWordless: boolean;
}

interface BarcodeDetectorLike {
  detect(source: HTMLVideoElement): Promise<Array<{ rawValue?: string }>>;
}

declare global {
  interface Window {
    BarcodeDetector?: new (opts?: { formats?: string[] }) => BarcodeDetectorLike;
  }
}

export interface BookFindViewProps {
  initialQuery?: string;
  results: readonly BookSearchResultItem[];
  searching: boolean;
  searchError: string | null;
  providerWarnings?: readonly string[];
  onSearch: (query: string) => Promise<void>;
  onSelectResult: (item: BookSearchResultItem) => Promise<void>;
  onAddManual: (input: ManualBookInput) => Promise<void>;
}

/**
 * Find a book view matching Board 02 screen 2:
 * - Search by title, author, or ISBN
 * - Progressive BarcodeDetector camera scan ONLY when browser supports it & user taps button
 * - Graceful offline/provider-error handling
 * - "Add by hand" manual form always available
 */
export function BookFindView({
  initialQuery = '',
  results,
  searching,
  searchError,
  providerWarnings = [],
  onSearch,
  onSelectResult,
  onAddManual,
}: BookFindViewProps) {
  const [query, setQuery] = useState(initialQuery);
  const [hasSearched, setHasSearched] = useState(Boolean(initialQuery.trim()));
  const [selectingId, setSelectingId] = useState<string | null>(null);
  const [showManual, setShowManual] = useState(false);

  // Manual entry state
  const [manualTitle, setManualTitle] = useState('');
  const [manualAuthor, setManualAuthor] = useState('');
  const [manualIsbn, setManualIsbn] = useState('');
  const [manualFormat, setManualFormat] = useState<'paper' | 'kindle'>('paper');
  const [manualPages, setManualPages] = useState('');
  const [manualWords, setManualWords] = useState('');
  const [manualWordless, setManualWordless] = useState(false);
  const [manualSubmitting, setManualSubmitting] = useState(false);
  const [manualError, setManualError] = useState<string | null>(null);

  // Progressive BarcodeDetector state (never requests camera until user explicitly taps Scan)
  const [barcodeSupported, setBarcodeSupported] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [scanMessage, setScanMessage] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      typeof window.BarcodeDetector === 'function' &&
      typeof navigator !== 'undefined' &&
      Boolean(navigator.mediaDevices?.getUserMedia)
    ) {
      setBarcodeSupported(true);
    }
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  const stopScanner = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setScanning(false);
  };

  const startScanner = async () => {
    if (!window.BarcodeDetector || !navigator.mediaDevices?.getUserMedia) return;
    setScanMessage(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      streamRef.current = stream;
      setScanning(true);
      const detector = new window.BarcodeDetector({ formats: ['ean_13', 'ean_8', 'isbn'] });

      setTimeout(() => {
        const video = videoRef.current;
        if (!video) return;
        video.srcObject = stream;
        void video.play();

        const tick = async () => {
          if (!streamRef.current || !videoRef.current) return;
          try {
            const codes = await detector.detect(videoRef.current);
            const raw = codes[0]?.rawValue?.trim();
            if (raw) {
              stopScanner();
              setQuery(raw);
              setHasSearched(true);
              await onSearch(raw);
              return;
            }
          } catch {
            // Keep scanning frame-by-frame cleanly
          }
          rafRef.current = requestAnimationFrame(() => {
            void tick();
          });
        };
        rafRef.current = requestAnimationFrame(() => {
          void tick();
        });
      }, 60);
    } catch {
      stopScanner();
      setScanMessage('Camera was not allowed. Type the ISBN or title instead.');
    }
  };

  const handleSearchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = query.trim();
    if (!cleaned || searching) return;
    setHasSearched(true);
    await onSearch(cleaned);
  };

  const handleSelect = async (item: BookSearchResultItem) => {
    if (selectingId) return;
    setSelectingId(item.id);
    try {
      await onSelectResult(item);
    } finally {
      setSelectingId(null);
    }
  };

  const handleManualSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setManualError(null);
    const title = manualTitle.trim();
    if (!title) {
      setManualError('Please type the book title.');
      return;
    }
    const pages = manualPages.trim() ? Number.parseInt(manualPages.trim(), 10) : null;
    if (pages !== null && (!Number.isInteger(pages) || pages <= 0)) {
      setManualError('Page count must be a whole number above zero.');
      return;
    }
    const words =
      manualWordless
        ? 0
        : manualWords.trim()
          ? Number.parseInt(manualWords.trim(), 10)
          : null;
    if (words !== null && (!Number.isInteger(words) || words < 0)) {
      setManualError('Word count must be a whole number of 0 or more.');
      return;
    }

    setManualSubmitting(true);
    try {
      await onAddManual({
        title,
        author: manualAuthor.trim(),
        isbn: manualIsbn.trim(),
        format: manualFormat,
        pageCount: pages,
        wordCount: words,
        isConfirmedWordless: manualWordless,
      });
    } catch (err) {
      setManualError(err instanceof Error ? err.message : 'Could not add that book right now.');
    } finally {
      setManualSubmitting(false);
    }
  };

  return (
    <div style={{ maxWidth: '640px', margin: '0 auto', display: 'grid', gap: '16px' }}>
      <ArchFrame>
        <div style={{ display: 'grid', gap: '14px' }}>
          <RibbonBanner title="Find a book" subtitle="Search by title, author or ISBN" />

          <form onSubmit={handleSearchSubmit} style={{ display: 'grid', gap: '10px' }}>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <label htmlFor="oms-book-search" className="sr-only">
                Search by title, author or ISBN
              </label>
              <input
                id="oms-book-search"
                type="search"
                className="oms-input"
                style={{ flex: '1 1 200px' }}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Title, author or ISBN..."
                data-testid="book-search-input"
              />
              <StoryButton
                type="submit"
                variant="primary"
                disabled={searching || !query.trim()}
                testId="book-search-submit"
              >
                {searching ? 'Searching...' : 'Search'}
              </StoryButton>
            </div>

            {barcodeSupported ? (
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                {!scanning ? (
                  <StoryButton variant="secondary" small onClick={startScanner}>
                    Scan barcode
                  </StoryButton>
                ) : (
                  <StoryButton variant="danger" small onClick={stopScanner}>
                    Stop camera
                  </StoryButton>
                )}
                <span className="oms-help">Optional — typing an ISBN always works.</span>
              </div>
            ) : null}
          </form>

          {scanning ? (
            <div className="oms-card" style={{ display: 'grid', gap: '8px', textAlign: 'center' }}>
              <video
                ref={videoRef}
                playsInline
                muted
                style={{ width: '100%', maxHeight: '220px', borderRadius: '12px', background: '#221810' }}
              />
              <span className="oms-help">Hold the book barcode steadily in view.</span>
            </div>
          ) : null}

          {scanMessage ? (
            <div className="oms-alert oms-alert--warn" role="status">
              {scanMessage}
            </div>
          ) : null}

          {searchError ? (
            <div className="oms-alert oms-alert--error" role="alert" data-testid="search-error">
              <p style={{ fontWeight: 700 }}>{searchError}</p>
              <p className="oms-help" style={{ marginTop: '4px', color: 'inherit' }}>
                You can still add any book using &ldquo;Add by hand&rdquo; below.
              </p>
            </div>
          ) : null}

          {providerWarnings.length > 0 ? (
            <div className="oms-alert oms-alert--warn" role="status">
              {providerWarnings.join(' ')}
            </div>
          ) : null}

          {/* Search Results List matching Board 02 screen 2 */}
          {results.length > 0 ? (
            <div
              style={{ display: 'grid', gap: '10px' }}
              aria-label="Book search results"
              data-testid="search-results-list"
            >
              {results.map((item) => (
                <div
                  key={item.id}
                  className="oms-card"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px 12px',
                  }}
                  data-testid={`search-result-${item.id}`}
                >
                  <BookCoverView
                    title={item.title}
                    author={item.author}
                    coverUrl={item.coverUrl}
                    svgAsset={item.coverSvgAsset}
                    size="sm"
                  />
                  <div style={{ minWidth: 0, flex: 1, display: 'grid', gap: '3px' }}>
                    <strong style={{ fontSize: '1.02rem', overflowWrap: 'anywhere' }}>
                      {item.title}
                    </strong>
                    {item.author ? (
                      <span className="oms-help" style={{ overflowWrap: 'anywhere' }}>
                        {item.author}
                      </span>
                    ) : null}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '2px' }}>
                      <span className="oms-badge" style={{ fontSize: '0.75rem' }}>
                        {item.sourceLabel ??
                          (item.provider === 'openlibrary'
                            ? 'Open Library'
                            : item.provider === 'googlebooks'
                              ? 'Google Books'
                              : item.provider === 'family'
                                ? 'Family shelf'
                                : item.provider === 'fixture'
                                  ? 'Test catalogue'
                                  : 'Manual')}
                      </span>
                      {item.pageCount ? (
                        <span className="oms-badge" style={{ fontSize: '0.75rem' }}>
                          {item.pageCount} pages
                        </span>
                      ) : null}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="oms-btn oms-btn--primary"
                    style={{
                      width: '46px',
                      height: '46px',
                      padding: 0,
                      borderRadius: '50%',
                      flexShrink: 0,
                      fontSize: '1.45rem',
                    }}
                    disabled={selectingId !== null}
                    onClick={() => handleSelect(item)}
                    aria-label={`Choose ${item.title}`}
                    data-testid={`select-result-${item.id}`}
                  >
                    {selectingId === item.id ? '…' : '+'}
                  </button>
                </div>
              ))}
            </div>
          ) : hasSearched && !searching && !searchError ? (
            <div className="oms-card" style={{ textAlign: 'center', display: 'grid', gap: '8px' }}>
              <p style={{ fontWeight: 700 }}>No matching books found.</p>
              <p className="oms-help">
                Check the spelling, try an ISBN, or add the book by hand below.
              </p>
            </div>
          ) : null}

          {/* Add by hand toggle & form */}
          <div style={{ display: 'grid', gap: '10px', marginTop: '4px' }}>
            <StoryButton
              variant={showManual ? 'secondary' : 'primary'}
              full
              onClick={() => setShowManual((v) => !v)}
              testId="add-by-hand-toggle"
            >
              {showManual ? 'Hide manual form' : 'Add by hand'}
            </StoryButton>

            {showManual ? (
              <form
                onSubmit={handleManualSubmit}
                className="oms-card"
                style={{ display: 'grid', gap: '12px' }}
                data-testid="manual-book-form"
              >
                <h2 style={{ fontSize: '1.12rem' }}>Add a book by hand</h2>
                <StoryInput
                  label="Book title"
                  value={manualTitle}
                  onChange={setManualTitle}
                  placeholder="e.g. The Secret Pond"
                  required
                />
                <StoryInput
                  label="Author (optional)"
                  value={manualAuthor}
                  onChange={setManualAuthor}
                  placeholder="e.g. Beatrix Potter"
                />
                <StoryInput
                  label="ISBN (optional)"
                  value={manualIsbn}
                  onChange={setManualIsbn}
                  placeholder="10 or 13 digits"
                />
                <div className="oms-field">
                  <label htmlFor="oms-manual-format" className="oms-label">
                    Format
                  </label>
                  <select
                    id="oms-manual-format"
                    className="oms-select"
                    value={manualFormat}
                    onChange={(e) => setManualFormat(e.target.value as 'paper' | 'kindle')}
                  >
                    <option value="paper">Paper book</option>
                    <option value="kindle">Kindle</option>
                  </select>
                </div>
                {manualFormat === 'paper' ? (
                  <StoryInput
                    label="Total pages (optional)"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    value={manualPages}
                    onChange={setManualPages}
                    placeholder="e.g. 40"
                  />
                ) : null}
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', minHeight: '44px' }}>
                  <input
                    type="checkbox"
                    checked={manualWordless}
                    onChange={(e) => setManualWordless(e.target.checked)}
                    style={{ width: '20px', height: '20px' }}
                  />
                  <span>This is a confirmed wordless picture book (0 words)</span>
                </label>
                {!manualWordless ? (
                  <StoryInput
                    label="Exact word count if known (optional)"
                    type="number"
                    inputMode="numeric"
                    min={0}
                    value={manualWords}
                    onChange={setManualWords}
                    placeholder="Leave blank if unsure — a parent can choose a band later"
                    helpText="Never guess from page count; unknown counts finish safely with points pending."
                  />
                ) : null}

                {manualError ? (
                  <div className="oms-alert oms-alert--error" role="alert">
                    {manualError}
                  </div>
                ) : null}

                <StoryButton
                  type="submit"
                  variant="primary"
                  full
                  disabled={manualSubmitting || !manualTitle.trim()}
                  testId="manual-book-submit"
                >
                  {manualSubmitting ? 'Adding book...' : 'Save book'}
                </StoryButton>
              </form>
            ) : null}

            <StoryLinkButton href="/books" variant="secondary" full>
              Back to My bookshelf
            </StoryLinkButton>
          </div>
        </div>
      </ArchFrame>
    </div>
  );
}
