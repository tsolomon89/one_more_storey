import { normalizeIsbn } from '@/domain';
import type { DiscoveredBook } from './openlibrary';

/**
 * Explicitly guarded test-only fixture catalogue.
 * NEVER active in production (`NODE_ENV === 'production'`).
 */
export function isTestCatalogueEnabled(): boolean {
  if (process.env.NODE_ENV === 'production') {
    return false;
  }
  const flagA = (process.env.OMS_TEST_CATALOGUE ?? '').trim().toLowerCase();
  const flagB = (process.env.OMS_ALLOW_TEST_FIXTURES ?? '').trim().toLowerCase();
  return flagA === '1' || flagA === 'true' || flagB === '1' || flagB === 'true';
}

export const TEST_FIXTURE_BOOKS: readonly DiscoveredBook[] = [
  {
    provider: 'fixture',
    providerId: 'fixture-willow-wood-paper',
    attribution: 'Test Fixture Catalogue',
    title: 'Willow Wood',
    author: 'Clara Meadow',
    authorKey: 'clara-meadow',
    publishYear: 2024,
    isbns: ['9780000000687', '9780000000688'],
    pageCount: 40,
    publisher: 'Meadow Press',
    coverUrl: '/api/assets/library-book-willow-wood',
    wordCount: 687,
    isConfirmedWordless: false,
    wordSource: 'Verified fixture count',
    wordVerified: true,
    seriesName: 'Willow Tales',
    seriesKey: 'willow-tales',
    seriesOrder: 1,
    seriesTotalVolumes: 3,
    editions: [
      {
        format: 'paper',
        isbn: '9780000000687',
        provider: 'fixture',
        providerId: 'fixture-willow-wood-paper',
        pageCount: 40,
        publisher: 'Meadow Press',
        coverUrl: '/api/assets/library-book-willow-wood',
      },
      {
        format: 'kindle',
        isbn: '9780000000688',
        provider: 'fixture',
        providerId: 'fixture-willow-wood-kindle',
        pageCount: null,
        publisher: 'Meadow Press Digital',
        coverUrl: '/api/assets/library-book-willow-wood',
      },
    ],
  },
  {
    provider: 'fixture',
    providerId: 'fixture-willow-lake-paper',
    attribution: 'Test Fixture Catalogue',
    title: 'Willow Lake',
    author: 'Clara Meadow',
    authorKey: 'clara-meadow',
    publishYear: 2025,
    isbns: ['9780000000310'],
    pageCount: 32,
    publisher: 'Meadow Press',
    coverUrl: '/api/assets/library-book-willow-lake',
    wordCount: 310,
    isConfirmedWordless: false,
    wordSource: 'Verified fixture count',
    wordVerified: true,
    seriesName: 'Willow Tales',
    seriesKey: 'willow-tales',
    seriesOrder: 2,
    seriesTotalVolumes: 3,
    editions: [
      {
        format: 'paper',
        isbn: '9780000000310',
        provider: 'fixture',
        providerId: 'fixture-willow-lake-paper',
        pageCount: 32,
        publisher: 'Meadow Press',
        coverUrl: '/api/assets/library-book-willow-lake',
      },
    ],
  },
  {
    provider: 'fixture',
    providerId: 'fixture-little-willow-paper',
    attribution: 'Test Fixture Catalogue',
    title: 'Little Willow',
    author: 'Clara Meadow',
    authorKey: 'clara-meadow',
    publishYear: 2023,
    isbns: ['9780000000075'],
    pageCount: 24,
    publisher: 'Meadow Press',
    coverUrl: '/api/assets/library-book-little-willow',
    wordCount: 75,
    isConfirmedWordless: false,
    wordSource: 'Verified fixture count',
    wordVerified: true,
    seriesName: 'Willow Tales',
    seriesKey: 'willow-tales',
    seriesOrder: 3,
    seriesTotalVolumes: 3,
    editions: [
      {
        format: 'paper',
        isbn: '9780000000075',
        provider: 'fixture',
        providerId: 'fixture-little-willow-paper',
        pageCount: 24,
        publisher: 'Meadow Press',
        coverUrl: '/api/assets/library-book-little-willow',
      },
    ],
  },
  {
    provider: 'fixture',
    providerId: 'fixture-lantern-mystery-paper',
    attribution: 'Test Fixture Catalogue',
    title: 'The Lantern Mystery',
    author: 'Rowan Finch',
    authorKey: 'rowan-finch',
    publishYear: 2024,
    isbns: ['9780000000999'],
    pageCount: 64,
    publisher: 'Lantern Books',
    coverUrl: null,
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
        isbn: '9780000000999',
        provider: 'fixture',
        providerId: 'fixture-lantern-mystery-paper',
        pageCount: 64,
        publisher: 'Lantern Books',
        coverUrl: null,
      },
    ],
  },
  {
    provider: 'fixture',
    providerId: 'fixture-quiet-snowfall-paper',
    attribution: 'Test Fixture Catalogue',
    title: 'Quiet Snowfall',
    author: 'Mina Frost',
    authorKey: 'mina-frost',
    publishYear: 2024,
    isbns: ['9780000000001'],
    pageCount: 24,
    publisher: 'Picture Lane',
    coverUrl: null,
    wordCount: 0,
    isConfirmedWordless: true,
    wordSource: 'Confirmed wordless picture book',
    wordVerified: true,
    seriesName: null,
    seriesKey: null,
    seriesOrder: null,
    seriesTotalVolumes: null,
    editions: [
      {
        format: 'paper',
        isbn: '9780000000001',
        provider: 'fixture',
        providerId: 'fixture-quiet-snowfall-paper',
        pageCount: 24,
        publisher: 'Picture Lane',
        coverUrl: null,
      },
    ],
  },
  {
    provider: 'fixture',
    providerId: 'fixture-starbound-atlas-paper',
    attribution: 'Test Fixture Catalogue',
    title: 'The Starbound Atlas',
    author: 'Eleanor Vale',
    authorKey: 'eleanor-vale',
    publishYear: 2025,
    isbns: ['9780000040009'],
    pageCount: 220,
    publisher: 'Observatory Books',
    coverUrl: null,
    wordCount: 40009,
    isConfirmedWordless: false,
    wordSource: 'Verified fixture count',
    wordVerified: true,
    seriesName: null,
    seriesKey: null,
    seriesOrder: null,
    seriesTotalVolumes: null,
    editions: [
      {
        format: 'paper',
        isbn: '9780000040009',
        provider: 'fixture',
        providerId: 'fixture-starbound-atlas-paper',
        pageCount: 220,
        publisher: 'Observatory Books',
        coverUrl: null,
      },
      {
        format: 'kindle',
        isbn: null,
        provider: 'fixture',
        providerId: 'fixture-starbound-atlas-kindle',
        pageCount: null,
        publisher: 'Observatory Digital',
        coverUrl: null,
      },
    ],
  },
];

export function searchTestFixtures(query: string): DiscoveredBook[] {
  if (!isTestCatalogueEnabled()) {
    return [];
  }
  const q = query.trim().toLowerCase();
  const isbnQuery = normalizeIsbn(query);
  if (!q) return [...TEST_FIXTURE_BOOKS];

  return TEST_FIXTURE_BOOKS.filter((book) => {
    if (book.title.toLowerCase().includes(q)) return true;
    if (book.author.toLowerCase().includes(q)) return true;
    if (book.seriesName && book.seriesName.toLowerCase().includes(q)) return true;
    if (isbnQuery.length >= 10 && book.isbns.some((isbn) => isbn === isbnQuery)) return true;
    return false;
  });
}
