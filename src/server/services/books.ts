import crypto from 'node:crypto';
import { and, asc, eq, inArray } from 'drizzle-orm';
import type { AppDatabase, DbOrTx } from '@/db';
import {
  accounts,
  editions,
  readerWorks,
  readingAttempts,
  works,
} from '@/db/schema';
import {
  calculateReadingProgressPercent,
  findWordBandIndex,
  isValidIsbn,
  normalizeAuthorKey,
  normalizeIsbn,
  normalizeSeriesKey,
  quoteCompletionAward,
  resolveWorkBandIndex,
  type AwardQuote,
  type Difficulty,
  type ReadingFormat,
} from '@/domain';
import { deriveBookColourSeed, sanitizeCoverUrl } from '@/server/catalogue/covers';
import type { DiscoveredBook } from '@/server/catalogue/openlibrary';
import type { AuthenticatedAccount } from '@/server/auth';
import { ServiceError } from './errors';
import { withFamilyLock, withReaderLock } from './lock';
import { getFamilySettings } from './settings';

export interface ManualBookInput {
  title: string;
  author: string;
  format?: ReadingFormat;
  isbn?: string | null;
  pageCount?: number | null;
  publisher?: string | null;
  wordCount?: number | null;
  wordBandIndex?: number | null;
  isConfirmedWordless?: boolean;
  wordSource?: string | null;
  seriesName?: string | null;
  seriesOrder?: number | null;
  seriesTotalVolumes?: number | null;
  coverUrl?: string | null;
  addToShelfStatus?: 'want_to_read' | 'reading' | null;
}

/**
 * Imports a discovered book into the family's catalogue.
 * Matches an existing family work ONLY by exact ISBN or exact (provider, providerId) —
 * NEVER auto-merges two books based only on title.
 */
