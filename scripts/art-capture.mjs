#!/usr/bin/env node
/**
 * One More Storey — Deterministic Visual Evidence Capture Pipeline (`npm run art:capture`)
 *
 * Captures all 111 baseline PNGs across 76 targets in `contracts/visuals.json` into
 * `artifacts/oms/captures/<id>--<render>.png`, plus extra trouble cases (`extra--*.png`),
 * using an isolated PGlite database, deterministic seeded synthetic accounts, and the
 * real Next.js application + SVG renderer (never mocks, never reference PNG copies).
 *
 * Options:
 *   --only=id1,id2,...   Capture only the listed target IDs (e.g., Phase 1 early gate)
 *   --skip-extras        Skip extra trouble-case captures outside contracts/visuals.json
 *   --port=3199          Port for the local capture Next.js server (default 3199)
 */
import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const SPRINT_DIR = join(ROOT, "docs", "sprints", "One-More-Storey-Sprint");
const VISUALS_PATH = join(SPRINT_DIR, "contracts", "visuals.json");
const CAPTURES_DIR = join(ROOT, "artifacts", "oms", "captures");
const CAPTURE_DB_REL = ".data/capture-pglite";
const CAPTURE_DB_ABS = join(ROOT, ".data", "capture-pglite");
const IS_WIN = process.platform === "win32";

function parseArgs() {
  const argv = process.argv.slice(2);
  let only = null;
  let skipExtras = false;
  let withExtras = false;
  let port = Number(process.env.OMS_CAPTURE_PORT || "3199");

  for (const arg of argv) {
    if (arg.startsWith("--only=")) {
      only = new Set(
        arg
          .slice("--only=".length)
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      );
    } else if (arg === "--skip-extras") {
      skipExtras = true;
    } else if (arg === "--with-extras") {
      withExtras = true;
    } else if (arg.startsWith("--port=")) {
      port = Number(arg.slice("--port=".length)) || 3199;
    }
  }
  return { only, skipExtras, withExtras, port };
}

function seedCaptureDb() {
  if (existsSync(CAPTURE_DB_ABS)) {
    rmSync(CAPTURE_DB_ABS, { recursive: true, force: true });
  }
  mkdirSync(dirname(CAPTURE_DB_ABS), { recursive: true });

  const seedScriptPath = join(ROOT, ".data", "_capture-seed-runner.ts");
  const tsxCode = [
    `import { createDbConnection, applyMigrations } from '../src/db/index';`,
    `import { seedCaptureDatabase } from '../src/db/seed-capture';`,
    `async function run() {`,
    `  const handle = createDbConnection('pglite://${CAPTURE_DB_REL}');`,
    `  await applyMigrations(handle);`,
    `  const seeded = await seedCaptureDatabase(handle.db);`,
    `  await handle.close();`,
    `  console.log('__SEED_JSON__' + JSON.stringify(seeded));`,
    `}`,
    `run().catch((err) => { console.error(err); process.exit(1); });`,
  ].join("\n");
  writeFileSync(seedScriptPath, tsxCode, "utf8");

  const tsxBin = IS_WIN
    ? join(ROOT, "node_modules", ".bin", "tsx.cmd")
    : join(ROOT, "node_modules", ".bin", "tsx");
  const cmd = IS_WIN ? "cmd.exe" : tsxBin;
  const cmdArgs = IS_WIN ? ["/d", "/s", "/c", tsxBin, seedScriptPath] : [seedScriptPath];

  let res;
  try {
    res = spawnSync(cmd, cmdArgs, {
      cwd: ROOT,
      encoding: "utf8",
      env: {
        ...process.env,
        NODE_ENV: "development",
        DATABASE_URL: `pglite://${CAPTURE_DB_REL}`,
      },
    });
  } finally {
    rmSync(seedScriptPath, { force: true });
  }

  if (res.status !== 0) {
    console.error("[art:capture] Failed to seed isolated capture DB:");
    console.error(res.stdout);
    console.error(res.stderr);
    process.exit(1);
  }

  const markerLine = (res.stdout || "")
    .split(/\r?\n/)
    .find((line) => line.startsWith("__SEED_JSON__"));
  if (!markerLine) {
    console.error("[art:capture] Missing seed JSON marker in stdout.");
    console.error(res.stdout);
    process.exit(1);
  }
  return JSON.parse(markerLine.slice("__SEED_JSON__".length));
}

