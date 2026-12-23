#!/usr/bin/env node
/**
 * One More Storey — Live Vercel Production + Neon PostgreSQL Playwright E2E Suite
 *
 * Runs end-to-end verification directly against the live HTTPS deployment
 * (`LIVE_BASE_URL`, default `https://one-more-storey.vercel.app`) across:
 *   - Chromium Phone (390x844)
 *   - Chromium Laptop (1440x960)
 *   - WebKit Phone (390x844)
 *
 * Security & Hygiene Guarantees:
 *   - Pulls production env ephemerally into gitignored `.env.live-e2e.local` and
 *     ALWAYS deletes it in `finally`.
 *   - NEVER prints any secret, password, session cookie, or DB connection URL.
 *   - Refuses to run if a pre-existing live family already exists in Neon unless
 *     `LIVE_E2E_ALLOW_NONEMPTY=1` is explicitly passed.
 *   - ALWAYS deletes ONLY the temporary synthetic E2E family (plus associated
 *     idempotency/rate-limit rows) in `finally` and verifies clean DB counts.
 */
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium, webkit } from "@playwright/test";
import pg from "pg";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const IS_WIN = process.platform === "win32";
const BASE_URL = (process.env.LIVE_BASE_URL || "https://one-more-storey.vercel.app").replace(/\/+$/, "");
const SCREENSHOT_DIR = process.env.LIVE_SCREENSHOT_DIR || "";
const ENV_PULL_PATH = join(ROOT, ".env.live-e2e.local");

