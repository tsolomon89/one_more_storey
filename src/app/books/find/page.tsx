'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AppShell, type ShellSummary } from '@/components/AppShell';
import {
  BookFindView,
  type BookSearchResultItem,
  type ManualBookInput,
} from '@/components/BookFindView';
import { LoadingParchment } from '@/components/StorybookChrome';
import { apiFetch, ClientApiError } from '@/components/client-api';
import { resolveBookCoverSvg } from '@/rendering/artwork-client';

interface DiscoveredBookApi {
  provider: 'openlibrary' | 'googlebooks' | 'fixture' | 'manual';
  providerId: string;
  attribution: string;
  title: string;
  author: string;
  authorKey: string | null;
  publishYear: number | null;
  isbns: string[];
  pageCount: number | null;
  publisher: string | null;
  coverUrl: string | null;
  wordCount: number | null;
  isConfirmedWordless: boolean;
  wordSource: string | null;
  wordVerified: boolean;
  seriesName: string | null;
  seriesKey: string | null;
  seriesOrder: number | null;
  seriesTotalVolumes: number | null;
  editions: Array<{
    format: 'paper' | 'kindle';
    isbn: string | null;
    provider: 'openlibrary' | 'googlebooks' | 'fixture' | 'manual';
    providerId: string;
    pageCount: number | null;
    publisher: string | null;
    coverUrl: string | null;
  }>;
}

interface SearchApiResponse {
  query: string;
  results: DiscoveredBookApi[];
  warnings?: string[];
  offline?: boolean;
}

interface HouseMini {
  reader: { displayName: string };
  wallet: { lifetimePoints: number; availablePoints: number };
  milestones: { unclaimedKeysCount: number; nextThresholdPoints: number | null };
}

function BookFindPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams?.get('q') ?? '';

  const [summary, setSummary] = useState<ShellSummary | null>(null);
  const [rawById, setRawById] = useState<Record<string, DiscoveredBookApi>>({});
  const [results, setResults] = useState<BookSearchResultItem[]>([]);
  const [warnings, setWarnings] = useState<string[]>([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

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

  const handleSearch = useCallback(
    async (query: string) => {
      setSearching(true);
      setSearchError(null);
      setWarnings([]);
      try {
        const res = await apiFetch<SearchApiResponse>(
          `/api/books/search?q=${encodeURIComponent(query)}`,
        );
        const map: Record<string, DiscoveredBookApi> = {};
        const mapped: BookSearchResultItem[] = res.results.map((b, idx) => {
          const id = `${b.provider}:${b.providerId}:${idx}`;
          map[id] = b;
          return {
            id,
            title: b.title,
            author: b.author,
            isbn: b.isbns[0] ?? null,
            pageCount: b.pageCount,
            wordCount: b.wordCount,
            isConfirmedWordless: b.isConfirmedWordless,
            coverUrl: b.coverUrl,
            coverSvgAsset: resolveBookCoverSvg(b.coverUrl),
            provider: b.provider,
            providerId: b.providerId,
            sourceLabel: b.attribution,
          };
        });
        setRawById(map);
        setResults(mapped);
        setWarnings(res.warnings ?? []);
      } catch (err) {
        if (err instanceof ClientApiError) {
          if (err.kind === 'unauthorized') {
            router.replace('/login');
            return;
          }
          setSearchError(err.message);
        } else {
          setSearchError('Book search is unavailable right now.');
        }
      } finally {
        setSearching(false);
      }
    },
    [router],
  );

  useEffect(() => {
    if (initialQuery.trim()) {
      void handleSearch(initialQuery.trim());
    }
  }, [handleSearch, initialQuery]);

  const handleSelectResult = useCallback(
    async (item: BookSearchResultItem) => {
      const raw = rawById[item.id];
      if (!raw) return;
      const saved = await apiFetch<{ work: { id: string } }>('/api/books', {
        method: 'POST',
        body: {
          mode: 'import',
          addToShelfStatus: 'want_to_read',
          book: raw,
        },
      });
      router.push(`/books/${encodeURIComponent(saved.work.id)}`);
    },
    [rawById, router],
  );

  const handleAddManual = useCallback(
    async (input: ManualBookInput) => {
      const saved = await apiFetch<{ work: { id: string } }>('/api/books', {
        method: 'POST',
        body: {
          mode: 'manual',
          title: input.title,
          author: input.author || 'Unknown author',
          format: input.format,
          isbn: input.isbn || null,
          pageCount: input.pageCount,
          wordCount: input.wordCount,
          isConfirmedWordless: input.isConfirmedWordless,
        },
      });
      router.push(`/books/${encodeURIComponent(saved.work.id)}`);
    },
    [router],
  );

  return (
    <AppShell summary={summary}>
      <BookFindView
        initialQuery={initialQuery}
        results={results}
        searching={searching}
        searchError={searchError}
        providerWarnings={warnings}
        onSearch={handleSearch}
        onSelectResult={handleSelectResult}
        onAddManual={handleAddManual}
      />
    </AppShell>
  );
}

export default function BookFindPage() {
  return (
    <Suspense fallback={<LoadingParchment label="Opening book search..." />}>
      <BookFindPageInner />
    </Suspense>
  );
}
