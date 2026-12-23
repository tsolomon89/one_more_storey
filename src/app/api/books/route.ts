import { z } from 'zod';
import { getDb } from '@/db';
import { requireAuth, requireMutationGuards, requireReader } from '@/server/auth';
import type { DiscoveredBook } from '@/server/catalogue/openlibrary';
import {
  createManualBook,
  importDiscoveredBook,
  listReaderBooks,
} from '@/server/services/books';
import { handleApiError, jsonOk, parseJsonBody } from '@/server/services/errors';

export const dynamic = 'force-dynamic';

const discoveredEditionSchema = z.object({
  format: z.enum(['paper', 'kindle']).default('paper'),
  isbn: z.string().nullable().default(null),
  provider: z.enum(['openlibrary', 'googlebooks', 'fixture', 'manual']),
  providerId: z.string().min(1),
  pageCount: z.number().int().positive().nullable().default(null),
  publisher: z.string().nullable().default(null),
  coverUrl: z.string().nullable().default(null),
});

const importBookSchema = z.object({
  mode: z.literal('import'),
  addToShelfStatus: z.enum(['want_to_read']).nullable().optional(),
  book: z.object({
    provider: z.enum(['openlibrary', 'googlebooks', 'fixture', 'manual']),
    providerId: z.string().min(1),
    attribution: z.string().default('Catalogue'),
    title: z.string().min(1).max(300),
    author: z.string().max(200).default('Unknown author'),
    authorKey: z.string().nullable().default(null),
    publishYear: z.number().int().nullable().default(null),
    isbns: z.array(z.string()).default([]),
    pageCount: z.number().int().positive().nullable().default(null),
    publisher: z.string().nullable().default(null),
    coverUrl: z.string().nullable().default(null),
    wordCount: z.number().int().nonnegative().nullable().default(null),
    isConfirmedWordless: z.boolean().default(false),
    wordSource: z.string().nullable().default(null),
    wordVerified: z.boolean().default(false),
    seriesName: z.string().nullable().default(null),
    seriesKey: z.string().nullable().default(null),
    seriesOrder: z.number().int().positive().nullable().default(null),
    seriesTotalVolumes: z.number().int().positive().nullable().default(null),
    editions: z.array(discoveredEditionSchema).default([]),
  }),
});

const manualBookSchema = z.object({
  mode: z.literal('manual').optional(),
  title: z.string().min(1).max(300),
  author: z.string().min(1).max(200),
  format: z.enum(['paper', 'kindle']).optional(),
  isbn: z.string().max(32).nullable().optional(),
  pageCount: z.number().int().positive().nullable().optional(),
  publisher: z.string().max(200).nullable().optional(),
  wordCount: z.number().int().nonnegative().nullable().optional(),
  wordBandIndex: z.number().int().nonnegative().nullable().optional(),
  isConfirmedWordless: z.boolean().optional(),
  wordSource: z.string().max(200).nullable().optional(),
  seriesName: z.string().max(200).nullable().optional(),
  seriesOrder: z.number().int().positive().nullable().optional(),
  seriesTotalVolumes: z.number().int().positive().nullable().optional(),
  coverUrl: z.string().max(2048).nullable().optional(),
});

export async function GET(request: Request) {
  try {
    const db = getDb();
    const reader = await requireReader(request, db);
    const url = new URL(request.url);
    const rawTab = url.searchParams.get('tab') ?? 'all';
    const allowedTabs = ['all', 'reading', 'finished', 'want_to_read', 'favourites'] as const;
    const tab = (allowedTabs as readonly string[]).includes(rawTab)
      ? (rawTab as (typeof allowedTabs)[number])
      : 'all';
    const q = url.searchParams.get('q') ?? undefined;

    const books = await listReaderBooks(db, reader.id, { tab, q });
    return jsonOk({ books });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(request: Request) {
  try {
    requireMutationGuards(request);
    const db = getDb();
    const actor = await requireAuth(request, db);
    const raw = await parseJsonBody(request);

    if (
      raw &&
      typeof raw === 'object' &&
      !Array.isArray(raw) &&
      (raw as Record<string, unknown>).mode === 'import'
    ) {
      const parsed = importBookSchema.parse(raw);
      const result = await importDiscoveredBook(
        db,
        actor,
        parsed.book as DiscoveredBook,
        { addToShelfStatus: parsed.addToShelfStatus ?? 'want_to_read' },
      );
      return jsonOk(result, 201);
    }

    const parsed = manualBookSchema.parse(raw);
    const result = await createManualBook(db, actor, parsed);
    return jsonOk(result, 201);
  } catch (err) {
    return handleApiError(err);
  }
}
