import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { sql } from "drizzle-orm";
import {
  drizzle as drizzleNodePg,
  type NodePgDatabase,
} from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { schema } from "./schema";

export type AppDatabase = NodePgDatabase<typeof schema>;
export type AppTransaction = Parameters<Parameters<AppDatabase["transaction"]>[0]>[0];
export type DbOrTx = AppDatabase | AppTransaction;

export type DbDriverKind = "postgres" | "pglite";

export interface DbConnectionHandle {
  db: AppDatabase;
  driver: DbDriverKind;
  url: string;
  close: () => Promise<void>;
  /** Execute raw multi-statement SQL (used for migrations). */
  execRaw: (sqlText: string) => Promise<void>;
}

const DEFAULT_DEV_PGLITE_URL = "pglite://.data/oms-pglite";

export function resolveDatabaseUrl(explicitUrl?: string): {
  url: string;
  driver: DbDriverKind;
  pgliteDir?: string;
} {
  const raw = (
    explicitUrl ??
    process.env.DATABASE_URL ??
    process.env.POSTGRES_URL ??
    ""
  ).trim();
  const isProd = process.env.NODE_ENV === "production";
  const allowPgliteInProd = process.env.OMS_ALLOW_PGLITE_IN_PROD === "1";

  if (!raw) {
    if (isProd) {
      throw new Error(
        "DATABASE_URL must be configured as a PostgreSQL URL in production (NODE_ENV=production)."
      );
    }
    const resolvedDir = path.resolve(process.cwd(), ".data", "oms-pglite");
    return {
      url: DEFAULT_DEV_PGLITE_URL,
      driver: "pglite",
      pgliteDir: resolvedDir,
    };
  }

  if (raw.startsWith("postgres://") || raw.startsWith("postgresql://")) {
    return { url: raw, driver: "postgres" };
  }

  if (raw.startsWith("pglite://")) {
    if (isProd && !allowPgliteInProd) {
      throw new Error(
        "PGlite is disabled when NODE_ENV=production unless OMS_ALLOW_PGLITE_IN_PROD=1 is explicitly set for local verification."
      );
    }
    const target = raw.slice("pglite://".length);
    if (target === ":memory:" || target === "memory" || target === "") {
      return { url: "pglite://:memory:", driver: "pglite", pgliteDir: undefined };
    }
    const resolvedDir = path.isAbsolute(target)
      ? target
      : path.resolve(process.cwd(), target);
    return { url: raw, driver: "pglite", pgliteDir: resolvedDir };
  }

  throw new Error(
    `Unsupported DATABASE_URL scheme. Expected postgresql://, postgres://, or pglite:// (got "${raw.slice(0, 20)}...").`
  );
}

function normalizePostgresSslMode(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    const mode = parsed.searchParams.get("sslmode")?.toLowerCase();
    if (mode === "require" || mode === "prefer" || mode === "verify-ca") {
      parsed.searchParams.set("sslmode", "verify-full");
      return parsed.toString();
    }
    return rawUrl;
  } catch {
    return rawUrl;
  }
}

export function createDbConnection(explicitUrl?: string): DbConnectionHandle {
  const resolved = resolveDatabaseUrl(explicitUrl);

  if (resolved.driver === "postgres") {
    const connectionString = normalizePostgresSslMode(resolved.url);
    const useSsl =
      connectionString.includes("sslmode=verify-full") ||
      connectionString.includes("sslmode=require") ||
      connectionString.includes("neon.tech") ||
      connectionString.includes("vercel-storage");
    const pool = new Pool({
      connectionString,
      max: Number(process.env.PG_POOL_MAX ?? 10),
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 10_000,
      ...(useSsl ? { ssl: { rejectUnauthorized: true } } : {}),
    });
    const db = drizzleNodePg(pool, { schema });
    return {
      db,
      driver: "postgres",
      url: resolved.url,
      close: async () => {
        await pool.end();
      },
      execRaw: async (sqlText: string) => {
        const client = await pool.connect();
        try {
          await client.query(sqlText);
        } finally {
          client.release();
        }
      },
    };
  }

  if (resolved.pgliteDir) {
    fs.mkdirSync(path.dirname(resolved.pgliteDir), { recursive: true });
  }
  const lazyRequire = createRequire(import.meta.url);
  const { PGlite } = lazyRequire("@electric-sql/pglite") as {
    PGlite: new (dataDir?: string) => {
      waitReady: Promise<void>;
      exec: (sqlText: string) => Promise<unknown>;
      close: () => Promise<void>;
    };
  };
  const { drizzle: drizzlePglite } = lazyRequire("drizzle-orm/pglite") as {
    drizzle: (client: unknown, opts: { schema: typeof schema }) => unknown;
  };
  const client = resolved.pgliteDir ? new PGlite(resolved.pgliteDir) : new PGlite();
  const db = drizzlePglite(client, { schema }) as AppDatabase;
  return {
    db,
    driver: "pglite",
    url: resolved.url,
    close: async () => {
      await client.close();
    },
    execRaw: async (sqlText: string) => {
      await client.waitReady;
      await client.exec(sqlText);
    },
  };
}

