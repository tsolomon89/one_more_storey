#!/usr/bin/env node
/**
 * Idempotent database migration runner for One More Storey.
 * Supports PostgreSQL (Neon, Docker, local PG via DIRECT_DATABASE_URL / DATABASE_URL)
 * and file-backed PGlite (pglite://... or local dev default .data/oms-pglite).
 */
import fs from "node:fs";
import path from "node:path";
import process from "node:process";

function loadDotEnvIfPresent() {
  for (const filename of [".env.local", ".env"]) {
    const filePath = path.resolve(process.cwd(), filename);
    if (!fs.existsSync(filePath)) continue;
    const raw = fs.readFileSync(filePath, "utf8");
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq <= 0) continue;
      const key = trimmed.slice(0, eq).trim();
      let val = trimmed.slice(eq + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (process.env[key] === undefined) {
        process.env[key] = val;
      }
    }
  }
}

loadDotEnvIfPresent();

async function main() {
  const isProd = process.env.NODE_ENV === "production";
  const allowPgliteInProd = process.env.OMS_ALLOW_PGLITE_IN_PROD === "1";
  const rawUrl = (
    process.env.DIRECT_DATABASE_URL ||
    process.env.DATABASE_URL_UNPOOLED ||
    process.env.POSTGRES_URL_NON_POOLING ||
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    ""
  ).trim();

  let mode = "pglite";
  let targetUrl = rawUrl;

  if (!rawUrl) {
    if (isProd) {
      throw new Error(
        "DIRECT_DATABASE_URL or DATABASE_URL is required in production."
      );
    }
    targetUrl = "pglite://.data/oms-pglite";
    mode = "pglite";
  } else if (
    rawUrl.startsWith("postgres://") ||
    rawUrl.startsWith("postgresql://")
  ) {
    mode = "postgres";
  } else if (rawUrl.startsWith("pglite://")) {
    if (isProd && !allowPgliteInProd) {
      throw new Error(
        "Refusing PGlite migration in production without OMS_ALLOW_PGLITE_IN_PROD=1."
      );
    }
    mode = "pglite";
  } else {
    throw new Error(
      `Unsupported database URL scheme. Expected postgresql://, postgres://, or pglite://.`
    );
  }

  const migrationsDir = path.resolve(process.cwd(), "src", "db", "migrations");
  if (!fs.existsSync(migrationsDir)) {
    throw new Error(`Migrations directory missing: ${migrationsDir}`);
  }
  const files = fs
    .readdirSync(migrationsDir)
    .filter((f) => f.endsWith(".sql"))
    .sort();

  if (mode === "postgres") {
    const pg = await import("pg");
    const Pool = pg.default?.Pool ?? pg.Pool;
    let connectionString = targetUrl;
    try {
      const parsed = new URL(targetUrl);
      const sslmode = parsed.searchParams.get("sslmode")?.toLowerCase();
      if (sslmode === "require" || sslmode === "prefer" || sslmode === "verify-ca") {
        parsed.searchParams.set("sslmode", "verify-full");
        connectionString = parsed.toString();
      }
    } catch {
      // Keep original URL if non-standard
    }
    const useSsl =
      connectionString.includes("sslmode=verify-full") ||
      connectionString.includes("sslmode=require") ||
      connectionString.includes("neon.tech") ||
      connectionString.includes("vercel-storage");
    const pool = new Pool({
      connectionString,
      ...(useSsl ? { ssl: { rejectUnauthorized: true } } : {}),
    });
    const client = await pool.connect();
    try {
      await client.query(`
        CREATE TABLE IF NOT EXISTS _oms_migrations (
          name TEXT PRIMARY KEY,
          applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
      const res = await client.query(
        "SELECT name FROM _oms_migrations ORDER BY name ASC"
      );
      const applied = new Set(res.rows.map((r) => r.name));
      let count = 0;
      for (const file of files) {
        if (applied.has(file)) {
          console.log(`[db:migrate] skip ${file} (already applied)`);
          continue;
        }
        const sqlText = fs.readFileSync(path.join(migrationsDir, file), "utf8");
        await client.query("BEGIN");
        try {
          await client.query(sqlText);
          await client.query(
            "INSERT INTO _oms_migrations (name) VALUES ($1) ON CONFLICT (name) DO NOTHING",
            [file]
          );
          await client.query("COMMIT");
          console.log(`[db:migrate] applied ${file}`);
          count += 1;
        } catch (err) {
          await client.query("ROLLBACK");
          throw err;
        }
      }
      console.log(
        `[db:migrate] PostgreSQL ready (${count} new migration(s), ${files.length} total).`
      );
    } finally {
      client.release();
      await pool.end();
    }
    return;
  }

  // PGlite path
  const { PGlite } = await import("@electric-sql/pglite");
  const suffix = targetUrl.slice("pglite://".length);
  const dataDir =
    suffix === ":memory:" || suffix === "memory" || suffix === ""
      ? undefined
      : path.isAbsolute(suffix)
        ? suffix
        : path.resolve(process.cwd(), suffix);

  if (dataDir) {
    fs.mkdirSync(path.dirname(dataDir), { recursive: true });
  }
  const pgClient = dataDir ? new PGlite(dataDir) : new PGlite();
  try {
    await pgClient.waitReady;
    await pgClient.exec(`
      CREATE TABLE IF NOT EXISTS _oms_migrations (
        name TEXT PRIMARY KEY,
        applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);
    const res = await pgClient.query(
      "SELECT name FROM _oms_migrations ORDER BY name ASC"
    );
    const applied = new Set(res.rows.map((r) => r.name));
    let count = 0;
    for (const file of files) {
      if (applied.has(file)) {
        console.log(`[db:migrate] skip ${file} (already applied)`);
        continue;
      }
      const sqlText = fs.readFileSync(path.join(migrationsDir, file), "utf8");
      await pgClient.exec(sqlText);
      await pgClient.query(
        "INSERT INTO _oms_migrations (name) VALUES ($1) ON CONFLICT (name) DO NOTHING",
        [file]
      );
      console.log(`[db:migrate] applied ${file}`);
      count += 1;
    }
    console.log(
      `[db:migrate] PGlite ready at ${dataDir ?? ":memory:"} (${count} new migration(s), ${files.length} total).`
    );
  } finally {
    await pgClient.close();
  }
}

main().catch((err) => {
  console.error("[db:migrate] FAILED:", err instanceof Error ? err.message : err);
  process.exit(1);
});
