import { isValidIsbn, normalizeAuthorKey, normalizeIsbn } from '@/domain';
import { sanitizeCoverUrl } from './covers';
import type { DiscoveredBook, ProviderSearchOutcome } from './openlibrary';

const DEFAULT_TIMEOUT_MS = 6000;
const MAX_RETRIES = 1;

interface GoogleBooksVolume {
  id?: string;
  volumeInfo?: {
    title?: string;
    subtitle?: string;
    authors?: string[];
    publisher?: string;
    publishedDate?: string;
    pageCount?: number;
    industryIdentifiers?: Array<{ type?: string; identifier?: string }>;
    imageLinks?: {
      thumbnail?: string;
      smallThumbnail?: string;
    };
  };
  saleInfo?: {
    isEbook?: boolean;
  };
}

function mapGoogleVolume(vol: GoogleBooksVolume): DiscoveredBook | null {
  const info = vol.volumeInfo;
  if (!vol.id || !info || typeof info.title !== 'string' || !info.title.trim()) {
    return null;
  }

  const title = info.title.trim();
  const author =
    Array.isArray(info.authors) && info.authors.length > 0 && typeof info.authors[0] === 'string'
      ? info.authors[0].trim()
      : 'Unknown author';

  const isbns = Array.from(
    new Set(
      (info.industryIdentifiers ?? [])
        .map((id) => (typeof id.identifier === 'string' ? normalizeIsbn(id.identifier) : ''))
        .filter((s) => s.length === 10 || s.length === 13),
    ),
  );

  const rawThumb = info.imageLinks?.thumbnail ?? info.imageLinks?.smallThumbnail ?? null;
  const coverUrl = sanitizeCoverUrl(rawThumb);

  const pageCount =
    typeof info.pageCount === 'number' && Number.isInteger(info.pageCount) && info.pageCount > 0
      ? info.pageCount
      : null;

  const publisher = typeof info.publisher === 'string' ? info.publisher.trim() : null;

  let publishYear: number | null = null;
  if (typeof info.publishedDate === 'string') {
    const match = info.publishedDate.match(/^(\d{4})/);
    if (match) publishYear = Number(match[1]);
  }

  const format: 'paper' | 'kindle' = vol.saleInfo?.isEbook ? 'kindle' : 'paper';

  return {
    provider: 'googlebooks',
    providerId: vol.id,
    attribution: 'Google Books',
    title,
    author,
    authorKey: normalizeAuthorKey(author),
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
        format,
        isbn: isbns[0] ?? null,
        provider: 'googlebooks',
        providerId: vol.id,
        pageCount,
        publisher,
        coverUrl,
      },
    ],
  };
}

/**
 * Searches Google Books Volumes API when server-side GOOGLE_BOOKS_API_KEY is configured.
 * Silently returns empty/non-degraded if no API key is configured.
 */
export async function searchGoogleBooks(
  query: string,
  options?: { limit?: number; timeoutMs?: number; apiKey?: string; fetchImpl?: typeof fetch },
): Promise<ProviderSearchOutcome> {
  const apiKey = (options?.apiKey ?? process.env.GOOGLE_BOOKS_API_KEY ?? '').trim();
  if (!apiKey) {
    return { provider: 'googlebooks', results: [], degraded: false, error: null };
  }

  const trimmed = query.trim();
  if (!trimmed) {
    return { provider: 'googlebooks', results: [], degraded: false, error: null };
  }

  const limit = Math.min(Math.max(options?.limit ?? 8, 1), 20);
  const cleanedIsbn = normalizeIsbn(trimmed);
  const q = isValidIsbn(cleanedIsbn) ? `isbn:${cleanedIsbn}` : trimmed;

  const params = new URLSearchParams({
    q,
    maxResults: String(limit),
    printType: 'books',
    key: apiKey,
  });
  const url = `https://www.googleapis.com/books/v1/volumes?${params.toString()}`;
  const fetchFn = options?.fetchImpl ?? fetch;
  const timeoutMs = options?.timeoutMs ?? DEFAULT_TIMEOUT_MS;

  let lastError = 'Could not reach Google Books.';
  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetchFn(url, {
        method: 'GET',
        headers: { Accept: 'application/json' },
        signal: controller.signal,
        cache: 'no-store',
      });
      clearTimeout(timer);

      if (response.status === 429 || response.status >= 500) {
        lastError = `Google Books temporarily unavailable (HTTP ${response.status}).`;
        if (attempt < MAX_RETRIES) {
          await new Promise((r) => setTimeout(r, 300 * 2 ** attempt));
          continue;
        }
        return { provider: 'googlebooks', results: [], degraded: true, error: lastError };
      }

      if (!response.ok) {
        return {
          provider: 'googlebooks',
          results: [],
          degraded: true,
          error: `Google Books returned HTTP ${response.status}.`,
        };
      }

      const data = (await response.json()) as { items?: GoogleBooksVolume[] };
      const items = Array.isArray(data.items) ? data.items : [];
      const results: DiscoveredBook[] = [];
      for (const vol of items) {
        const mapped = mapGoogleVolume(vol);
        if (mapped) results.push(mapped);
      }

      return { provider: 'googlebooks', results, degraded: false, error: null };
    } catch (err) {
      clearTimeout(timer);
      lastError =
        err instanceof Error && err.name === 'AbortError'
          ? 'Google Books search timed out.'
          : 'Could not reach Google Books.';
      if (attempt < MAX_RETRIES) {
        await new Promise((r) => setTimeout(r, 300 * 2 ** attempt));
        continue;
      }
      return { provider: 'googlebooks', results: [], degraded: true, error: lastError };
    }
  }

  return { provider: 'googlebooks', results: [], degraded: true, error: lastError };
}