export async function importDiscoveredBook(
  db: AppDatabase,
  actor: AuthenticatedAccount,
  book: DiscoveredBook,
  options?: { addToShelfStatus?: 'want_to_read' | null },
) {
  const title = book.title.trim();
  const author = book.author.trim() || 'Unknown author';
  if (!title) {
    throw new ServiceError(400, 'INVALID_TITLE', 'Book title is required.');
  }

  return withFamilyLock(db, actor.familyId, async (tx) => {
    const familyCfg = await getFamilySettings(tx, actor.familyId);
    const normalizedIsbns = Array.from(
      new Set((book.isbns ?? []).map((i) => normalizeIsbn(i)).filter((i) => i.length >= 10)),
    );

    // 1. Check exact match within this family by (provider, providerId) or ISBN
    const familyWorks = await tx
      .select({ id: works.id })
      .from(works)
      .where(eq(works.familyId, actor.familyId));
    const familyWorkIds = familyWorks.map((w) => w.id);

    let matchedWorkId: string | null = null;
    if (familyWorkIds.length > 0) {
      const existingEditions = await tx
        .select()
        .from(editions)
        .where(inArray(editions.workId, familyWorkIds));

      for (const ed of existingEditions) {
        if (ed.provider === book.provider && ed.providerId === book.providerId) {
          matchedWorkId = ed.workId;
          break;
        }
        if (ed.isbn && normalizedIsbns.includes(normalizeIsbn(ed.isbn))) {
          matchedWorkId = ed.workId;
          break;
        }
        for (const incomingEd of book.editions ?? []) {
          if (ed.provider === incomingEd.provider && ed.providerId === incomingEd.providerId) {
            matchedWorkId = ed.workId;
            break;
          }
          if (ed.isbn && incomingEd.isbn && normalizeIsbn(ed.isbn) === normalizeIsbn(incomingEd.isbn)) {
            matchedWorkId = ed.workId;
            break;
          }
        }
        if (matchedWorkId) break;
      }
    }

    const now = new Date();
    const safeCoverUrl = sanitizeCoverUrl(book.coverUrl);

    if (!matchedWorkId) {
      matchedWorkId = crypto.randomUUID();
      const computedBand =
        book.wordCount !== null && book.wordCount !== undefined
          ? findWordBandIndex(book.wordCount, familyCfg.settings.wordBands)
          : book.isConfirmedWordless
            ? 0
            : null;

      await tx.insert(works).values({
        id: matchedWorkId,
        familyId: actor.familyId,
        canonicalTitle: title,
        author,
        authorKey: book.authorKey ?? normalizeAuthorKey(author),
        seriesName: book.seriesName ?? null,
        seriesKey: book.seriesKey ?? normalizeSeriesKey(book.seriesName),
        seriesOrder: book.seriesOrder ?? null,
        seriesTotalVolumes: book.seriesTotalVolumes ?? null,
        coverUrl: safeCoverUrl,
        coverSource: safeCoverUrl ? book.provider : 'fallback',
        wordCount: book.wordCount ?? (book.isConfirmedWordless ? 0 : null),
        wordBandIndex: computedBand,
        isConfirmedWordless: Boolean(book.isConfirmedWordless),
        wordSource: book.wordSource ?? null,
        wordVerified: Boolean(book.wordVerified),
        createdAt: now,
        updatedAt: now,
      });
    }

    const editionsToInsert =
      book.editions && book.editions.length > 0
        ? book.editions
        : [
            {
              format: 'paper' as const,
              isbn: normalizedIsbns[0] ?? null,
              provider: book.provider,
              providerId: book.providerId,
              pageCount: book.pageCount ?? null,
              publisher: book.publisher ?? null,
              coverUrl: safeCoverUrl,
            },
          ];

    for (const ed of editionsToInsert) {
      await tx
        .insert(editions)
        .values({
          id: crypto.randomUUID(),
          workId: matchedWorkId,
          format: ed.format === 'kindle' ? 'kindle' : 'paper',
          isbn: ed.isbn ? normalizeIsbn(ed.isbn) : null,
          provider: ed.provider,
          providerId: ed.providerId,
          pageCount: ed.pageCount ?? null,
          publisher: ed.publisher ?? null,
          coverUrl: sanitizeCoverUrl(ed.coverUrl),
          createdAt: now,
        })
        .onConflictDoNothing();
    }

    if (actor.role === 'reader' && options?.addToShelfStatus === 'want_to_read') {
      await tx
        .insert(readerWorks)
        .values({
          id: crypto.randomUUID(),
          readerId: actor.id,
          workId: matchedWorkId,
          status: 'want_to_read',
          difficulty: actor.defaultDifficulty,
          isFavourite: false,
          activeAttemptId: null,
          updatedAt: now,
        })
        .onConflictDoNothing();
    }

    const [savedWork] = await tx
      .select()
      .from(works)
      .where(eq(works.id, matchedWorkId))
      .limit(1);

    const savedEditions = await tx
      .select()
      .from(editions)
      .where(eq(editions.workId, matchedWorkId));

    return { work: savedWork!, editions: savedEditions };
  });
}

/**
 * Adds a book manually without requiring an ISBN or external catalogue access.
 */
