import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const SCRYPT_N = 16384;
const SCRYPT_R = 8;
const SCRYPT_P = 1;
const SCRYPT_KEYLEN = 64;
const SALT_BYTES = 16;

function scryptAsync(
  secret: string,
  salt: Buffer,
  keylen: number,
  options: crypto.ScryptOptions
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    crypto.scrypt(secret, salt, keylen, options, (err, derivedKey) => {
      if (err) reject(err);
      else resolve(derivedKey);
    });
  });
}

/**
 * Hash a password or visit secret with node:crypto scrypt + random 16-byte salt.
 * Format: scrypt$<N>$<r>$<p>$<saltHex>$<derivedHex>
 */
export async function hashSecret(plain: string): Promise<string> {
  if (typeof plain !== "string" || plain.length === 0) {
    throw new Error("Secret to hash must be a non-empty string");
  }
  const salt = crypto.randomBytes(SALT_BYTES);
  const derived = await scryptAsync(plain, salt, SCRYPT_KEYLEN, {
    N: SCRYPT_N,
    r: SCRYPT_R,
    p: SCRYPT_P,
  });
  return `scrypt$${SCRYPT_N}$${SCRYPT_R}$${SCRYPT_P}$${salt.toString("hex")}$${derived.toString("hex")}`;
}

/**
 * Constant-time verification of a password or visit secret against an scrypt hash.
 */
export async function verifySecret(
  plain: string,
  storedHash: string | null | undefined
): Promise<boolean> {
  if (
    typeof plain !== "string" ||
    plain.length === 0 ||
    typeof storedHash !== "string"
  ) {
    return false;
  }
  const parts = storedHash.split("$");
  if (parts.length !== 6 || parts[0] !== "scrypt") {
    return false;
  }
  const N = Number(parts[1]);
  const r = Number(parts[2]);
  const p = Number(parts[3]);
  const saltHex = parts[4];
  const hashHex = parts[5];

  if (
    !Number.isInteger(N) ||
    !Number.isInteger(r) ||
    !Number.isInteger(p) ||
    !saltHex ||
    !hashHex
  ) {
    return false;
  }

  let salt: Buffer;
  let expected: Buffer;
  try {
    salt = Buffer.from(saltHex, "hex");
    expected = Buffer.from(hashHex, "hex");
  } catch {
    return false;
  }
  if (salt.length < 8 || expected.length === 0) {
    return false;
  }

  try {
    const derived = await scryptAsync(plain, salt, expected.length, {
      N,
      r,
      p,
      maxmem: 64 * 1024 * 1024,
    });
    if (derived.length !== expected.length) {
      return false;
    }
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

export const hashPassword = hashSecret;
export const verifyPassword = verifySecret;

export function sha256Hex(input: string): string {
  return crypto.createHash("sha256").update(input, "utf8").digest("hex");
}

export function generateOpaqueToken(bytes = 32): string {
  return crypto.randomBytes(bytes).toString("base64url");
}

export function stablePayloadHash(payload: unknown): string {
  const canonical = canonicalJsonStringify(payload);
  return sha256Hex(canonical);
}

function canonicalJsonStringify(value: unknown): string {
  if (value === null || typeof value !== "object") {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return `[${value.map((v) => canonicalJsonStringify(v)).join(",")}]`;
  }
  const entries = Object.entries(value as Record<string, unknown>)
    .filter(([, v]) => v !== undefined)
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
  return `{${entries
    .map(([k, v]) => `${JSON.stringify(k)}:${canonicalJsonStringify(v)}`)
    .join(",")}}`;
}

// Clear, unambiguous uppercase letters (omitting I, O to avoid 1/0 confusion)
const PLAYER_ID_LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ";
const RESERVED_ARTWORK_PLAYER_IDS = new Set(["OWL-27"]);

/**
 * Generates a shareable Player ID in AAA-NN format (3 letters + hyphen + 2 digits).
 * Never generates hardcoded artwork placeholder IDs such as OWL-27.
 */
export function generatePlayerId(existingIds?: ReadonlySet<string>): string {
  for (let attempt = 0; attempt < 100; attempt++) {
    let letters = "";
    for (let i = 0; i < 3; i++) {
      letters += PLAYER_ID_LETTERS[crypto.randomInt(0, PLAYER_ID_LETTERS.length)];
    }
    const num = String(crypto.randomInt(10, 100));
    const candidate = `${letters}-${num}`;
    if (
      !RESERVED_ARTWORK_PLAYER_IDS.has(candidate) &&
      (!existingIds || !existingIds.has(candidate))
    ) {
      return candidate;
    }
  }
  throw new Error("Failed to generate a unique player ID after 100 attempts");
}

let cachedSessionSecret: string | null = null;

/**
 * Returns the server-side session secret.
 * In production, SESSION_SECRET env var is strictly required (>= 32 chars).
 * In local dev/test, generates and persists a per-install random secret in .data/local-session-secret.
 */
export function getSessionSecret(): string {
  if (cachedSessionSecret) return cachedSessionSecret;

  const envSecret = (process.env.SESSION_SECRET ?? "").trim();
  if (
    envSecret &&
    envSecret.length >= 32 &&
    !envSecret.startsWith("replace-with-")
  ) {
    cachedSessionSecret = envSecret;
    return cachedSessionSecret;
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "SESSION_SECRET must be set to a random value of at least 32 characters in production."
    );
  }

  const secretFile = path.resolve(process.cwd(), ".data", "local-session-secret");
  try {
    if (fs.existsSync(secretFile)) {
      const existing = fs.readFileSync(secretFile, "utf8").trim();
      if (existing.length >= 32) {
        cachedSessionSecret = existing;
        return cachedSessionSecret;
      }
    }
    fs.mkdirSync(path.dirname(secretFile), { recursive: true });
    const generated = crypto.randomBytes(32).toString("hex");
    fs.writeFileSync(secretFile, generated + "\n", { mode: 0o600 });
    cachedSessionSecret = generated;
    return cachedSessionSecret;
  } catch {
    // Fallback for read-only test sandboxes
    cachedSessionSecret = crypto.randomBytes(32).toString("hex");
    return cachedSessionSecret;
  }
}

export function hashSessionToken(rawToken: string): string {
  const secret = getSessionSecret();
  return crypto
    .createHmac("sha256", secret)
    .update(rawToken, "utf8")
    .digest("hex");
}
