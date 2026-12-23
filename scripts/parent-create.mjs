#!/usr/bin/env node
/**
 * Secure first-parent provisioning CLI (`npm run parent:create`).
 *
 * Interactive mode: prompts for family name, parent username, display name,
 * and a masked password (with confirmation). Never echoes passwords or ships
 * a shared default password.
 *
 * Non-interactive scripted mode (for clean-room / automated fresh-machine tests):
 * supply OMS_PARENT_USERNAME, OMS_PARENT_PASSWORD, and optionally
 * OMS_FAMILY_NAME / OMS_PARENT_DISPLAY_NAME in the environment.
 *
 * Rejects duplicate bootstrap of an existing username or an existing parent in
 * the same family.
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import readline from "node:readline";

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

function promptText(question, defaultValue = "") {
  return new Promise((resolve) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
    const suffix = defaultValue ? ` [${defaultValue}]` : "";
    rl.question(`${question}${suffix}: `, (answer) => {
      rl.close();
      resolve(answer.trim() || defaultValue);
    });
  });
}

function promptMasked(question) {
  return new Promise((resolve, reject) => {
    const stdin = process.stdin;
    const stdout = process.stdout;
    if (!stdin.isTTY) {
      reject(
        new Error(
          "Interactive masked prompt requires a TTY. For non-interactive setup, pass OMS_PARENT_USERNAME and OMS_PARENT_PASSWORD via environment variables."
        )
      );
      return;
    }

    stdout.write(`${question}: `);
    const wasRaw = stdin.isRaw;
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding("utf8");

    let value = "";
    const onData = (ch) => {
      for (const c of ch) {
        if (c === "\u0003") {
          // Ctrl+C
          stdin.setRawMode(Boolean(wasRaw));
          stdin.pause();
          stdin.removeListener("data", onData);
          stdout.write("\n");
          reject(new Error("Cancelled by user"));
          return;
        }
        if (c === "\r" || c === "\n") {
          stdin.setRawMode(Boolean(wasRaw));
          stdin.pause();
          stdin.removeListener("data", onData);
          stdout.write("\n");
          resolve(value);
          return;
        }
        if (c === "\u007f" || c === "\b") {
          if (value.length > 0) {
            value = value.slice(0, -1);
            stdout.write("\b \b");
          }
          continue;
        }
        if (c >= " ") {
          value += c;
          stdout.write("*");
        }
      }
    };
    stdin.on("data", onData);
  });
}

async function hashSecret(plain) {
  const salt = crypto.randomBytes(16);
  const derived = await new Promise((resolve, reject) => {
    crypto.scrypt(plain, salt, 64, { N: 16384, r: 8, p: 1 }, (err, key) => {
      if (err) reject(err);
      else resolve(key);
    });
  });
  return `scrypt$16384$8$1$${salt.toString("hex")}$${derived.toString("hex")}`;
}

const LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ";
function randomPlayerId() {
  let id = "";
  do {
    let l = "";
    for (let i = 0; i < 3; i++) {
      l += LETTERS[crypto.randomInt(0, LETTERS.length)];
    }
    id = `${l}-${crypto.randomInt(10, 100)}`;
  } while (id === "OWL-27");
  return id;
}

const DEFAULT_SETTINGS = {
  version: 2,
  wordBands: [
    { minWords: 0, maxWords: 50, basePoints: 10 },
    { minWords: 51, maxWords: 100, basePoints: 16 },
    { minWords: 101, maxWords: 250, basePoints: 24 },
    { minWords: 251, maxWords: 500, basePoints: 32 },
    { minWords: 501, maxWords: 1000, basePoints: 40 },
    { minWords: 1001, maxWords: 2500, basePoints: 60 },
    { minWords: 2501, maxWords: 5000, basePoints: 80 },
    { minWords: 5001, maxWords: 10000, basePoints: 120 },
    { minWords: 10001, maxWords: 20000, basePoints: 180 },
    { minWords: 20001, maxWords: 35000, basePoints: 240 },
    { minWords: 35001, maxWords: 50000, basePoints: 320 },
    { minWords: 50001, maxWords: 75000, basePoints: 400 },
    { minWords: 75001, maxWords: null, basePoints: 500 },
  ],
  difficultyQuarters: {
    familiar: 3,
    atLevel: 4,
    challenging: 6,
    ambitious: 8,
  },
  difficulty: {
    familiar: 0.75,
    atLevel: 1,
    challenging: 1.5,
    ambitious: 2,
  },
  firstReadRounding: "nearest_half_up",
  rereadRule: "floor(previousAward / 2)",
  roomUnlocks: {
    starter: "living-room",
    method: "lifetime-points",
    choice: "player-selects-any-remaining-room",
    thresholds: [
      0, 40, 100, 160, 220, 300, 380, 480, 600, 750, 900, 1050, 1200, 1350,
      1500,
    ],
  },
  priceTiers: ["Standard", "Special", "Luxury"],
  prices: {
    "small-decorations": [5, 10, 20],
    pictures: [8, 16, 32],
    plants: [10, 20, 40],
    lamps: [15, 30, 60],
    curtains: [20, 40, 80],
    rugs: [25, 50, 100],
    flooring: [30, 60, 120],
    wallpaper: [40, 80, 160],
    furniture: [60, 120, 240],
    "special-room-features": [100, 200, 400],
  },
};

async function openClient() {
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

  if (rawUrl.startsWith("postgres://") || rawUrl.startsWith("postgresql://")) {
    const pg = await import("pg");
    const Pool = pg.default?.Pool ?? pg.Pool;
    let connectionString = rawUrl;
    try {
      const parsed = new URL(rawUrl);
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
    return {
      query: (text, params) => client.query(text, params),
      close: async () => {
        client.release();
        await pool.end();
      },
    };
  }

  if (isProd && !allowPgliteInProd) {
    throw new Error(
      "DATABASE_URL must be a PostgreSQL connection string in production."
    );
  }

  const targetUrl = rawUrl || "pglite://.data/oms-pglite";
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
  const { PGlite } = await import("@electric-sql/pglite");
  const pgClient = dataDir ? new PGlite(dataDir) : new PGlite();
  await pgClient.waitReady;
  return {
    query: (text, params) => pgClient.query(text, params),
    close: () => pgClient.close(),
  };
}

async function main() {
  const envUsername = process.env.OMS_PARENT_USERNAME?.trim();
  const envPassword = process.env.OMS_PARENT_PASSWORD;
  const envFamily = process.env.OMS_FAMILY_NAME?.trim();
  const envDisplayName = process.env.OMS_PARENT_DISPLAY_NAME?.trim();

  let familyName = envFamily || "";
  let username = envUsername || "";
  let displayName = envDisplayName || "";
  let password = envPassword ?? "";

  if (!envUsername || !envPassword) {
    familyName = await promptText("Family name", familyName || "Our Family");
    username = await promptText("Parent username (lowercase letters/numbers)", username);
    displayName = await promptText("Parent display name", displayName || "Parent");
    password = await promptMasked("Parent password (minimum 10 characters)");
    const confirm = await promptMasked("Confirm parent password");
    if (password !== confirm) {
      throw new Error("Passwords did not match.");
    }
  } else {
    familyName = familyName || "Our Family";
    displayName = displayName || "Parent";
  }

  const normalizedUsername = username.trim().toLowerCase();
  if (!/^[a-z0-9._-]{3,32}$/.test(normalizedUsername)) {
    throw new Error(
      "Parent username must be 3-32 characters (letters, numbers, dot, underscore, hyphen)."
    );
  }
  if (password.length < 10) {
    throw new Error("Parent password must be at least 10 characters long.");
  }

  const db = await openClient();
  try {
    const existingUser = await db.query(
      "SELECT id, role FROM accounts WHERE lower(username) = $1 LIMIT 1",
      [normalizedUsername]
    );
    if (existingUser.rows.length > 0) {
      throw new Error(
        `Account "${normalizedUsername}" already exists. Refusing duplicate bootstrap.`
      );
    }

    const existingParent = await db.query(
      "SELECT id FROM accounts WHERE role = 'parent' LIMIT 1",
      []
    );
    if (existingParent.rows.length > 0) {
      throw new Error(
        "A parent account has already been bootstrapped in this database. Sign in as the parent to manage accounts."
      );
    }

    const familyId = crypto.randomUUID();
    const accountId = crypto.randomUUID();
    const playerId = randomPlayerId();
    const passwordHash = await hashSecret(password);

    await db.query("BEGIN", []);
    try {
      await db.query("INSERT INTO families (id, name) VALUES ($1, $2)", [
        familyId,
        familyName,
      ]);
      await db.query(
        `INSERT INTO family_settings (family_id, revision, settings_json, updated_by)
         VALUES ($1, 1, $2::jsonb, $3)`,
        [familyId, JSON.stringify(DEFAULT_SETTINGS), accountId]
      );
      await db.query(
        `INSERT INTO accounts (id, family_id, role, username, display_name, password_hash, player_id, default_difficulty, active)
         VALUES ($1, $2, 'parent', $3, $4, $5, $6, 'atLevel', TRUE)`,
        [
          accountId,
          familyId,
          normalizedUsername,
          displayName,
          passwordHash,
          playerId,
        ]
      );
      await db.query(
        `INSERT INTO audit_logs (id, family_id, actor_id, action, target_type, target_id, details_json)
         VALUES ($1, $2, $3, 'parent_bootstrap', 'account', $3, $4::jsonb)`,
        [
          crypto.randomUUID(),
          familyId,
          accountId,
          JSON.stringify({ familyName, username: normalizedUsername }),
        ]
      );
      await db.query("COMMIT", []);
    } catch (err) {
      await db.query("ROLLBACK", []);
      throw err;
    }

    console.log(
      `[parent:create] Created family "${familyName}" and parent account "${normalizedUsername}".`
    );
    console.log(
      "[parent:create] Next: start the app and sign in at /login to create reader logins."
    );
  } finally {
    await db.close();
  }
}

main().catch((err) => {
  console.error(
    "[parent:create] FAILED:",
    err instanceof Error ? err.message : err
  );
  process.exit(1);
});
