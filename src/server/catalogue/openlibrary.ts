import { isValidIsbn, normalizeAuthorKey, normalizeIsbn } from '@/domain';
import { sanitizeCoverUrl } from './covers';

export type CatalogueProviderName = 'openlibrary' | 'googlebooks' | 'fixture' | 'manual';

export interface DiscoveredEdition {
  format: 'paper' | 'kindle';
  isbn: string | null;
  provider: CatalogueProviderName;
  providerId: string;
  pageCount: number | null;
  publisher: string | null;
  coverUrl: string | null;
}

export interface DiscoveredBook {
  provider: CatalogueProviderName;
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
  editions: DiscoveredEdition[];
}

export interface ProviderSearchOutcome {
  provider: CatalogueProviderName;
  results: DiscoveredBook[];
  degraded: boolean;
  error: string | null;
}

const OPEN_LIBRARY_USER_AGENT = 'OneMoreStorey/1.0 (private family reading tracker)';
const DEFAULT_TIMEOUT_MS = 6000;
const MAX_RETRIES = 2;

async function fetchJsonWithRetry(
  url: string,
  options?: { timeoutMs?: number; maxRetries?: number; fetchImpl?: typeof fetch },
): Promise<{ ok: true; data: unknown } | { ok: false; status?: number; error: string }> {
  const timeoutMs = options?.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const maxRetries = options?.maxRetries ?? MAX_RETRIES;
  const fetchFn = options?.fetchImpl ?? fetch;

  let lastError = 'Catalogue request failed.';

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetchFn(url, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'User-Agent': OPEN_LIBRARY_USER_AGENT,
        },
        signal: controller.signal,
        cache: 'no-store',
      });
      clearTimeout(timer);

      if (response.status === 404) {
        return { ok: true, data: null };
      }

      if (response.status === 429 || response.status >= 500) {
        lastError = `Open Library temporarily unavailable (HTTP ${response.status}).`;
        if (attempt < maxRetries) {
          await new Promise((r) => setTimeout(r, 250 * 2 ** attempt));
          continue;
        }
        return { ok: false, status: response.status, error: lastError };
      }

      if (!response.ok) {
        return {
          ok: false,
          status: response.status,
          error: `Open Library returned HTTP ${response.status}.`,
        };
      }

      const data = await response.json();
      return { ok: true, data };
    } catch (err) {
      clearTimeout(timer);
      lastError =
        err instanceof Error && err.name === 'AbortError'
          ? 'Open Library search timed out.'
          : 'Could not reach Open Library.';
      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 250 * 2 ** attempt));
        continue;
      }
      return { ok: false, error: lastError };
    }
  }

  return { ok: false, error: lastError };
}

interface OpenLibraryDoc {
  key?: string;
  title?: string;
  author_name?: string[];
  author_key?: string[];
  first_publish_year?: number;
  isbn?: string[];
  number_of_pages_median?: number;
  publisher?: string[];
  cover_i?: number;
}

