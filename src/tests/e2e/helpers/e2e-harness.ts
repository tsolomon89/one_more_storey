import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import type { Browser, BrowserContext, Page } from "@playwright/test";
import { applyMigrations, createDbConnection } from "@/db";
import { seedFixtureWorks, seedSyntheticFamily } from "@/db/fixtures";

const ROOT = process.cwd();
const IS_WIN = process.platform === "win32";
const E2E_PORT = Number(process.env.OMS_E2E_PORT || "3100");
export const E2E_BASE_URL = process.env.PLAYWRIGHT_BASE_URL || `http://127.0.0.1:${E2E_PORT}`;
const E2E_DB_REL = ".data/e2e-pglite";
const E2E_DB_ABS = path.join(ROOT, ".data", "e2e-pglite");
const E2E_SEED_CACHE = path.join(ROOT, ".data", "e2e-seed-state.json");

export interface E2eAccount {
  id: string;
  username: string;
  password: string;
  displayName: string;
  playerId: string;
  role: "parent" | "reader";
}

export interface E2eSeedState {
  familyId: string;
  familyName: string;
  parent: E2eAccount;
  readerA: E2eAccount;
  readerB: E2eAccount;
  works: {
    willowWoodId: string;
    willowLakeId: string;
    littleWillowId: string;
    unknownLengthId: string;
    wordlessBookId: string;
    longNovelId: string;
  };
}

let serverProcess: ChildProcess | null = null;
let serverLogs = "";
let serverIsProduction = false;

export function isServerProductionBuild(): boolean {
  return serverIsProduction;
}

export async function seedFreshE2eDatabase(prefix = "e2e-"): Promise<E2eSeedState> {
  if (fs.existsSync(E2E_DB_ABS)) {
    fs.rmSync(E2E_DB_ABS, { recursive: true, force: true });
  }
  fs.mkdirSync(path.dirname(E2E_DB_ABS), { recursive: true });

  const handle = createDbConnection(`pglite://${E2E_DB_REL}`);
  try {
    await applyMigrations(handle);
    const family = await seedSyntheticFamily(handle.db, {
      familyName: "E2E Maple Family",
      prefix,
    });
    const works = await seedFixtureWorks(handle.db, family.familyId);
    const state: E2eSeedState = { ...family, works };
    fs.writeFileSync(E2E_SEED_CACHE, JSON.stringify(state, null, 2));
    return state;
  } finally {
    await handle.close();
  }
}

export async function waitForServerHealth(baseUrl = E2E_BASE_URL, timeoutMs = 60_000): Promise<void> {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${baseUrl}/api/health`, { cache: "no-store" });
      if (res.ok) return;
    } catch {
      // still booting
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Server at ${baseUrl}/api/health did not become ready within ${timeoutMs}ms.\nLogs:\n${serverLogs}`);
}

export async function stopE2eServer(): Promise<void> {
  if (!serverProcess) return;
  const proc = serverProcess;
  serverProcess = null;
  if (proc.exitCode === null && !proc.killed) {
    if (IS_WIN && proc.pid) {
      spawnSync("taskkill", ["/PID", String(proc.pid), "/T", "/F"], { stdio: "ignore" });
    } else {
      proc.kill("SIGTERM");
    }
    await new Promise((r) => setTimeout(r, 400));
  }
}

/**
 * Resets the isolated E2E PGlite database with fresh synthetic readers & works,
 * then boots the real built Next.js server (`next start` when `.next/BUILD_ID` exists,
 * or `next dev` fallback when running pre-build).
 */