interface GlobalDbRegistry {
  __omsDbHandle?: DbConnectionHandle;
  __omsLockQueues?: Map<string, Promise<void>>;
}

const globalRegistry = globalThis as unknown as GlobalDbRegistry;

export function getDbHandle(): DbConnectionHandle {
  const currentUrl = resolveDatabaseUrl().url;
  if (
    globalRegistry.__omsDbHandle &&
    globalRegistry.__omsDbHandle.url === currentUrl
  ) {
    return globalRegistry.__omsDbHandle;
  }
  const handle = createDbConnection(currentUrl);
  globalRegistry.__omsDbHandle = handle;
  return handle;
}

export function getDb(): AppDatabase {
  return getDbHandle().db;
}

export async function closeDefaultDb(): Promise<void> {
  if (globalRegistry.__omsDbHandle) {
    const h = globalRegistry.__omsDbHandle;
    globalRegistry.__omsDbHandle = undefined;
    await h.close();
  }
}

function getLockQueues(): Map<string, Promise<void>> {
  if (!globalRegistry.__omsLockQueues) {
    globalRegistry.__omsLockQueues = new Map();
  }
  return globalRegistry.__omsLockQueues;
}

/**
 * Serialises transactions on a logical key (e.g. `reader:<readerId>` or `family:<familyId>`)
 * both in-process (required for single-connection PGlite and fast local contention) and
 * via PostgreSQL `pg_advisory_xact_lock(hashtext(key))` for multi-connection PostgreSQL/Neon.
 */
export async function withSerializedTransaction<T>(
  db: AppDatabase,
  lockKey: string,
  fn: (tx: AppTransaction) => Promise<T>
): Promise<T> {
  const queues = getLockQueues();
  const prev = queues.get(lockKey) ?? Promise.resolve();

  let releaseCurrent!: () => void;
  const current = new Promise<void>((resolve) => {
    releaseCurrent = resolve;
  });
  const chained = prev.then(() => current);
  queues.set(lockKey, chained);

  await prev;
  try {
    return await db.transaction(async (tx) => {
      await tx.execute(sql`SELECT pg_advisory_xact_lock(hashtext(${lockKey}))`);
      return await fn(tx);
    });
  } finally {
    releaseCurrent();
    if (queues.get(lockKey) === chained) {
      queues.delete(lockKey);
    }
  }
}

export function getMigrationsDir(): string {
  return path.resolve(process.cwd(), "src", "db", "migrations");
}

export async function applyMigrations(handle: DbConnectionHandle): Promise<string[]> {
  const migrationsDir = getMigrationsDir();
  if (!fs.existsSync(migrationsDir)) {
    throw new Error(`Migrations directory not found at ${migrationsDir}`);
  }

  await handle.execRaw(`
    CREATE TABLE IF NOT EXISTS _oms_migrations (
      name TEXT PRIMARY KEY,
      applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  const files = fs
    .readdirSync(migrationsDir)
    .filter((f) => f.endsWith(".sql"))
    .sort();

  const appliedRes = await handle.db.execute(
    sql`SELECT name FROM _oms_migrations ORDER BY name ASC`
  );
  const alreadyApplied = new Set(
    (appliedRes.rows as Array<{ name: string }>).map((r) => r.name)
  );

  const newlyApplied: string[] = [];
  for (const file of files) {
    if (alreadyApplied.has(file)) continue;
    const fullSql = fs.readFileSync(path.join(migrationsDir, file), "utf8");
    await handle.execRaw(fullSql);
    await handle.db.execute(
      sql`INSERT INTO _oms_migrations (name) VALUES (${file}) ON CONFLICT (name) DO NOTHING`
    );
    newlyApplied.push(file);
  }
  return newlyApplied;
}

/**
 * Create an isolated migrated database for tests (in-memory PGlite by default,
 * or a dedicated URL/temp directory when supplied). Strictly blocked in production.
 */
export async function createIsolatedTestDb(
  url = "pglite://:memory:"
): Promise<DbConnectionHandle> {
  if (process.env.NODE_ENV === "production") {
    throw new Error("createIsolatedTestDb cannot be called in production");
  }
  const handle = createDbConnection(url);
  await applyMigrations(handle);
  return handle;
}

export { schema };
