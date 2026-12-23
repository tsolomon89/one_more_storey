import { isTestCatalogueEnabled, searchTestFixtures } from './fixtures';
import { searchGoogleBooks } from './googlebooks';
import {
  type DiscoveredBook,
  type ProviderSearchOutcome,
  searchOpenLibrary,
} from './openlibrary';

export interface BookDiscoveryResponse {
  query: string;
  results: DiscoveredBook[];
  providersUsed: string[];
  degraded: boolean;
  warnings: string[];
}

interface CacheEntry {
  expiresAt: number;
  value: BookDiscoveryResponse;
}

const CACHE_TTL_MS = 5 * 60 * 1000;
const MAX_CACHE_ENTRIES = 200;

const responseCache = new Map<string, CacheEntry>();
const inFlightRequests = new Map<string, Promise<BookDiscoveryResponse>>();

export function clearDiscoveryCache(): void {
  responseCache.clear();
  inFlightRequests.clear();
}

/**
 * Deduplicates results strictly by shared ISBN or exact provider+providerId.
 * NEVER auto-merges two books based only on title (preserves distinct retellings/adaptations).
 */
export function deduplicateDiscoveredBooks(books: readonly DiscoveredBook[]): DiscoveredBook[] {
  const result: DiscoveredBook[] = [];
  const byProviderKey = new Map<string, number>();
  const byIsbn = new Map<string, number>();

  for (const book of books) {
    const providerKey = `${book.provider}:${book.providerId}`;
    if (byProviderKey.has(providerKey)) {
      continue;
    }

    let matchedIdx: number | undefined;
    for (const isbn of book.isbns) {
      const idx = byIsbn.get(isbn);
      if (idx !== undefined) {
        matchedIdx = idx;
        break;
      }
    }

    if (matchedIdx !== undefined) {
      const existing = result[matchedIdx];
      const existingIsbnSet = new Set(existing.isbns);
      for (const isbn of book.isbns) existingIsbnSet.add(isbn);

      const mergedEditions = [...existing.editions];
      const edKeys = new Set(mergedEditions.map((e) => `${e.provider}:${e.providerId}`));
      for (const ed of book.editions) {
        const k = `${ed.provider}:${ed.providerId}`;
        if (!edKeys.has(k)) {
          mergedEditions.push(ed);
          edKeys.add(k);
        }
      }

      result[matchedIdx] = {
        ...existing,
        isbns: Array.from(existingIsbnSet),
        coverUrl: existing.coverUrl ?? book.coverUrl,
        pageCount: existing.pageCount ?? book.pageCount,
        publisher: existing.publisher ?? book.publisher,
        attribution: existing.attribution.includes(book.attribution)
          ? existing.attribution
          : `${existing.attribution} · ${book.attribution}`,
        editions: mergedEditions,
      };
      byProviderKey.set(providerKey, matchedIdx);
      for (const isbn of book.isbns) byIsbn.set(isbn, matchedIdx);
      continue;
    }

    const nextIdx = result.length;
    result.push(book);
    byProviderKey.set(providerKey, nextIdx);
    for (const isbn of book.isbns) {
      byIsbn.set(isbn, nextIdx);
    }
  }

  return result;
}

/**
 * Discovers books across configured providers with TTL caching, in-flight deduplication,
 * strict host-allowlisted covers, attribution, and graceful offline handling.
 */
export async function discoverBooks(
  rawQuery: string,
  options?: {
    limit?: number;
    fetchImpl?: typeof fetch;
    disableExternalInTests?: boolean;
  },
): Promise<BookDiscoveryResponse> {
  const query = rawQuery.trim();
  if (!query) {
    return {
      query: '',
      results: [],
      providersUsed: [],
      degraded: false,
      warnings: [],
    };
  }

  const limit = Math.min(Math.max(options?.limit ?? 12, 1), 25);
  const testFixtureActive = isTestCatalogueEnabled();
  const skipExternal =
    options?.disableExternalInTests ??
    (testFixtureActive && process.env.OMS_TEST_CATALOGUE_ONLY === '1');

  const cacheKey = `${query.toLowerCase()}|${limit}|${testFixtureActive ? 'f' : 'l'}|${skipExternal ? 'x' : 'e'}`;
  const now = Date.now();
  const cached = responseCache.get(cacheKey);
  if (cached && cached.expiresAt > now) {
    return cached.value;
  }

  const existingFlight = inFlightRequests.get(cacheKey);
  if (existingFlight) {
    return existingFlight;
  }

  const work = (async (): Promise<BookDiscoveryResponse> => {
    const providersUsed: string[] = [];
    const warnings: string[] = [];
    let degraded = false;
    const rawBooks: DiscoveredBook[] = [];

    if (testFixtureActive) {
      providersUsed.push('Test Fixture Catalogue');
      rawBooks.push(...searchTestFixtures(query));
    }

    if (!skipExternal) {
      const tasks: Promise<ProviderSearchOutcome>[] = [
        searchOpenLibrary(query, { limit, fetchImpl: options?.fetchImpl }),
      ];
      const hasGoogleKey = Boolean((process.env.GOOGLE_BOOKS_API_KEY ?? '').trim());
      if (hasGoogleKey) {
        tasks.push(searchGoogleBooks(query, { limit, fetchImpl: options?.fetchImpl }));
      }

      const outcomes = await Promise.all(tasks);
      for (const outcome of outcomes) {
        if (outcome.provider === 'openlibrary') providersUsed.push('Open Library');
        if (outcome.provider === 'googlebooks') providersUsed.push('Google Books');

        if (outcome.degraded) {
          degraded = true;
          if (outcome.error) warnings.push(outcome.error);
        }
        rawBooks.push(...outcome.results);
      }
    }

    const deduped = deduplicateDiscoveredBooks(rawBooks).slice(0, limit);
    if (degraded && deduped.length === 0) {
      warnings.push(
        'Book search could not reach the catalogue right now. You can try again or add the book by hand.',
      );
    }

    const response: BookDiscoveryResponse = {
      query,
      results: deduped,
      providersUsed,
      degraded,
      warnings,
    };

    if (!degraded) {
      if (responseCache.size >= MAX_CACHE_ENTRIES) {
        const oldestKey = responseCache.keys().next().value;
        if (oldestKey !== undefined) responseCache.delete(oldestKey);
      }
      responseCache.set(cacheKey, { expiresAt: Date.now() + CACHE_TTL_MS, value: response });
    }

    return response;
  })();

  inFlightRequests.set(cacheKey, work);
  try {
    return await work;
  } finally {
    inFlightRequests.delete(cacheKey);
  }
}