export async function createManualBook(
  db: AppDatabase,
  actor: AuthenticatedAccount,
  input: ManualBookInput,
) {
  const title = input.title.trim();
  const author = input.author.trim();
  if (!title) {
    throw new ServiceError(400, 'INVALID_TITLE', 'Please enter the book title.');
  }
  if (!author) {
    throw new ServiceError(400, 'INVALID_AUTHOR', 'Please enter the author name.');
  }

  let cleanedIsbn: string | null = null;
  if (input.isbn && input.isbn.trim()) {
    cleanedIsbn = normalizeIsbn(input.isbn);
    if (!isValidIsbn(cleanedIsbn)) {
      throw new ServiceError(400, 'INVALID_ISBN', 'Please enter a valid 10- or 13-digit ISBN, or leave it blank.');
    }
  }

  if (input.pageCount !== undefined && input.pageCount !== null) {
    if (!Number.isInteger(input.pageCount) || input.pageCount <= 0) {
      throw new ServiceError(400, 'INVALID_PAGE_COUNT', 'Page count must be a positive whole number.');
    }
  }

  if (input.wordCount !== undefined && input.wordCount !== null) {
    if (!Number.isInteger(input.wordCount) || input.wordCount < 0) {
      throw new ServiceError(400, 'INVALID_WORD_COUNT', 'Word count must be zero or a positive whole number.');
    }
  }

  return withFamilyLock(db, actor.familyId, async (tx) => {
    const familyCfg = await getFamilySettings(tx, actor.familyId);
    const workId = crypto.randomUUID();
    const now = new Date();

    const isConfirmedWordless = Boolean(input.isConfirmedWordless) || input.wordCount === 0;
    const wordCount =
      input.wordCount !== undefined && input.wordCount !== null
        ? input.wordCount
        : isConfirmedWordless
          ? 0
          : null;

    let wordBandIndex: number | null = null;
    if (wordCount !== null) {
      wordBandIndex = findWordBandIndex(wordCount, familyCfg.settings.wordBands);
    } else if (input.wordBandIndex !== undefined && input.wordBandIndex !== null) {
      if (
        !Number.isInteger(input.wordBandIndex) ||
        input.wordBandIndex < 0 ||
        input.wordBandIndex >= familyCfg.settings.wordBands.length
      ) {
        throw new ServiceError(400, 'INVALID_WORD_BAND', 'Selected word band is out of range.');
      }
      wordBandIndex = input.wordBandIndex;
    }

    const safeCover = sanitizeCoverUrl(input.coverUrl);

    await tx.insert(works).values({
      id: workId,
      familyId: actor.familyId,
      canonicalTitle: title,
      author,
      authorKey: normalizeAuthorKey(author),
      seriesName: input.seriesName?.trim() || null,
      seriesKey: normalizeSeriesKey(input.seriesName),
      seriesOrder: input.seriesOrder ?? null,
      seriesTotalVolumes: input.seriesTotalVolumes ?? null,
      coverUrl: safeCover,
      coverSource: safeCover ? 'manual' : 'fallback',
      wordCount,
      wordBandIndex,
      isConfirmedWordless,
      wordSource:
        input.wordSource?.trim() ||
        (wordCount !== null ? 'Manual entry' : wordBandIndex !== null ? 'Band selected' : null),
      wordVerified: wordCount !== null && actor.role === 'parent',
      createdAt: now,
      updatedAt: now,
    });

    const editionId = crypto.randomUUID();
    await tx.insert(editions).values({
      id: editionId,
      workId,
      format: input.format === 'kindle' ? 'kindle' : 'paper',
      isbn: cleanedIsbn,
      provider: 'manual',
      providerId: `manual:${workId}`,
      pageCount: input.pageCount ?? null,
      publisher: input.publisher?.trim() || null,
      coverUrl: safeCover,
      createdAt: now,
    });

    if (actor.role === 'reader') {
      await tx.insert(readerWorks).values({
        id: crypto.randomUUID(),
        readerId: actor.id,
        workId,
        status: 'want_to_read',
        difficulty: actor.defaultDifficulty,
        isFavourite: false,
        activeAttemptId: null,
        updatedAt: now,
      });
    }

    const [createdWork] = await tx.select().from(works).where(eq(works.id, workId)).limit(1);
    const createdEditions = await tx.select().from(editions).where(eq(editions.workId, workId));

    return { work: createdWork!, editions: createdEditions };
  });
}

export interface ReaderShelfBookSummary {
  workId: string;
  title: string;
  author: string;
  authorKey: string | null;
  seriesName: string | null;
  seriesKey: string | null;
  seriesOrder: number | null;
  seriesTotalVolumes: number | null;
  coverUrl: string | null;
  colourSeed: string;
  wordCount: number | null;
  wordBandIndex: number | null;
  isConfirmedWordless: boolean;
  wordSource: string | null;
  status: 'want_to_read' | 'reading' | 'finished';
  difficulty: Difficulty;
  isFavourite: boolean;
  activeAttempt: {
    id: string;
    format: ReadingFormat;
    currentPage: number | null;
    totalPages: number | null;
    percentRead: number | null;
    startedAt: string;
  } | null;
  completedCount: number;
  lastCompletedAt: string | null;
  hasPending: boolean;
  nextQuote: AwardQuote;
  inTabs: {
    reading: boolean;
    finished: boolean;
    wantToRead: boolean;
    favourites: boolean;
  };
}

/**
 * Lists all books on a reader's bookshelf with tab classification, progress, completion counts,
 * pending badges, and exact live award quotes.
 */
