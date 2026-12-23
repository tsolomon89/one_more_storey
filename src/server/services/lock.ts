import { and, eq } from 'drizzle-orm';
import {
  withSerializedTransaction,
  type AppDatabase,
  type AppTransaction,
} from '@/db';
import { idempotencyRecords } from '@/db/schema';
import { stablePayloadHash } from '@/server/auth';
import { ServiceError } from './errors';

/**
 * Serialises all state mutations for a single reader inside an atomic DB transaction
 * (in-process queue for PGlite + PostgreSQL pg_advisory_xact_lock for Postgres/Neon).
 */
export function withReaderLock<T>(
  db: AppDatabase,
  readerId: string,
  fn: (tx: AppTransaction) => Promise<T>,
): Promise<T> {
  return withSerializedTransaction(db, `reader:${readerId}`, fn);
}

/**
 * Serialises family-wide mutations (parent settings, work metadata/merges, pending settlements).
 */
export function withFamilyLock<T>(
  db: AppDatabase,
  familyId: string,
  fn: (tx: AppTransaction) => Promise<T>,
): Promise<T> {
  return withSerializedTransaction(db, `family:${familyId}`, fn);
}

export interface IdempotentResult<T> {
  replayed: boolean;
  data: T;
}

/**
 * Enforces operation idempotency inside an already-serialised transaction:
 * - Same (actorId, operationId) + same action & payloadHash -> replays stored response without re-running.
 * - Same (actorId, operationId) + different action or payloadHash -> 409 IDEMPOTENCY_CONFLICT.
 * - New operationId -> runs execute(), persists response atomically in the same transaction.
 */
export async function executeIdempotent<T>(
  tx: AppTransaction,
  params: {
    actorId: string;
    operationId?: string | null;
    action: string;
    payload: unknown;
    execute: () => Promise<T>;
  },
): Promise<IdempotentResult<T>> {
  const opId = params.operationId?.trim();
  if (!opId) {
    const data = await params.execute();
    return { replayed: false, data };
  }

  if (opId.length > 128) {
    throw new ServiceError(400, 'INVALID_OPERATION_ID', 'Operation ID is too long.');
  }

  const payloadHash = stablePayloadHash({ action: params.action, payload: params.payload });

  const existingRows = await tx
    .select()
    .from(idempotencyRecords)
    .where(
      and(
        eq(idempotencyRecords.readerOrActorId, params.actorId),
        eq(idempotencyRecords.operationId, opId),
      ),
    )
    .limit(1);

  const existing = existingRows[0];
  if (existing) {
    if (existing.action !== params.action || existing.payloadHash !== payloadHash) {
      throw new ServiceError(
        409,
        'IDEMPOTENCY_CONFLICT',
        'This operation ID was already used with a different request payload.',
      );
    }
    return {
      replayed: true,
      data: existing.responseJson as T,
    };
  }

  const data = await params.execute();

  await tx.insert(idempotencyRecords).values({
    readerOrActorId: params.actorId,
    operationId: opId,
    action: params.action,
    payloadHash,
    responseJson: data as unknown,
  });

  return { replayed: false, data };
}