async function waitForHealth(baseUrl, timeoutMs = 90_000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${baseUrl}/api/health`, { cache: "no-store" });
      if (res.ok) return;
    } catch {
      // Server still booting
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`Capture server did not become healthy at ${baseUrl}/api/health within ${timeoutMs}ms`);
}

function startCaptureServer(port) {
  const baseUrl = `http://127.0.0.1:${port}`;
  const nextBin = IS_WIN
    ? join(ROOT, "node_modules", ".bin", "next.cmd")
    : join(ROOT, "node_modules", ".bin", "next");

  const cmd = IS_WIN ? "cmd.exe" : nextBin;
  const cmdArgs = IS_WIN
    ? ["/d", "/s", "/c", nextBin, "dev", "-H", "127.0.0.1", "-p", String(port)]
    : ["dev", "-H", "127.0.0.1", "-p", String(port)];

  const child = spawn(cmd, cmdArgs, {
    cwd: ROOT,
    stdio: ["ignore", "pipe", "pipe"],
    env: {
      ...process.env,
      NODE_ENV: "development",
      DATABASE_URL: `pglite://${CAPTURE_DB_REL}`,
      APP_ORIGIN: baseUrl,
      OMS_COOKIE_SECURE: "false",
      OMS_CAPTURE_MODE: "1",
      OMS_TEST_CATALOGUE: "1",
      OMS_TEST_CATALOGUE_ONLY: "1",
      OMS_ALLOW_TEST_FIXTURES: "1",
    },
  });

  let logs = "";
  child.stdout?.on("data", (chunk) => {
    logs += chunk.toString();
    if (logs.length > 8000) logs = logs.slice(-8000);
  });
  child.stderr?.on("data", (chunk) => {
    logs += chunk.toString();
    if (logs.length > 8000) logs = logs.slice(-8000);
  });

  const stop = async () => {
    if (child.killed || child.exitCode !== null) return;
    if (IS_WIN && child.pid) {
      spawnSync("taskkill", ["/PID", String(child.pid), "/T", "/F"], { stdio: "ignore" });
    } else {
      child.kill("SIGTERM");
    }
  };

  return { baseUrl, child, stop, getLogs: () => logs };
}

async function stabilizePage(page) {
  // Hide Next.js development indicator overlay so it never leaks into evidence PNGs
  await page
    .addStyleTag({
      content: `
        nextjs-portal,
        #__next-build-indicator,
        [data-nextjs-toast],
        [data-nextjs-dialog-overlay],
        [data-next-badge-root] {
          display: none !important;
          visibility: hidden !important;
          opacity: 0 !important;
        }
      `,
    })
    .catch(() => {});
  await page
    .evaluate(() => {
      document.querySelectorAll("nextjs-portal").forEach((el) => el.remove());
    })
    .catch(() => {});

  await page.evaluate(async () => {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
  });
  // Wait for any loading parchment placeholders to disappear
  await page
    .waitForFunction(
      () => !document.body.innerText.includes("Opening ") && !document.body.innerText.includes("Preparing ") && !document.body.innerText.includes("Stepping inside") && !document.body.innerText.includes("Looking into"),
      null,
      { timeout: 15_000 }
    )
    .catch(() => {});
  // Wait for images to finish decoding
  await page
    .evaluate(async () => {
      const imgs = Array.from(document.querySelectorAll("img"));
      await Promise.all(
        imgs.map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise((resolve) => {
                img.addEventListener("load", resolve, { once: true });
                img.addEventListener("error", resolve, { once: true });
              })
        )
      );
    })
    .catch(() => {});
  await page.waitForTimeout(250);
}