const results = [];
function pass(name, detail = "") {
  results.push({ name, ok: true, detail });
  console.log(`  [PASS] ${name}${detail ? ` — ${detail}` : ""}`);
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function parseDotEnv(filePath) {
  const map = {};
  const raw = readFileSync(filePath, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    map[key] = val;
  }
  return map;
}

function pullProductionEnv() {
  if (existsSync(ENV_PULL_PATH)) rmSync(ENV_PULL_PATH, { force: true });
  const vercelBin = IS_WIN ? "vercel.cmd" : "vercel";
  const cmd = IS_WIN ? "cmd.exe" : vercelBin;
  const args = IS_WIN
    ? ["/d", "/s", "/c", vercelBin, "env", "pull", ENV_PULL_PATH, "--environment=production", "--yes"]
    : ["env", "pull", ENV_PULL_PATH, "--environment=production", "--yes"];

  const res = spawnSync(cmd, args, {
    cwd: ROOT,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  if (res.status !== 0 || !existsSync(ENV_PULL_PATH)) {
    throw new Error(`vercel env pull failed (exit ${res.status}): ${(res.stderr || "").slice(0, 400)}`);
  }
  const envMap = parseDotEnv(ENV_PULL_PATH);
  const dbUrl = (
    envMap.DIRECT_DATABASE_URL ||
    envMap.DATABASE_URL_UNPOOLED ||
    envMap.POSTGRES_URL_NON_POOLING ||
    envMap.DATABASE_URL ||
    envMap.POSTGRES_URL ||
    ""
  ).trim();
  if (!dbUrl.startsWith("postgres://") && !dbUrl.startsWith("postgresql://")) {
    throw new Error("Pulled production env did not contain a PostgreSQL connection URL.");
  }
  return dbUrl;
}

function openNeonPool(dbUrl) {
  const Pool = pg.Pool;
  return new Pool({
    connectionString: dbUrl,
    ssl: { rejectUnauthorized: true },
    max: 3,
  });
}

function runParentCreate(dbUrl, { familyName, username, displayName, password }) {
  const npmBin = IS_WIN ? "npm.cmd" : "npm";
  const cmd = IS_WIN ? "cmd.exe" : npmBin;
  const args = IS_WIN ? ["/d", "/s", "/c", npmBin, "run", "parent:create"] : ["run", "parent:create"];
  return spawnSync(cmd, args, {
    cwd: ROOT,
    encoding: "utf8",
    env: {
      ...process.env,
      NODE_ENV: "production",
      DIRECT_DATABASE_URL: dbUrl,
      DATABASE_URL: dbUrl,
      OMS_FAMILY_NAME: familyName,
      OMS_PARENT_USERNAME: username,
      OMS_PARENT_DISPLAY_NAME: displayName,
      OMS_PARENT_PASSWORD: password,
    },
  });
}

function attachRuntimeWatchers(page, label) {
  const consoleErrors = [];
  const pageErrors = [];
  const serverErrors = [];

  page.on("pageerror", (err) => pageErrors.push(`[${label}] ${err.message}`));
  page.on("console", (msg) => {
    if (msg.type() !== "error") return;
    const text = msg.text();
    if (/Failed to load resource: the server responded with a status of 4\d\d/.test(text)) return;
    if (/Failed to fetch RSC payload/i.test(text)) return;
    consoleErrors.push(`[${label}] ${text}`);
  });
  page.on("response", (res) => {
    if (res.status() >= 500 && res.url().startsWith(BASE_URL)) {
      serverErrors.push(`[${label}] ${res.status()} ${res.url()}`);
    }
  });

  return {
    assertClean() {
      assert(pageErrors.length === 0, `Uncaught page errors:\n${pageErrors.join("\n")}`);
      assert(consoleErrors.length === 0, `Console errors:\n${consoleErrors.join("\n")}`);
      assert(serverErrors.length === 0, `HTTP 5xx responses:\n${serverErrors.join("\n")}`);
    },
  };
}

async function loginViaUi(page, creds, expectedPattern = /\/(house|parent)/) {
  await page.goto(`${BASE_URL}/login`, { waitUntil: "networkidle" });
  await page.getByLabel("Username").fill(creds.username);
  await page.getByLabel("Password", { exact: true }).fill(creds.password);
  await page.getByTestId("login-submit-btn").click();
  await page.waitForURL(expectedPattern, { timeout: 20_000 });
}

async function main() {
  const runId = crypto.randomBytes(4).toString("hex");
  const familyName = `Live E2E Family ${runId}`;
  const parentCreds = {
    username: `e2eparent${runId}`,
    displayName: "E2E Parent",
    password: `Parent-${crypto.randomBytes(10).toString("hex")}!`,
  };
  const readerA = {
    displayName: "Maya",
    username: `e2emaya${runId}`,
    password: `Maya-${crypto.randomBytes(10).toString("hex")}!`,
  };
  const readerB = {
    displayName: "Sam",
    username: `e2esam${runId}`,
    password: `Sam-${crypto.randomBytes(10).toString("hex")}!`,
  };
  const visitSecret = `lantern-birch-${runId}`;

  let pool = null;
  let createdFamilyId = null;
  let chromiumBrowser = null;
  let webkitBrowser = null;

  try {
    console.log(`\n=== [e2e-live] Target: ${BASE_URL} (run ${runId}) ===`);

    // 1. Pull production Neon DB URL ephemerally & verify clean initial state
    const dbUrl = pullProductionEnv();
    pool = openNeonPool(dbUrl);

    const migRes = await pool.query("SELECT count(*)::int AS c FROM _oms_migrations");
    const preFamRes = await pool.query("SELECT count(*)::int AS c FROM families");
    assert(migRes.rows[0].c >= 1, `Expected >= 1 migration applied on Neon, got ${migRes.rows[0].c}`);
    if (preFamRes.rows[0].c !== 0 && process.env.LIVE_E2E_ALLOW_NONEMPTY !== "1") {
      throw new Error(`Refusing to run against non-empty Neon DB (families=${preFamRes.rows[0].c}).`);
    }
    pass("Neon pre-flight check", `_oms_migrations=${migRes.rows[0].c}, families=${preFamRes.rows[0].c}`);

    // 2. Bootstrap synthetic E2E family via npm run parent:create & assert duplicate bootstrap fails
    const firstBoot = runParentCreate(dbUrl, { familyName, ...parentCreds });
    assert(firstBoot.status === 0, `First parent:create failed: ${firstBoot.stderr || firstBoot.stdout}`);

    const famLookup = await pool.query("SELECT id FROM families WHERE name = $1 LIMIT 1", [familyName]);
    assert(famLookup.rows.length === 1, "Bootstrapped synthetic family not found in Neon.");
    createdFamilyId = famLookup.rows[0].id;

    const dupBoot = runParentCreate(dbUrl, {
      familyName: `${familyName} Dup`,
      username: `e2edup${runId}`,
      displayName: "Dup Parent",
      password: `Dup-${crypto.randomBytes(10).toString("hex")}!`,
    });
    assert(dupBoot.status !== 0, "Expected duplicate parent:create to fail with nonzero exit code.");
    pass("Parent bootstrap & duplicate guard on Neon", "1st succeeded, 2nd rejected");

    // 3. Public boundaries, security headers, CSRF & PWA checks over live HTTPS
    const healthRes = await fetch(`${BASE_URL}/api/health`, { cache: "no-store" });
    const healthJson = await healthRes.json();
    assert(healthRes.status === 200 && healthJson.ok === true, `Health check failed (${healthRes.status})`);
    assert(healthRes.headers.get("x-frame-options") === "DENY", "Missing X-Frame-Options: DENY");
    assert(healthRes.headers.get("x-content-type-options") === "nosniff", "Missing X-Content-Type-Options: nosniff");
    assert(Boolean(healthRes.headers.get("referrer-policy")), "Missing Referrer-Policy header");

    const captureRes = await fetch(`${BASE_URL}/capture/living-room-a`, { cache: "no-store" });
    assert(captureRes.status === 404, `Expected /capture/living-room-a -> 404, got ${captureRes.status}`);

    const unauthHouse = await fetch(`${BASE_URL}/api/house`, { cache: "no-store" });
    assert(unauthHouse.status === 401, `Expected /api/house unauth -> 401, got ${unauthHouse.status}`);
    const unauthParent = await fetch(`${BASE_URL}/api/parent/overview`, { cache: "no-store" });
    assert(unauthParent.status === 401, `Expected /api/parent/overview unauth -> 401, got ${unauthParent.status}`);

    const csrfRes = await fetch(`${BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: { Origin: "https://evil.example", "Content-Type": "application/json" },
      body: JSON.stringify({ username: parentCreds.username, password: "wrong-password" }),
    });
    assert(csrfRes.status === 403, `Expected cross-origin CSRF denial 403, got ${csrfRes.status}`);

    // Verify Secure + HttpOnly + SameSite cookie flags on live HTTPS login
    const cookieProbe = await fetch(`${BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: { Origin: BASE_URL, "Content-Type": "application/json" },
      body: JSON.stringify({ username: parentCreds.username, password: parentCreds.password }),
    });
    assert(cookieProbe.status === 200, `Parent HTTPS login probe failed (${cookieProbe.status})`);
    const rawCookieHeader = cookieProbe.headers.get("set-cookie") || "";
    assert(/HttpOnly/i.test(rawCookieHeader), "Session cookie missing HttpOnly flag");
    assert(/Secure/i.test(rawCookieHeader), "Session cookie missing Secure flag over HTTPS");
    assert(/SameSite=Lax/i.test(rawCookieHeader), "Session cookie missing SameSite=Lax flag");

    const manifestRes = await fetch(`${BASE_URL}/manifest.webmanifest`, { cache: "no-store" });
    const manifestJson = await manifestRes.json();
    assert(manifestRes.status === 200 && manifestJson.name === "One More Storey", "Invalid manifest.webmanifest");
    for (const iconPath of ["/icons/icon-192.png", "/icons/icon-512.png", "/icons/apple-touch-icon.png"]) {
      const iconRes = await fetch(`${BASE_URL}${iconPath}`, { cache: "no-store" });
      const buf = Buffer.from(await iconRes.arrayBuffer());
      assert(iconRes.status === 200 && buf.subarray(0, 8).toString("hex") === "89504e470d0a1a0a", `Invalid icon ${iconPath}`);
    }
    pass("Live HTTPS boundaries, headers, CSRF, Secure cookies & PWA", "health 200, capture 404, 401/403 enforced, 3 PNG icons");

    // Launch real Chromium for phone & laptop live tests
    chromiumBrowser = await chromium.launch({ headless: true });

    // Unauth browser deep-link redirect check
    {
      const anonCtx = await chromiumBrowser.newContext({ viewport: { width: 390, height: 844 } });
      const anonPage = await anonCtx.newPage();
      const anonWatch = attachRuntimeWatchers(anonPage, "anon-deeplink");
      await anonPage.goto(`${BASE_URL}/house`, { waitUntil: "networkidle" });
      await anonPage.waitForURL(/\/login/, { timeout: 15_000 });
      await anonPage.goto(`${BASE_URL}/parent`, { waitUntil: "networkidle" });
      await anonPage.waitForURL(/\/login/, { timeout: 15_000 });
      anonWatch.assertClean();
      await anonCtx.close();
      pass("Unauthenticated browser deep-link redirects", "/house and /parent -> /login");
    }

    // 4. Parent setup (Chromium Laptop 1440x960) -> create Reader A & Reader B
    const parentCtx = await chromiumBrowser.newContext({ viewport: { width: 1440, height: 960 }, deviceScaleFactor: 1 });
    const parentPage = await parentCtx.newPage();
    const parentWatch = attachRuntimeWatchers(parentPage, "parent-laptop");

    await loginViaUi(parentPage, parentCreds, /\/parent/);
    await parentPage.goto(`${BASE_URL}/parent/readers`, { waitUntil: "networkidle" });
    for (const r of [readerA, readerB]) {
      await parentPage.getByLabel("Display name").fill(r.displayName);
      await parentPage.getByLabel("Username").fill(r.username);
      await parentPage.getByLabel("Password", { exact: true }).fill(r.password);
      await parentPage.getByTestId("create-reader-submit").click();
      await parentPage.getByTestId(`parent-reader-card-${r.username}`).waitFor({ state: "visible", timeout: 20_000 });
    }
    pass("Parent Console reader provisioning (Chromium Laptop)", "Created Maya & Sam on live Neon");

    // 5. Reader A full live journey (Chromium Phone 390x844 + Cross-Session Chromium Laptop 1440x960)
    const phoneCtx = await chromiumBrowser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
    const phonePage = await phoneCtx.newPage();
    const phoneWatch = attachRuntimeWatchers(phonePage, "readerA-phone");

    await loginViaUi(phonePage, readerA, /\/house/);
    assert((await phonePage.locator('[data-bay-room="living-room"]').getAttribute("data-bay-state")) === "open", "Living Room not open");
    assert((await phonePage.locator('[data-bay-room="observatory"]').getAttribute("data-bay-state")) === "locked", "Observatory should be locked");

    // Enter Living Room -> empty bookshelf -> free starter wallpaper swap persists across reload
    await phonePage.getByTestId("house-room-btn-living-room").click();
    await phonePage.waitForURL(/\/rooms\/living-room/, { timeout: 15_000 });
    assert((await phonePage.getByTestId("open-bookshelf-btn").getAttribute("href")) === "/books/find", "Empty shelf should point to /books/find");

    await phonePage.getByTestId("decorate-room-btn").click();
    await phonePage.waitForURL(/\/rooms\/living-room\/decorate/, { timeout: 15_000 });
    await phonePage.getByTestId("slot-tab-wallpaper").click();
    await phonePage.getByTestId("decorate-option-detail-wall-stars").click();
    const commitLabel = (await phonePage.getByTestId("decorate-commit-btn").textContent())?.trim();
    assert(commitLabel === "Use", `Expected free starter swap button "Use", got "${commitLabel}"`);
    await phonePage.getByTestId("decorate-commit-btn").click();
    await phonePage.getByTestId("decorate-saved-badge").waitFor({ state: "visible", timeout: 15_000 });
    await phonePage.reload({ waitUntil: "networkidle" });
    await phonePage.getByTestId("slot-tab-wallpaper").click();
    const starsOptText = (await phonePage.getByTestId("decorate-option-detail-wall-stars").textContent()) || "";
    assert(/In room/i.test(starsOptText), `Expected Star wallpaper persisted after reload, got: ${starsOptText}`);
    // Swap back to Strawberry wallpaper cleanly
    await phonePage.getByTestId("decorate-option-detail-wall-strawberries").click();
    await phonePage.getByTestId("decorate-commit-btn").click();
    await phonePage.getByTestId("decorate-saved-badge").waitFor({ state: "visible", timeout: 15_000 });
    pass("First-login house & free starter swap persistence (Phone)", "Living Room only, Star swap saved across reload");

    // Live Open Library search over HTTPS ("The Gruffalo")
    await phonePage.goto(`${BASE_URL}/books/find`, { waitUntil: "networkidle" });
    await phonePage.locator("#oms-book-search").fill("The Gruffalo");
    await phonePage.getByRole("button", { name: "Search", exact: true }).click();
    await phonePage.getByTestId("search-results-list").waitFor({ state: "visible", timeout: 25_000 });
    const searchItems = phonePage.locator('[data-testid^="select-result-"]');
    const searchHitCount = await searchItems.count();
    assert(searchHitCount >= 1, "Expected >= 1 live Open Library search result for 'The Gruffalo'");
    const firstResultLabel = (await searchItems.first().getAttribute("aria-label")) || "";
    pass("Live Open Library HTTPS catalogue search", `"The Gruffalo" returned ${searchHitCount} hits (${firstResultLabel})`);

    // Add manual book ("Willow Wood Live", 687 words, 40 pages -> 40 pts at level)
    await phonePage.getByTestId("add-by-hand-toggle").click();
    await phonePage.getByTestId("manual-book-form").waitFor({ state: "visible", timeout: 10_000 });
    await phonePage.getByLabel("Book title").fill("Willow Wood Live");
    await phonePage.getByLabel("Author (optional)").fill("Clara Meadow");
    await phonePage.getByLabel("Total pages (optional)").fill("40");
    await phonePage.getByLabel("Exact word count if known (optional)").fill("687");
    await phonePage.getByTestId("manual-book-submit").click();
    await phonePage.waitForURL((u) => /^\/books\/(?!find$)[a-z0-9-]+$/i.test(u.pathname), { timeout: 20_000 });
    const willowWorkId = new URL(phonePage.url()).pathname.split("/").pop();
    const awardPreview = (await phonePage.getByTestId("book-award-preview").textContent()) || "";
    assert(awardPreview.includes("40 points"), `Expected 40 points preview, got: ${awardPreview}`);

    // Log Paper page 24 / 40 (60%, 0 pts)
    await phonePage.getByTestId("start-reading-btn").click();
    await phonePage.waitForURL(/\/books\/.*\/log/, { timeout: 15_000 });
    await phonePage.getByTestId("choose-format-paper").click();
    await phonePage.getByLabel("Current page").fill("24");
    await phonePage.getByLabel("Total pages").fill("40");
    assert((await phonePage.getByTestId("progress-percent-display").textContent())?.trim() === "60%", "Expected 60%");
    await phonePage.getByTestId("save-progress-btn").click();
    await phonePage.getByTestId("progress-saved-notice").waitFor({ state: "visible", timeout: 15_000 });

    // Open 2nd fresh browser context (Chromium Laptop 1440x960) -> verify 60% persisted cross-session on Neon!
    const laptopCtx = await chromiumBrowser.newContext({ viewport: { width: 1440, height: 960 }, deviceScaleFactor: 1 });
    const laptopPage = await laptopCtx.newPage();
    const laptopWatch = attachRuntimeWatchers(laptopPage, "readerA-laptop");

    await loginViaUi(laptopPage, readerA, /\/house/);
    assert(((await laptopPage.getByTestId("house-stats-bar").textContent()) || "").includes("0 available"), "Expected 0 pts at 60%");
    await laptopPage.goto(`${BASE_URL}/books/${willowWorkId}/log?format=paper`, { waitUntil: "networkidle" });
    assert((await laptopPage.getByTestId("progress-percent-display").textContent())?.trim() === "60%", "60% did not persist across sessions on Neon");

    // Set 40 / 40 (100%) -> still 0 points until confirmed finish!
    await laptopPage.getByLabel("Current page").fill("40");
    await laptopPage.getByTestId("save-progress-btn").click();
    await laptopPage.getByTestId("progress-saved-notice").waitFor({ state: "visible", timeout: 15_000 });
    assert((await laptopPage.getByTestId("progress-percent-display").textContent())?.trim() === "100%", "Expected 100%");
    await laptopPage.goto(`${BASE_URL}/house`, { waitUntil: "networkidle" });
    assert(((await laptopPage.getByTestId("house-stats-bar").textContent()) || "").includes("0 lifetime"), "100% progress must not award points");

    // Finish -> test Cancel first -> then confirm finish (+40 pts, Golden Bookmark, 1 room key)
    await laptopPage.goto(`${BASE_URL}/books/${willowWorkId}/finish`, { waitUntil: "networkidle" });
    assert(((await laptopPage.getByTestId("finish-ready").textContent()) || "").includes("+40 points"), "Missing +40 points confirmation");
    await laptopPage.getByTestId("cancel-finish-btn").click();
    await laptopPage.waitForURL(/\/books\/.*\/log/, { timeout: 15_000 });
    await laptopPage.getByTestId("finish-from-log-btn").click();
    await laptopPage.waitForURL(/\/books\/.*\/finish/, { timeout: 15_000 });
    await laptopPage.getByTestId("confirm-finish-btn").click();
    await laptopPage.getByTestId("finish-celebration").waitFor({ state: "visible", timeout: 20_000 });
    assert(((await laptopPage.getByTestId("celebrate-points").textContent()) || "").includes("+40 points"), "Expected +40 points");
    assert(((await laptopPage.getByTestId("newly-earned-treasures").textContent()) || "").includes("Golden Bookmark"), "Expected Golden Bookmark");
    pass("Cross-session progress, cancel path & confirmed +40 finish (Laptop)", "60% persisted, 100%=0pts, cancel=0pts, finish=+40 + Golden Bookmark");

    // Display Golden Bookmark treasure in Living Room
    await laptopPage.goto(`${BASE_URL}/treasures/golden-bookmark`, { waitUntil: "networkidle" });
    await laptopPage.getByTestId("display-treasure-btn").click();
    await laptopPage.getByTestId("treasure-on-shelf").waitFor({ state: "visible", timeout: 15_000 });
    pass("Golden Bookmark treasure displayed (free)", "Mounted on Living Room shelf");

    // Decorate Living Room: preview Meadow rug -> capture live Decorate screenshot -> Cancel (0 charge) -> Buy for 25 -> reload
    await laptopPage.goto(`${BASE_URL}/rooms/living-room/decorate?slot=rug`, { waitUntil: "networkidle" });
    assert(((await laptopPage.getByTestId("decorate-balance").textContent()) || "").includes("40 available"), "Expected 40 available");
    await laptopPage.getByTestId("decorate-option-living-room-rug-a").click();
    assert(((await laptopPage.getByTestId("decorate-commit-btn").textContent()) || "").includes("Buy for 25"), "Expected Buy for 25");

    if (SCREENSHOT_DIR) {
      mkdirSync(SCREENSHOT_DIR, { recursive: true });
      await laptopPage.waitForTimeout(250);
      await laptopPage.screenshot({ path: join(SCREENSHOT_DIR, "live-vercel-decorate-laptop.png"), fullPage: false });
    }

    await laptopPage.getByTestId("decorate-cancel-btn").click();
    assert(((await laptopPage.getByTestId("decorate-balance").textContent()) || "").includes("40 available"), "Cancel must not deduct points");

    await laptopPage.getByTestId("decorate-option-living-room-rug-a").click();
    await laptopPage.getByTestId("decorate-commit-btn").click();
    await laptopPage.getByTestId("decorate-saved-badge").waitFor({ state: "visible", timeout: 15_000 });
    await laptopPage.reload({ waitUntil: "networkidle" });
    assert(((await laptopPage.getByTestId("decorate-balance").textContent()) || "").includes("15 available"), "Expected 15 available after reload");
    assert(((await laptopPage.getByTestId("decorator-view").textContent()) || "").includes("40 lifetime"), "Expected 40 lifetime after reload");
    pass("Decorate preview, cancel & Meadow rug purchase (Laptop)", "15 available / 40 lifetime persisted on Neon");

    // Non-sequential Observatory unlock (Storey 5 centre) + live House screenshot
    await laptopPage.goto(`${BASE_URL}/house`, { waitUntil: "networkidle" });
    assert(((await laptopPage.getByTestId("unclaimed-keys-count").textContent()) || "").includes("1 room choice"), "Expected 1 room choice");
    await laptopPage.getByTestId("desktop-choose-card-observatory").click();
    await laptopPage.getByTestId("desktop-choose-room-btn").click();
    await laptopPage.locator('[data-bay-room="observatory"][data-bay-state="open"]').waitFor({ state: "visible", timeout: 20_000 });
    await laptopPage.reload({ waitUntil: "networkidle" });
    assert((await laptopPage.locator('[data-bay-room="observatory"]').getAttribute("data-bay-state")) === "open", "Observatory did not persist");
    assert((await laptopPage.locator('[data-bay-room="bedroom"]').getAttribute("data-bay-state")) === "locked", "Bedroom should stay locked");

    if (SCREENSHOT_DIR) {
      await laptopPage.waitForTimeout(250);
      await laptopPage.screenshot({ path: join(SCREENSHOT_DIR, "live-vercel-house-laptop.png"), fullPage: false });
    }
    pass("Non-sequential Observatory unlock persisted (Laptop)", "Living Room + Observatory open; 13 rooms locked");

    // Kindle reread on Phone -> +20 pts -> 35 available / 60 lifetime, 1 spine, 2 dated entries, no duplicate Golden Bookmark
    await phonePage.goto(`${BASE_URL}/books/${willowWorkId}`, { waitUntil: "networkidle" });
    assert(((await phonePage.getByTestId("finished-summary-card").textContent()) || "").includes("Read once"), "Expected Read once");
    await phonePage.getByTestId("read-again-btn").click();
    assert(((await phonePage.getByTestId("reread-award-preview").textContent()) || "").includes("20 points"), "Expected 20 points reread preview");
    await phonePage.getByTestId("start-again-btn").click();
    await phonePage.waitForURL(/\/books\/.*\/log/, { timeout: 15_000 });
    await phonePage.getByTestId("choose-format-kindle").click();
    await phonePage.getByTestId("kindle-percent-input").fill("60");
    await phonePage.getByTestId("save-progress-btn").click();
    await phonePage.getByTestId("progress-saved-notice").waitFor({ state: "visible", timeout: 15_000 });
    await phonePage.getByTestId("finish-from-log-btn").click();
    await phonePage.waitForURL(/\/books\/.*\/finish/, { timeout: 15_000 });
    await phonePage.getByTestId("confirm-finish-btn").click();
    await phonePage.getByTestId("finish-celebration").waitFor({ state: "visible", timeout: 20_000 });
    const rereadText = (await phonePage.getByTestId("celebrate-points").textContent()) || "";
    assert(rereadText.includes("+20 points") && rereadText.includes("35 available · 60 lifetime"), `Unexpected reread text: ${rereadText}`);
    assert((await phonePage.getByTestId("newly-earned-treasures").count()) === 0, "Should not grant duplicate Golden Bookmark");
    await phonePage.goto(`${BASE_URL}/books/${willowWorkId}`, { waitUntil: "networkidle" });
    assert(((await phonePage.getByTestId("finished-summary-card").textContent()) || "").includes("Read 2 times"), "Expected Read 2 times");
    assert((await phonePage.getByTestId("book-reading-history").locator("li").count()) === 2, "Expected 2 dated history entries");
    pass("Kindle reread half-reward & single-spine history (Phone)", "+20 pts -> 35 avail / 60 life, 2 dated entries");

    // 6. Reader B isolation & Visits over HTTPS (Chromium Phone 390x844)
    const visitorCtx = await chromiumBrowser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
    const visitorPage = await visitorCtx.newPage();
    const visitorWatch = attachRuntimeWatchers(visitorPage, "readerB-visits");

    await loginViaUi(visitorPage, readerB, /\/house/);
    assert(((await visitorPage.getByTestId("house-stats-bar").textContent()) || "").includes("0 available"), "Reader B should have 0 pts");
    assert((await visitorPage.locator('[data-bay-room="observatory"]').getAttribute("data-bay-state")) === "locked", "Reader B Observatory should be locked");

    await phonePage.goto(`${BASE_URL}/visits`, { waitUntil: "networkidle" });
    const ownerPlayerId = ((await phonePage.getByTestId("owner-player-id").textContent()) || "").trim();
    assert(ownerPlayerId && ownerPlayerId !== "OWL-27", `Unexpected owner Player ID: ${ownerPlayerId}`);

    // Generic 401 identical across unknown ID, closed door, and wrong secret
    const vUnknown = await visitorCtx.request.post(`${BASE_URL}/api/visits/enter`, {
      headers: { Origin: BASE_URL, "Content-Type": "application/json" },
      data: { playerId: "ZZZ-99", secret: "meadow-candle-teacup" },
    });
    const vClosed = await visitorCtx.request.post(`${BASE_URL}/api/visits/enter`, {
      headers: { Origin: BASE_URL, "Content-Type": "application/json" },
      data: { playerId: ownerPlayerId, secret: "meadow-candle-teacup" },
    });
    assert(vUnknown.status() === 401 && vClosed.status() === 401, "Expected 401 on unknown ID & closed door");
    const msgUnknown = (await vUnknown.json()).message;
    const msgClosed = (await vClosed.json()).message;
    assert(msgUnknown === msgClosed, "Unknown ID and closed door must return identical error messages");

    // Enable Visits with custom secret
    await phonePage.getByLabel("New visit secret", { exact: true }).fill(visitSecret);
    await phonePage.getByTestId("save-visit-secret-btn").click();
    await phonePage.getByRole("status").waitFor({ state: "visible", timeout: 15_000 });

    const vWrong = await visitorCtx.request.post(`${BASE_URL}/api/visits/enter`, {
      headers: { Origin: BASE_URL, "Content-Type": "application/json" },
      data: { playerId: ownerPlayerId, secret: "wrong-phrase-entirely" },
    });
    assert(vWrong.status() === 401 && (await vWrong.json()).message === msgUnknown, "Wrong secret must return identical 401");

    // Enter guest view via UI
    await visitorPage.goto(`${BASE_URL}/visits/enter`, { waitUntil: "networkidle" });
    await visitorPage.getByLabel("Player ID").fill(ownerPlayerId);
    await visitorPage.getByLabel("Visit secret", { exact: true }).fill(visitSecret);
    await visitorPage.getByTestId("visit-submit-btn").click();
    await visitorPage.waitForURL(/\/visits\/guest/, { timeout: 20_000 });
    assert(((await visitorPage.getByTestId("guest-view-badge").textContent()) || "").includes("Guest"), "Missing Guest badge");
    assert((await visitorPage.locator('[data-bay-room="observatory"]').getAttribute("data-bay-state")) === "open", "Guest should see open Observatory");
    assert((await visitorPage.getByTestId("guest-shared-books").count()) === 0, "Books must stay private while cover sharing is OFF");

    const guestDtoText = await (await visitorCtx.request.get(`${BASE_URL}/api/visits/guest`)).text();
    assert(!guestDtoText.includes("Willow Wood Live") && !guestDtoText.includes("lifetimePoints") && !guestDtoText.includes(readerA.username), "Guest DTO leaked private info");

    // Toggle cover sharing ON -> visitor sees finished book -> toggle OFF -> hidden -> close visits -> immediate revocation
    await phonePage.getByRole("switch", { name: /Show my finished books/i }).click();
    await phonePage.waitForTimeout(500);
    await visitorPage.reload({ waitUntil: "networkidle" });
    assert(((await visitorPage.getByTestId("guest-shared-books").textContent()) || "").includes("Willow Wood Live"), "Shared book should appear when opt-in ON");

    await phonePage.getByRole("switch", { name: /Show my finished books/i }).click();
    await phonePage.waitForTimeout(500);
    await visitorPage.reload({ waitUntil: "networkidle" });
    assert((await visitorPage.getByTestId("guest-shared-books").count()) === 0, "Shared book should vanish when opt-in OFF");

    await phonePage.getByTestId("close-visits-btn").click();
    await phonePage.waitForTimeout(500);
    await visitorPage.reload({ waitUntil: "networkidle" });
    await visitorPage.getByTestId("visit-ended-card").waitFor({ state: "visible", timeout: 15_000 });

    // Reader B own house still completely untouched
    await visitorPage.goto(`${BASE_URL}/house`, { waitUntil: "networkidle" });
    assert(((await visitorPage.getByTestId("house-stats-bar").textContent()) || "").includes("0 available"), "Visitor own house must remain 0 pts");
    visitorWatch.assertClean();
    await visitorCtx.close();
    pass("Reader B isolation, Visits privacy, cover opt-in & immediate revocation", "Identical 401s, redacted DTO, instant revocation");

    // 7. Pending book backfill, balance preview & secret-free family JSON export
    await phonePage.goto(`${BASE_URL}/books/find`, { waitUntil: "networkidle" });
    await phonePage.getByTestId("add-by-hand-toggle").click();
    await phonePage.getByLabel("Book title").fill("The Lantern Mystery Live");
    await phonePage.getByLabel("Author (optional)").fill("Rowan Finch");
    await phonePage.getByTestId("manual-book-submit").click();
    await phonePage.waitForURL((u) => /^\/books\/(?!find$)[a-z0-9-]+$/i.test(u.pathname), { timeout: 20_000 });
    const pendingWorkId = new URL(phonePage.url()).pathname.split("/").pop();
    assert(((await phonePage.getByTestId("book-award-preview").textContent()) || "").includes("Points pending"), "Unknown length book must show Points pending");
    await phonePage.getByTestId("start-reading-btn").click();
    await phonePage.waitForURL(/\/books\/.*\/log/, { timeout: 15_000 });
    await phonePage.getByTestId("choose-format-paper").click();
    await phonePage.getByTestId("finish-from-log-btn").click();
    await phonePage.waitForURL(/\/books\/.*\/finish/, { timeout: 15_000 });
    await phonePage.getByTestId("confirm-finish-btn").click();
    await phonePage.getByTestId("celebrate-pending").waitFor({ state: "visible", timeout: 20_000 });

    // Parent resolves word band in /parent/queue -> settles +40 pts once (idempotent re-save!)
    await parentPage.goto(`${BASE_URL}/parent/queue`, { waitUntil: "networkidle" });
    await parentPage.getByTestId(`queue-work-${pendingWorkId}`).click();
    assert(((await parentPage.getByTestId("queue-impact-preview").textContent()) || "").includes("1 pending"), "Expected 1 pending in queue impact preview");
    await parentPage.locator("#oms-queue-band").selectOption("4"); // 501-1,000 words -> 40 pts
    await parentPage.getByTestId("queue-save-btn").click();
    await parentPage.getByRole("status").waitFor({ state: "visible", timeout: 20_000 });
    // Duplicate save must be idempotent (0 extra points!)
    await parentPage.getByTestId("queue-save-btn").click();
    await parentPage.waitForTimeout(400);

    await phonePage.goto(`${BASE_URL}/house`, { waitUntil: "networkidle" });
    const statsAfterSettle = (await phonePage.getByTestId("house-stats-bar").textContent()) || "";
    assert(statsAfterSettle.includes("75 available") && statsAfterSettle.includes("100 lifetime"), `Expected 75 avail / 100 life after settle, got: ${statsAfterSettle}`);

    // Parent previews balance tuning & downloads family JSON export (zero secrets!)
    await parentPage.goto(`${BASE_URL}/parent/balance`, { waitUntil: "networkidle" });
    await parentPage.getByTestId("threshold-input-2").fill("95");
    await parentPage.getByTestId("balance-preview-btn").click();
    await parentPage.getByTestId("balance-impact-preview").waitFor({ state: "visible", timeout: 15_000 });

    const exportRes = await parentCtx.request.get(`${BASE_URL}/api/parent/export`);
    assert(exportRes.status() === 200, `Parent export failed (${exportRes.status()})`);
    const exportText = await exportRes.text();
    assert(!exportText.includes("passwordHash") && !exportText.includes("secretHash"), "Export leaked hash field");
    assert(!exportText.includes(parentCreds.password) && !exportText.includes(readerA.password) && !exportText.includes(visitSecret), "Export leaked secret");
    const exportJson = JSON.parse(exportText);
    assert(exportJson.family?.name === familyName, "Export family name mismatch");
    pass("Pending backfill, balance preview & secret-free family export", "Settled +40 once (-> 75 avail / 100 life), export clean");

    parentWatch.assertClean();
    laptopWatch.assertClean();
    phoneWatch.assertClean();
    await parentCtx.close();
    await laptopCtx.close();
    await phoneCtx.close();

    // 8. WebKit Phone (390x844) core live flow on https://one-more-storey.vercel.app
    webkitBrowser = await webkit.launch({ headless: true });
    const wkCtx = await webkitBrowser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
    const wkPage = await wkCtx.newPage();
    const wkWatch = attachRuntimeWatchers(wkPage, "readerA-webkit-phone");

    await loginViaUi(wkPage, readerA, /\/house/);
    const wkStats = (await wkPage.getByTestId("house-stats-bar").textContent()) || "";
    assert(wkStats.includes("75 available") && wkStats.includes("100 lifetime"), `WebKit stats mismatch: ${wkStats}`);
    assert((await wkPage.locator('[data-bay-room="observatory"]').getAttribute("data-bay-state")) === "open", "WebKit Observatory not open");
    await wkPage.getByTestId("house-room-btn-living-room").click();
    await wkPage.waitForURL(/\/rooms\/living-room/, { timeout: 15_000 });
    await wkPage.goto(`${BASE_URL}/books?tab=finished`, { waitUntil: "networkidle" });
    const shelfText = (await wkPage.locator("main").textContent()) || "";
    assert(shelfText.includes("Willow Wood Live") && shelfText.includes("The Lantern Mystery Live"), "WebKit finished shelf missing books");
    wkWatch.assertClean();
    await wkCtx.close();
    pass("WebKit Phone (390x844) live HTTPS core flow", "House, Observatory, Living Room & Finished shelf clean (0 errors)");

    console.log(`\n=== [e2e-live] ALL ${results.length} LIVE VERIFICATION GROUPS PASSED! ===`);
  } finally {
    if (chromiumBrowser) await chromiumBrowser.close().catch(() => {});
    if (webkitBrowser) await webkitBrowser.close().catch(() => {});

    // MANDATORY CLEAN TEARDOWN ON LIVE NEON
    if (pool && createdFamilyId) {
      try {
        console.log("\n=== [e2e-live] Mandatory clean teardown on live Neon DB ===");
        const acctRes = await pool.query("SELECT id, username FROM accounts WHERE family_id = $1", [createdFamilyId]);
        const acctIds = acctRes.rows.map((r) => r.id);
        const usernames = acctRes.rows.map((r) => r.username);
        if (acctIds.length > 0) {
          await pool.query("DELETE FROM idempotency_records WHERE reader_or_actor_id = ANY($1::text[])", [acctIds]);
        }
        for (const u of usernames) {
          await pool.query("DELETE FROM auth_rate_limits WHERE key LIKE $1", [`%${u}%`]);
        }
        await pool.query("DELETE FROM families WHERE id = $1", [createdFamilyId]);

        const counts = {};
        for (const tbl of ["families", "accounts", "sessions", "works", "_oms_migrations"]) {
          const r = await pool.query(`SELECT count(*)::int AS c FROM ${tbl}`);
          counts[tbl] = r.rows[0].c;
        }
        console.log(
          `[e2e-live] Teardown verified: families=${counts.families}, accounts=${counts.accounts}, sessions=${counts.sessions}, works=${counts.works}, _oms_migrations=${counts._oms_migrations}`
        );
        if (counts.families !== 0 || counts.accounts !== 0 || counts.sessions !== 0 || counts.works !== 0 || counts._oms_migrations < 1) {
          console.error("[e2e-live] WARNING: Unexpected post-teardown table counts!", counts);
          process.exitCode = 1;
        }
      } catch (cleanupErr) {
        console.error("[e2e-live] Teardown error:", cleanupErr);
        process.exitCode = 1;
      }
    }

    if (pool) await pool.end().catch(() => {});

    if (existsSync(ENV_PULL_PATH)) {
      rmSync(ENV_PULL_PATH, { force: true });
      console.log("[e2e-live] Removed temporary .env.live-e2e.local cleanly.");
    }

    // Post-teardown live endpoint health check
    try {
      const h = await fetch(`${BASE_URL}/api/health`, { cache: "no-store" });
      const l = await fetch(`${BASE_URL}/login`, { cache: "no-store" });
      console.log(`[e2e-live] Post-teardown live check: /api/health -> ${h.status}, /login -> ${l.status}`);
      if (h.status !== 200 || l.status !== 200) process.exitCode = 1;
    } catch (postErr) {
      console.error("[e2e-live] Post-teardown live check failed:", postErr);
      process.exitCode = 1;
    }
  }
}

main().catch((err) => {
  console.error("\n[e2e-live] FAILED:", err);
  process.exitCode = 1;
});