export async function listReaderBooks(
  db: DbOrTx,
  readerId: string,
  filters?: { tab?: 'all' | 'reading' | 'finished' | 'want_to_read' | 'favourites'; q?: string },
): Promise<ReaderShelfBookSummary[]> {
  const [readerRow] = await db
    .select({ id: accounts.id, familyId: accounts.familyId, defaultDifficulty: accounts.defaultDifficulty })
    .from(accounts)
    .where(eq(accounts.id, readerId))
    .limit(1);

  if (!readerRow) {
    throw new ServiceError(404, 'READER_NOT_FOUND', 'Reader not found.');
  }

  const [familyCfg, rwRows, attemptRows] = await Promise.all([
    getFamilySettings(db, readerRow.familyId),
    db
      .select({
        rw: readerWorks,
        work: works,
      })
      .from(readerWorks)
      .innerJoin(works, eq(readerWorks.workId, works.id))
      .where(eq(readerWorks.readerId, readerId)),
    db
      .select()
      .from(readingAttempts)
      .where(eq(readingAttempts.readerId, readerId))
      .orderBy(asc(readingAttempts.ordinalForWork), asc(readingAttempts.createdAt)),
  ]);

  const attemptsByWork = new Map<string, (typeof attemptRows)[number][]>();
  for (const att of attemptRows) {
    const arr = attemptsByWork.get(att.workId) ?? [];
    arr.push(att);
    attemptsByWork.set(att.workId, arr);
  }

  const query = filters?.q?.trim().toLowerCase() ?? '';
  const items: ReaderShelfBookSummary[] = [];

  for (const { rw, work } of rwRows) {
    if (query) {
      const hay = `${work.canonicalTitle} ${work.author} ${work.seriesName ?? ''}`.toLowerCase();
      if (!hay.includes(query)) continue;
    }

    const workAttempts = attemptsByWork.get(work.id) ?? [];
    const active = workAttempts.find((a) => a.status === 'active') ?? null;
    const completed = workAttempts.filter((a) => a.status === 'completed');

    const priorSettledAwards = completed
      .filter((a) => a.pricingStatus === 'settled' && a.pointsAwarded !== null)
      .map((a) => a.pointsAwarded!);
    const priorPendingCount = completed.filter((a) => a.pricingStatus === 'pending').length;

    const bandIndex = resolveWorkBandIndex(
      {
        wordCount: work.wordCount,
        wordBandIndex: work.wordBandIndex,
        isConfirmedWordless: work.isConfirmedWordless,
      },
      familyCfg.settings.wordBands,
    );

    const nextQuote = quoteCompletionAward({
      bandIndex,
      difficulty: rw.difficulty as Difficulty,
      priorSettledAwards,
      priorPendingCount,
      settings: familyCfg.settings,
    });

    const lastCompleted =
      completed.length > 0
        ? completed[completed.length - 1]!.completedAt?.toISOString() ?? null
        : null;

    const inTabs = {
      reading: active !== null,
      finished: completed.length > 0,
      wantToRead: rw.status === 'want_to_read' && active === null && completed.length === 0,
      favourites: rw.isFavourite,
    };

    if (filters?.tab && filters.tab !== 'all') {
      if (filters.tab === 'reading' && !inTabs.reading) continue;
      if (filters.tab === 'finished' && !inTabs.finished) continue;
      if (filters.tab === 'want_to_read' && !inTabs.wantToRead) continue;
      if (filters.tab === 'favourites' && !inTabs.favourites) continue;
    }

    let computedPercent: number | null = null;
    if (active) {
      try {
        computedPercent = calculateReadingProgressPercent(active.format, {
          currentPage: active.currentPage,
          totalPages: active.totalPages,
          percentRead: active.percentRead,
        });
      } catch {
        computedPercent = active.percentRead;
      }
    }

    items.push({
      workId: work.id,
      title: work.canonicalTitle,
      author: work.author,
      authorKey: work.authorKey,
      seriesName: work.seriesName,
      seriesKey: work.seriesKey,
      seriesOrder: work.seriesOrder,
      seriesTotalVolumes: work.seriesTotalVolumes,
      coverUrl: work.coverUrl,
      colourSeed: deriveBookColourSeed(work.canonicalTitle, work.author),
      wordCount: work.wordCount,
      wordBandIndex: bandIndex,
      isConfirmedWordless: work.isConfirmedWordless,
      wordSource: work.wordSource,
      status: active ? 'reading' : completed.length > 0 ? 'finished' : 'want_to_read',
      difficulty: rw.difficulty as Difficulty,
      isFavourite: rw.isFavourite,
      activeAttempt: active
        ? {
            id: active.id,
            format: active.format,
            currentPage: active.currentPage,
            totalPages: active.totalPages,
            percentRead: computedPercent,
            startedAt: active.createdAt.toISOString(),
          }
        : null,
      completedCount: completed.length,
      lastCompletedAt: lastCompleted,
      hasPending: priorPendingCount > 0,
      nextQuote,
      inTabs,
    });
  }

  items.sort((a, b) => {
    const tA = a.lastCompletedAt ?? a.activeAttempt?.startedAt ?? '';
    const tB = b.lastCompletedAt ?? b.activeAttempt?.startedAt ?? '';
    return tB.localeCompare(tA);
  });

  return items;
}