function mapOpenLibraryDoc(doc: OpenLibraryDoc): DiscoveredBook | null {
  const title = typeof doc.title === 'string' ? doc.title.trim() : '';
  const workKey = typeof doc.key === 'string' ? doc.key.trim() : '';
  if (!title || !workKey) return null;

  const author =
    Array.isArray(doc.author_name) && doc.author_name.length > 0 && typeof doc.author_name[0] === 'string'
      ? doc.author_name[0].trim()
      : 'Unknown author';

  const olAuthorKey =
    Array.isArray(doc.author_key) && doc.author_key.length > 0 && typeof doc.author_key[0] === 'string'
      ? `openlibrary:${doc.author_key[0].trim()}`
      : normalizeAuthorKey(author);

  const rawIsbns = Array.isArray(doc.isbn) ? doc.isbn : [];
  const isbns = Array.from(
    new Set(
      rawIsbns
        .filter((s): s is string => typeof s === 'string')
        .map((s) => normalizeIsbn(s))
        .filter((s) => s.length === 10 || s.length === 13),
    ),
  ).slice(0, 6);

  const coverUrl =
    typeof doc.cover_i === 'number' && Number.isInteger(doc.cover_i) && doc.cover_i > 0
      ? sanitizeCoverUrl(`https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`)
      : isbns.length > 0
        ? sanitizeCoverUrl(`https://covers.openlibrary.org/b/isbn/${isbns[0]}-M.jpg`)
        : null;

  const pageCount =
    typeof doc.number_of_pages_median === 'number' &&
    Number.isInteger(doc.number_of_pages_median) &&
    doc.number_of_pages_median > 0
      ? doc.number_of_pages_median
      : null;

  const publisher =
    Array.isArray(doc.publisher) && typeof doc.publisher[0] === 'string'
      ? doc.publisher[0].trim()
      : null;

  const publishYear =
    typeof doc.first_publish_year === 'number' && Number.isInteger(doc.first_publish_year)
      ? doc.first_publish_year
      : null;

  return {
    provider: 'openlibrary',
    providerId: workKey,
    attribution: 'Open Library',
    title,
    author,
    authorKey: olAuthorKey,
    publishYear,
    isbns,
    pageCount,
    publisher,
    coverUrl,
    wordCount: null,
    isConfirmedWordless: false,
    wordSource: null,
    wordVerified: false,
    seriesName: null,
    seriesKey: null,
    seriesOrder: null,
    seriesTotalVolumes: null,
    editions: [
      {
        format: 'paper',
        isbn: isbns[0] ?? null,
        provider: 'openlibrary',
        providerId: workKey,
        pageCount,
        publisher,
        coverUrl,
      },
    ],
  };
}

/**
 * Searches Open Library by title/author query or ISBN.
 * Sends only the search query or ISBN — never user accounts or reading history.
 */
export async function searchOpenLibrary(
  query: string,
  options?: { limit?: number; timeoutMs?: number; fetchImpl?: typeof fetch },
): Promise<ProviderSearchOutcome> {
  const trimmed = query.trim();
  if (!trimmed) {
    return { provider: 'openlibrary', results: [], degraded: false, error: null };
  }

  const limit = Math.min(Math.max(options?.limit ?? 10, 1), 20);
  const cleanedIsbn = normalizeIsbn(trimmed);
  const looksLikeIsbn = isValidIsbn(cleanedIsbn);

  if (looksLikeIsbn) {
    const isbnLookup = await lookupOpenLibraryByIsbn(cleanedIsbn, options);
    if (isbnLookup.results.length > 0 || isbnLookup.degraded) {
      return isbnLookup;
    }
  }

  const params = new URLSearchParams({
    q: trimmed,
    limit: String(limit),
    fields: 'key,title,author_name,author_key,first_publish_year,isbn,number_of_pages_median,publisher,cover_i',
  });
  const url = `https://openlibrary.org/search.json?${params.toString()}`;
  const res = await fetchJsonWithRetry(url, options);

  if (!res.ok) {
    return {
      provider: 'openlibrary',
      results: [],
      degraded: true,
      error: res.error,
    };
  }

  const docs =
    res.data && typeof res.data === 'object' && Array.isArray((res.data as { docs?: unknown[] }).docs)
      ? ((res.data as { docs: OpenLibraryDoc[] }).docs)
      : [];

  const results: DiscoveredBook[] = [];
  for (const doc of docs) {
    const mapped = mapOpenLibraryDoc(doc);
    if (mapped) {
      results.push(mapped);
    }
  }

  return {
    provider: 'openlibrary',
    results,
    degraded: false,
    error: null,
  };
}

/**
 * Looks up a specific ISBN edition on Open Library.
 */