async function loginAs(context, baseUrl, account) {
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
    const body = await res.text();
    throw new Error(`Login failed for ${account.username} (${res.status()}): ${body}`);
  }
}

async function createSessionContext(browser, baseUrl, viewport, account) {
  const context = await browser.newContext({
    viewport: { width: viewport[0], height: viewport[1] },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  if (account) {
    await loginAs(context, baseUrl, account);
  }
  return context;
}

async function captureElement(browser, baseUrl, targetId, viewport, outPath) {
  const context = await createSessionContext(browser, baseUrl, viewport, null);
  const page = await context.newPage();
  const pageErrors = [];
  page.on("pageerror", (err) => pageErrors.push(err.message));

  try {
    await page.goto(`${baseUrl}/capture/${encodeURIComponent(targetId)}`, {
      waitUntil: "networkidle",
      timeout: 30_000,
    });
    const root = page.locator(`[data-capture-root="${targetId}"]`);
    await root.waitFor({ state: "visible", timeout: 15_000 });
    await stabilizePage(page);
    await root.screenshot({ path: outPath });
    if (pageErrors.length > 0) {
      throw new Error(`Page errors on /capture/${targetId}: ${pageErrors.join("; ")}`);
    }
  } finally {
    await context.close();
  }
}

async function captureScreenRoute(browser, baseUrl, viewport, account, routePath, outPath, afterGoto) {
  const context = await createSessionContext(browser, baseUrl, viewport, account);
  const page = await context.newPage();
  const pageErrors = [];
  page.on("pageerror", (err) => pageErrors.push(err.message));

  try {
    await page.goto(`${baseUrl}${routePath}`, {
      waitUntil: "networkidle",
      timeout: 30_000,
    });
    await stabilizePage(page);
    if (afterGoto) {
      await afterGoto(page, context);
      await stabilizePage(page);
    }
    if (viewport[0] <= 480) {
      // On tall mobile pages, scrolling to bottom before fullPage screenshot lets
      // `position: sticky; bottom: 0` (.oms-bottom-nav) paint at the document foot
      // instead of mid-page at y=844px while static .oms-mobile-header stays at y=0.
      await page.evaluate(() => {
        window.scrollTo(0, document.documentElement.scrollHeight);
      });
      await page.waitForTimeout(120);
    }
    await page.screenshot({ path: outPath, fullPage: true });
    if (pageErrors.length > 0) {
      throw new Error(`Page errors on ${routePath}: ${pageErrors.join("; ")}`);
    }
  } finally {
    await context.close();
  }
}

async function main() {
  const { only, skipExtras, withExtras, port } = parseArgs();
  mkdirSync(CAPTURES_DIR, { recursive: true });

  const visuals = JSON.parse(readFileSync(VISUALS_PATH, "utf8"));
  const viewports = visuals.viewports;
  const targets = visuals.targets.filter((t) => !only || only.has(t.id));

  console.log(`[art:capture] Preparing isolated DB (${CAPTURE_DB_REL}) for ${targets.length} target(s)...`);
  const needsDb = targets.some((t) => t.kind === "screen" || t.kind === "additional") || ((!only || withExtras) && !skipExtras);
  const seeded = needsDb ? seedCaptureDb() : null;

  const server = startCaptureServer(port);
  let browser;
  let capturedCount = 0;

  try {
    console.log(`[art:capture] Waiting for local Next.js server at ${server.baseUrl}...`);
    await waitForHealth(server.baseUrl);
    console.log("[art:capture] Server healthy. Launching Playwright Chromium...");

    browser = await chromium.launch({ headless: true });

    // Order screen targets so stateful purchases (rug-saved) happen AFTER preview shots (edit-slots, rug-preview, desktop-decorate)
    const orderedTargets = [
      ...targets.filter((t) => t.id !== "rug-saved"),
      ...targets.filter((t) => t.id === "rug-saved"),
    ];

    for (const target of orderedTargets) {
      for (const renderName of target.render) {
        const viewport = viewports[renderName];
        if (!viewport) {
          throw new Error(`Unknown render viewport "${renderName}" for ${target.id}`);
        }
        const filename = `${target.id}--${renderName}.png`;
        const outPath = join(CAPTURES_DIR, filename);

        if (target.kind === "house" || target.kind === "room" || target.kind === "items") {
          await captureElement(browser, server.baseUrl, target.id, viewport, outPath);
          capturedCount++;
          console.log(`  [ok] ${filename}`);
          continue;
        }

        // Real app screen captures using deterministic seeded accounts
        const s = seeded;
        switch (target.id) {
          case "sign-in":
            await captureScreenRoute(browser, server.baseUrl, viewport, null, "/login", outPath);
            break;
          case "cutaway":
            await captureScreenRoute(browser, server.baseUrl, viewport, s.completeHouseReader, "/house", outPath);
            break;
          case "living-room-focus":
            await captureScreenRoute(browser, server.baseUrl, viewport, s.decoratedReader, "/rooms/living-room", outPath);
            break;
          case "bookshelf":
            await captureScreenRoute(browser, server.baseUrl, viewport, s.activeReader, "/books?tab=reading", outPath);
            break;
          case "find-book":
            await captureScreenRoute(browser, server.baseUrl, viewport, s.activeReader, "/books/find?q=Willow", outPath, async (page) => {
              await page.locator('[data-testid="search-results-list"]').waitFor({ state: "visible", timeout: 15_000 });
            });
            break;
          case "book-detail":
            await captureScreenRoute(browser, server.baseUrl, viewport, s.freshReader, `/books/${s.works.willowWoodId}`, outPath);
            break;
          case "choose-format":
            await captureScreenRoute(browser, server.baseUrl, viewport, s.freshReader, `/books/${s.works.willowWoodId}/log?format=choose`, outPath);
            break;
          case "log-paper":
            await captureScreenRoute(browser, server.baseUrl, viewport, s.activeReader, `/books/${s.works.willowWoodId}/log?format=paper`, outPath);
            break;
          case "log-kindle":
            await captureScreenRoute(browser, server.baseUrl, viewport, s.kindleReader ?? s.activeReader, `/books/${s.works.willowWoodId}/log?format=kindle`, outPath);
            break;
          case "finish-ready":
            await captureScreenRoute(browser, server.baseUrl, viewport, s.readyToFinishReader ?? s.activeReader, `/books/${s.works.willowWoodId}/finish`, outPath);
            break;
          case "finish-celebrate":
            await captureScreenRoute(browser, server.baseUrl, viewport, s.celebratedReader, `/books/${s.works.willowWoodId}/finish?step=celebrate`, outPath);
            break;
          case "choose-room":
            await captureScreenRoute(browser, server.baseUrl, viewport, s.celebratedReader, `/books/${s.works.willowWoodId}/finish?step=choose`, outPath);
            break;
          case "work-history":
            await captureScreenRoute(browser, server.baseUrl, viewport, s.celebratedReader, `/books/${s.works.willowWoodId}`, outPath);
            break;
          case "reread-start":
            await captureScreenRoute(browser, server.baseUrl, viewport, s.celebratedReader, `/books/${s.works.willowWoodId}?reread=1`, outPath);
            break;
          case "reread-progress":
            await captureScreenRoute(browser, server.baseUrl, viewport, s.decoratedReader, `/books/${s.works.willowWoodId}/log?format=kindle`, outPath);
            break;
          case "edit-slots":
            await captureScreenRoute(browser, server.baseUrl, viewport, s.celebratedReader, "/rooms/living-room/decorate?slot=rug", outPath);
            break;
          case "rug-preview":
            await captureScreenRoute(
              browser,
              server.baseUrl,
              viewport,
              s.celebratedReader,
              "/rooms/living-room/decorate?slot=rug&preview=living-room-rug-a",
              outPath
            );
            break;
          case "desktop-decorate":
            await captureScreenRoute(
              browser,
              server.baseUrl,
              viewport,
              s.celebratedReader,
              "/rooms/living-room/decorate?slot=rug&preview=living-room-rug-a",
              outPath
            );
            break;
          case "rug-saved":
            await captureScreenRoute(
              browser,
              server.baseUrl,
              viewport,
              s.celebratedReader,
              "/rooms/living-room/decorate?slot=rug&preview=living-room-rug-a",
              outPath,
              async (page) => {
                const btn = page.locator('[data-testid="decorate-commit-btn"]');
                await btn.waitFor({ state: "visible", timeout: 10_000 });
                await btn.click();
                await page.locator('[data-testid="decorate-saved-badge"]').waitFor({ state: "visible", timeout: 15_000 });
              }
            );
            break;
          case "treasures":
            await captureScreenRoute(browser, server.baseUrl, viewport, s.celebratedReader, "/treasures", outPath);
            break;
          case "treasure-detail":
            await captureScreenRoute(browser, server.baseUrl, viewport, s.celebratedReader, "/treasures/golden-bookmark", outPath);
            break;
          case "treasure-equipped":
            await captureScreenRoute(browser, server.baseUrl, viewport, s.celebratedReader, "/treasures/golden-bookmark?placed=1", outPath);
            break;
          case "visit-settings":
            await captureScreenRoute(browser, server.baseUrl, viewport, s.hostReader, "/visits", outPath);
            break;
          case "visit-enter":
            await captureScreenRoute(browser, server.baseUrl, viewport, s.freshReader, "/visits/enter", outPath);
            break;
          case "visit-guest":
            await captureScreenRoute(browser, server.baseUrl, viewport, s.freshReader, "/visits/enter", outPath, async (page, context) => {
              const enterRes = await context.request.post(`${server.baseUrl}/api/visits/enter`, {
                headers: {
                  Origin: server.baseUrl,
                  "Content-Type": "application/json",
                },
                data: {
                  playerId: s.hostReader.playerId,
                  secret: s.hostVisitSecret,
                },
              });
              if (!enterRes.ok()) {
                throw new Error(`Guest enter failed (${enterRes.status()}): ${await enterRes.text()}`);
              }
              const guestJson = await enterRes.json();
              const openRooms = guestJson?.guest?.openRoomIds ?? [];
              const targetRoom = openRooms.includes("enchanted-library") ? "enchanted-library" : "living-room";
              await page.goto(`${server.baseUrl}/visits/guest/${targetRoom}`, {
                waitUntil: "networkidle",
                timeout: 30_000,
              });
              await page.locator('[data-testid="visit-guest-room"]').waitFor({ state: "visible", timeout: 15_000 });
            });
            break;
          case "desktop-choose":
            await captureScreenRoute(browser, server.baseUrl, viewport, s.multiKeyReader, "/house?choose=1", outPath);
            break;
          case "parent-readers":
            await captureScreenRoute(browser, server.baseUrl, viewport, s.parent, "/parent/readers", outPath);
            break;
          case "parent-queue":
            await captureScreenRoute(browser, server.baseUrl, viewport, s.parent, "/parent/queue", outPath);
            break;
          case "parent-balance":
            await captureScreenRoute(browser, server.baseUrl, viewport, s.parent, "/parent/balance", outPath);
            break;
          default:
            throw new Error(`No capture handler mapped for target "${target.id}"`);
        }

        capturedCount++;
        console.log(`  [ok] ${filename}`);
      }
    }

    // Extra trouble-case captures (outside contracts/visuals.json)
    if ((!only || withExtras) && !skipExtras && seeded) {
      console.log("[art:capture] Capturing extra trouble cases...");
      const extras = [
        { target: "living-room-empty-shelf", vp: viewports.phone, file: "extra--living-room-empty-shelf--phone.png" },
        { target: "living-room-full-shelf", vp: viewports.phone, file: "extra--living-room-full-shelf--phone.png" },
        { target: "living-room-mixed", vp: viewports.laptop, file: "extra--mixed-storey1-living-room--laptop.png" },
        { target: "bedroom-mixed", vp: viewports.laptop, file: "extra--mixed-storey2-bedroom--laptop.png" },
        { target: "art-studio-mixed", vp: viewports.laptop, file: "extra--mixed-storey3-art-studio--laptop.png" },
        { target: "secret-garden-mixed", vp: viewports.laptop, file: "extra--mixed-storey4-secret-garden--laptop.png" },
        { target: "rooftop-garden-mixed", vp: viewports.laptop, file: "extra--mixed-storey5-rooftop-garden--laptop.png" },
      ];
      for (const ex of extras) {
        await captureElement(browser, server.baseUrl, ex.target, ex.vp, join(CAPTURES_DIR, ex.file));
        console.log(`  [extra] ${ex.file}`);
      }

      // Pending status on unknown-length book
      await captureScreenRoute(
        browser,
        server.baseUrl,
        viewports.phone,
        seeded.activeReader,
        `/books/${seeded.works.unknownLengthId}`,
        join(CAPTURES_DIR, "extra--pending-status--phone.png")
      );
      console.log("  [extra] extra--pending-status--phone.png");

      // Lost connection ("Still to save" banner)
      await captureScreenRoute(
        browser,
        server.baseUrl,
        viewports.phone,
        seeded.activeReader,
        `/books/${seeded.works.willowWoodId}/log?format=paper`,
        join(CAPTURES_DIR, "extra--still-to-save--phone.png"),
        async (page) => {
          await page.route("**/api/reading/progress", (route) => route.abort("failed"));
          await page.locator('[data-testid="save-progress-btn"]').click();
          await page.locator('[data-testid="still-to-save-banner"]').waitFor({ state: "visible", timeout: 10_000 });
        }
      );
      console.log("  [extra] extra--still-to-save--phone.png");

      // Revoked guest access
      await captureScreenRoute(
        browser,
        server.baseUrl,
        viewports.phone,
        seeded.freshReader,
        "/visits/enter",
        join(CAPTURES_DIR, "extra--revoked-guest--phone.png"),
        async (page, visitorCtx) => {
          const enterRes = await visitorCtx.request.post(`${server.baseUrl}/api/visits/enter`, {
            headers: { Origin: server.baseUrl, "Content-Type": "application/json" },
            data: { playerId: seeded.hostReader.playerId, secret: seeded.hostVisitSecret },
          });
          if (!enterRes.ok()) throw new Error("Failed to open guest session for revocation capture");
          await page.goto(`${server.baseUrl}/visits/guest`, { waitUntil: "networkidle" });
          await page.locator('[data-testid="visit-guest-house"]').waitFor({ state: "visible", timeout: 10_000 });

          // Host closes visits in separate session
          const hostCtx = await createSessionContext(browser, server.baseUrl, viewports.phone, seeded.hostReader);
          try {
            const closeRes = await hostCtx.request.patch(`${server.baseUrl}/api/visits/settings`, {
              headers: { Origin: server.baseUrl, "Content-Type": "application/json" },
              data: { closeVisits: true, enabled: false },
            });
            if (!closeRes.ok()) throw new Error("Failed to close host visits");
          } finally {
            await hostCtx.close();
          }

          // Reload guest page -> immediate revocation screen
          await page.reload({ waitUntil: "networkidle" });
          await page.locator('[data-testid="visit-ended-card"]').waitFor({ state: "visible", timeout: 10_000 });
        }
      );
      console.log("  [extra] extra--revoked-guest--phone.png");
    }

    console.log(`[art:capture] Complete: ${capturedCount} contract PNG capture(s) written to artifacts/oms/captures/.`);
  } catch (err) {
    console.error("[art:capture] FAILED:", err);
    console.error("[art:capture] Recent server logs:\n" + server.getLogs());
    process.exitCode = 1;
  } finally {
    if (browser) await browser.close();
    await server.stop();
  }
}

main();