/**
 * Full book detail view for a reader: work metadata, linked editions, active reading attempt,
 * dated completion history (with points & pending badges), and exact next award quote.
 */
export async function getReaderBookDetail(
  db: DbOrTx,
  readerId: string,
  workId: string,
) {
  const [readerRow] = await db
    .select({
      id: accounts.id,
      familyId: accounts.familyId,
      defaultDifficulty: accounts.defaultDifficulty,
    })
    .from(accounts)
    .where(eq(accounts.id, readerId))
    .limit(1);

  if (!readerRow) {
    throw new ServiceError(404, 'READER_NOT_FOUND', 'Reader not found.');
  }

  const [workRow] = await db
    .select()
    .from(works)
    .where(and(eq(works.id, workId), eq(works.familyId, readerRow.familyId)))
    .limit(1);

  if (!workRow) {
    throw new ServiceError(404, 'BOOK_NOT_FOUND', 'Book not found in your family library.');
  }

  const [familyCfg, editionRows, rwRows, attemptRows] = await Promise.all([
    getFamilySettings(db, readerRow.familyId),
    db.select().from(editions).where(eq(editions.workId, workId)),
    db
      .select()
      .from(readerWorks)
      .where(and(eq(readerWorks.readerId, readerId), eq(readerWorks.workId, workId)))
      .limit(1),
    db
      .select()
      .from(readingAttempts)
      .where(and(eq(readingAttempts.readerId, readerId), eq(readingAttempts.workId, workId)))
      .orderBy(asc(readingAttempts.ordinalForWork), asc(readingAttempts.createdAt)),
  ]);

  const rw = rwRows[0] ?? null;
  const difficulty = (rw?.difficulty ?? readerRow.defaultDifficulty) as Difficulty;
  const active = attemptRows.find((a) => a.status === 'active') ?? null;
  const completed = attemptRows.filter((a) => a.status === 'completed');

  const priorSettledAwards = completed
    .filter((a) => a.pricingStatus === 'settled' && a.pointsAwarded !== null)
    .map((a) => a.pointsAwarded!);
  const priorPendingCount = completed.filter((a) => a.pricingStatus === 'pending').length;

  const bandIndex = resolveWorkBandIndex(
    {
      wordCount: workRow.wordCount,
      wordBandIndex: workRow.wordBandIndex,
      isConfirmedWordless: workRow.isConfirmedWordless,
    },
    familyCfg.settings.wordBands,
  );

  const nextQuote = quoteCompletionAward({
    bandIndex,
    difficulty,
    priorSettledAwards,
    priorPendingCount,
    settings: familyCfg.settings,
  });

  return {
    work: {
      id: workRow.id,
      title: workRow.canonicalTitle,
      author: workRow.author,
      authorKey: workRow.authorKey,
      seriesName: workRow.seriesName,
      seriesKey: workRow.seriesKey,
      seriesOrder: workRow.seriesOrder,
      seriesTotalVolumes: workRow.seriesTotalVolumes,
      coverUrl: workRow.coverUrl,
      coverSource: workRow.coverSource,
      colourSeed: deriveBookColourSeed(workRow.canonicalTitle, workRow.author),
      wordCount: workRow.wordCount,
      wordBandIndex: bandIndex,
      wordBand: bandIndex !== null ? familyCfg.settings.wordBands[bandIndex] : null,
      isConfirmedWordless: workRow.isConfirmedWordless,
      wordSource: workRow.wordSource,
      wordVerified: workRow.wordVerified,
    },
    editions: editionRows.map((e) => ({
      id: e.id,
      format: e.format,
      isbn: e.isbn,
      provider: e.provider,
      pageCount: e.pageCount,
      publisher: e.publisher,
      coverUrl: e.coverUrl,
    })),
    readerBook: {
      onShelf: rw !== null,
      status: active
        ? 'reading'
        : completed.length > 0
          ? 'finished'
          : rw?.status ?? 'want_to_read',
      difficulty,
      isFavourite: rw?.isFavourite ?? false,
    },
    activeAttempt: active
      ? {
          id: active.id,
          editionId: active.editionId,
          format: active.format,
          currentPage: active.currentPage,
          totalPages: active.totalPages,
          percentRead: active.percentRead,
          startedAt: active.createdAt.toISOString(),
          updatedAt: active.updatedAt.toISOString(),
        }
      : null,
    history: completed.map((c) => ({
      attemptId: c.id,
      ordinal: c.ordinalForWork ?? 1,
      format: c.format,
      completedAt: (c.completedAt ?? c.updatedAt).toISOString(),
      pricingStatus: c.pricingStatus,
      pointsAwarded: c.pointsAwarded,
      difficulty: c.difficultySnapshot,
      wordBandIndex: c.wordBandSnapshot,
      exactWordCount: c.exactWordCountSnapshot,
    })),
    nextQuote,
    settingsRevision: familyCfg.revision,
  };
}