export async function lookupOpenLibraryByIsbn(
  rawIsbn: string,
  options?: { timeoutMs?: number; fetchImpl?: typeof fetch },
): Promise<ProviderSearchOutcome> {
  const isbn = normalizeIsbn(rawIsbn);
  if (!isValidIsbn(isbn)) {
    return {
      provider: 'openlibrary',
      results: [],
      degraded: false,
      error: null,
    };
  }

  const editionRes = await fetchJsonWithRetry(
    `https://openlibrary.org/isbn/${encodeURIComponent(isbn)}.json`,
    options,
  );
  if (!editionRes.ok) {
    return {
      provider: 'openlibrary',
      results: [],
      degraded: true,
      error: editionRes.error,
    };
  }

  if (!editionRes.data || typeof editionRes.data !== 'object') {
    return { provider: 'openlibrary', results: [], degraded: false, error: null };
  }

  const ed = editionRes.data as {
    key?: string;
    title?: string;
    number_of_pages?: number;
    publishers?: string[];
    covers?: number[];
    authors?: Array<{ key?: string }>;
    works?: Array<{ key?: string }>;
  };

  const title = typeof ed.title === 'string' ? ed.title.trim() : '';
  if (!title) {
    return { provider: 'openlibrary', results: [], degraded: false, error: null };
  }

  let author = 'Unknown author';
  let authorKey: string | null = null;
  const firstAuthorRef = Array.isArray(ed.authors) ? ed.authors[0]?.key : undefined;
  if (typeof firstAuthorRef === 'string' && /^\/authors\/OL[0-9A-Z]+$/.test(firstAuthorRef)) {
    authorKey = `openlibrary:${firstAuthorRef.replace('/authors/', '')}`;
    const authorRes = await fetchJsonWithRetry(
      `https://openlibrary.org${firstAuthorRef}.json`,
      options,
    );
    if (
      authorRes.ok &&
      authorRes.data &&
      typeof authorRes.data === 'object' &&
      typeof (authorRes.data as { name?: unknown }).name === 'string'
    ) {
      author = ((authorRes.data as { name: string }).name).trim();
    }
  }

  const coverId = Array.isArray(ed.covers) ? ed.covers.find((c) => typeof c === 'number' && c > 0) : undefined;
  const coverUrl = coverId
    ? sanitizeCoverUrl(`https://covers.openlibrary.org/b/id/${coverId}-M.jpg`)
    : sanitizeCoverUrl(`https://covers.openlibrary.org/b/isbn/${isbn}-M.jpg`);

  const workKey =
    Array.isArray(ed.works) && typeof ed.works[0]?.key === 'string'
      ? ed.works[0].key
      : typeof ed.key === 'string'
        ? ed.key
        : `/isbn/${isbn}`;

  const pageCount =
    typeof ed.number_of_pages === 'number' && Number.isInteger(ed.number_of_pages) && ed.number_of_pages > 0
      ? ed.number_of_pages
      : null;

  const publisher =
    Array.isArray(ed.publishers) && typeof ed.publishers[0] === 'string'
      ? ed.publishers[0].trim()
      : null;

  return {
    provider: 'openlibrary',
    results: [
      {
        provider: 'openlibrary',
        providerId: workKey,
        attribution: 'Open Library',
        title,
        author,
        authorKey: authorKey ?? normalizeAuthorKey(author),
        publishYear: null,
        isbns: [isbn],
        pageCount,
        publisher,
        coverUrl,
        wordCount: null,
        isConfirmedWordless: false,
        wordSource: null,
        wordVerified: false,
        seriesName: null,
        seriesKey: null,
        seriesOrder: null,
        seriesTotalVolumes: null,
        editions: [
          {
            format: 'paper',
            isbn,
            provider: 'openlibrary',
            providerId: typeof ed.key === 'string' ? ed.key : workKey,
            pageCount,
            publisher,
            coverUrl,
          },
        ],
      },
    ],
    degraded: false,
    error: null,
  };
}