export async function startFreshE2eServer(options?: {
  prefix?: string;
  forceDev?: boolean;
}): Promise<E2eSeedState> {
  await stopE2eServer();
  const state = await seedFreshE2eDatabase(options?.prefix ?? "e2e-");

  const hasProdBuild = fs.existsSync(path.join(ROOT, ".next", "BUILD_ID")) && !options?.forceDev;
  serverIsProduction = hasProdBuild;

  const nextBin = IS_WIN
    ? path.join(ROOT, "node_modules", ".bin", "next.cmd")
    : path.join(ROOT, "node_modules", ".bin", "next");
  const mode = hasProdBuild ? "start" : "dev";

  const cmd = IS_WIN ? "cmd.exe" : nextBin;
  const cmdArgs = IS_WIN
    ? ["/d", "/s", "/c", nextBin, mode, "-H", "127.0.0.1", "-p", String(E2E_PORT)]
    : [mode, "-H", "127.0.0.1", "-p", String(E2E_PORT)];

  serverLogs = "";
  const env: NodeJS.ProcessEnv = {
    ...process.env,
    NODE_ENV: hasProdBuild ? "production" : "development",
    DATABASE_URL: `pglite://${E2E_DB_REL}`,
    APP_ORIGIN: E2E_BASE_URL,
    OMS_COOKIE_SECURE: "false",
    OMS_ALLOW_PGLITE_IN_PROD: "1",
    SESSION_SECRET: "e2e-local-only-session-secret-0123456789abcdef0123456789abcdef",
  };
  if (!hasProdBuild) {
    env.OMS_TEST_CATALOGUE = "1";
    env.OMS_TEST_CATALOGUE_ONLY = "1";
    env.OMS_ALLOW_TEST_FIXTURES = "1";
  }

  serverProcess = spawn(cmd, cmdArgs, {
    cwd: ROOT,
    stdio: ["ignore", "pipe", "pipe"],
    env,
  });

  serverProcess.stdout?.on("data", (d) => {
    serverLogs += d.toString();
    if (serverLogs.length > 8000) serverLogs = serverLogs.slice(-8000);
  });
  serverProcess.stderr?.on("data", (d) => {
    serverLogs += d.toString();
    if (serverLogs.length > 8000) serverLogs = serverLogs.slice(-8000);
  });

  await waitForServerHealth(E2E_BASE_URL);
  return state;
}

/**
 * Attaches listeners to capture uncaught page errors, console.error messages,
 * and unexpected HTTP 5xx network responses during any E2E journey.
 */
export function trackRuntimeErrors(page: Page): {
  assertClean: () => void;
  consoleErrors: string[];
  pageErrors: string[];
  serverErrors: string[];
} {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  const serverErrors: string[] = [];

  page.on("pageerror", (err) => {
    pageErrors.push(err.message);
  });
  page.on("console", (msg) => {
    if (msg.type() === "error") {
      const text = msg.text();
      // Ignore intentional network abort messages and aborted Next.js RSC link prefetches on rapid navigation
      if (
        !text.includes("net::ERR_FAILED") &&
        !text.includes("Failed to load resource") &&
        !text.includes("Failed to fetch RSC payload")
      ) {
        consoleErrors.push(text);
      }
    }
  });
  page.on("response", (res) => {
    if (res.status() >= 500) {
      serverErrors.push(`${res.status()} ${res.url()}`);
    }
  });

  return {
    consoleErrors,
    pageErrors,
    serverErrors,
    assertClean: () => {
      const issues = [
        ...pageErrors.map((e) => `pageerror: ${e}`),
        ...consoleErrors.map((e) => `console.error: ${e}`),
        ...serverErrors.map((e) => `HTTP 5xx: ${e}`),
      ];
      if (issues.length > 0) {
        throw new Error(`Unexpected browser/server runtime errors:\n${issues.join("\n")}`);
      }
    },
  };
}

export async function loginViaUi(page: Page, account: E2eAccount): Promise<void> {
  await page.goto("/login", { waitUntil: "networkidle" });
  await page.getByLabel("Username").fill(account.username);
  await page.getByLabel("Password", { exact: true }).fill(account.password);
  await page.getByTestId("login-submit-btn").click();
  const expectedPath = account.role === "parent" ? /\/parent/ : /\/house/;
  await page.waitForURL(expectedPath, { timeout: 15_000 });
}

export async function loginViaApi(
  context: BrowserContext,
  account: E2eAccount,
  baseUrl = E2E_BASE_URL
): Promise<void> {
  const res = await context.request.post(`${baseUrl}/api/auth/login`, {
    headers: {
      Origin: baseUrl,
      "Content-Type": "application/json",
    },
    data: {
      username: account.username,
      password: account.password,
    },
  });
  if (!res.ok()) {
    throw new Error(`API login failed for ${account.username}: ${res.status()} ${await res.text()}`);
  }
}

export async function createAuthenticatedContext(
  browser: Browser,
  account: E2eAccount,
  viewport = { width: 390, height: 844 }
): Promise<BrowserContext> {
  const ctx = await browser.newContext({
    baseURL: E2E_BASE_URL,
    viewport,
    deviceScaleFactor: 1,
  });
  await loginViaApi(ctx, account);
  return ctx;
}