export async function saveBookToWantToRead(
  db: AppDatabase,
  readerId: string,
  workId: string,
) {
  return withReaderLock(db, readerId, async (tx) => {
    const [readerRow] = await tx
      .select({ id: accounts.id, familyId: accounts.familyId, defaultDifficulty: accounts.defaultDifficulty })
      .from(accounts)
      .where(eq(accounts.id, readerId))
      .limit(1);
    if (!readerRow) throw new ServiceError(404, 'READER_NOT_FOUND', 'Reader not found.');

    const [workRow] = await tx
      .select({ id: works.id })
      .from(works)
      .where(and(eq(works.id, workId), eq(works.familyId, readerRow.familyId)))
      .limit(1);
    if (!workRow) throw new ServiceError(404, 'BOOK_NOT_FOUND', 'Book not found.');

    const now = new Date();
    const [existing] = await tx
      .select()
      .from(readerWorks)
      .where(and(eq(readerWorks.readerId, readerId), eq(readerWorks.workId, workId)))
      .limit(1);

    if (!existing) {
      await tx.insert(readerWorks).values({
        id: crypto.randomUUID(),
        readerId,
        workId,
        status: 'want_to_read',
        difficulty: readerRow.defaultDifficulty,
        isFavourite: false,
        activeAttemptId: null,
        updatedAt: now,
      });
    }

    return getReaderBookDetail(tx, readerId, workId);
  });
}

export async function toggleBookFavourite(
  db: AppDatabase,
  readerId: string,
  workId: string,
  isFavourite: boolean,
) {
  return withReaderLock(db, readerId, async (tx) => {
    const [readerRow] = await tx
      .select({ id: accounts.id, familyId: accounts.familyId, defaultDifficulty: accounts.defaultDifficulty })
      .from(accounts)
      .where(eq(accounts.id, readerId))
      .limit(1);
    if (!readerRow) throw new ServiceError(404, 'READER_NOT_FOUND', 'Reader not found.');

    const [workRow] = await tx
      .select({ id: works.id })
      .from(works)
      .where(and(eq(works.id, workId), eq(works.familyId, readerRow.familyId)))
      .limit(1);
    if (!workRow) throw new ServiceError(404, 'BOOK_NOT_FOUND', 'Book not found.');

    const now = new Date();
    const [existing] = await tx
      .select()
      .from(readerWorks)
      .where(and(eq(readerWorks.readerId, readerId), eq(readerWorks.workId, workId)))
      .limit(1);

    if (!existing) {
      await tx.insert(readerWorks).values({
        id: crypto.randomUUID(),
        readerId,
        workId,
        status: 'want_to_read',
        difficulty: readerRow.defaultDifficulty,
        isFavourite,
        activeAttemptId: null,
        updatedAt: now,
      });
    } else {
      await tx
        .update(readerWorks)
        .set({ isFavourite, updatedAt: now })
        .where(eq(readerWorks.id, existing.id));
    }

    return { workId, isFavourite };
  });
}
