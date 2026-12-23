#!/usr/bin/env node
/**
 * One More Storey — Automated Release Verification Pipeline (`npm run verify`)
 *
 * Runs the complete non-interactive release verification sequence:
 *   1. TypeScript strict check (`npm run typecheck`)
 *   2. ESLint (`npm run lint`)
 *   3. Domain & unit tests (`npm test`)
 *   4. Integration tests against isolated DB (`npm run test:integration`)
 *   5. Artwork XML/contract validation (`npm run art:check`)
 *   6. Standalone SVG export (`npm run art:export`)
 *   7. Production Next.js build (`npm run build`)
 *   8. Clean-bundle & public artefact leakage audit (`.next/` and `public/`)
 *   9. End-to-end Playwright suite (`npm run test:e2e`)
 *
 * Deliberate visual sign-off (`review.mjs --final`) remains a separate human/vision gate.
 */
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const IS_WIN = process.platform === "win32";
const args = new Set(process.argv.slice(2));
const SKIP_E2E = args.has("--skip-e2e");
const SKIP_BUILD = args.has("--skip-build");

function formatMs(ms) {
  return ms < 1000 ? `${ms}ms` : `${(ms / 1000).toFixed(2)}s`;
}

function runNpmScript(label, scriptName, extraArgs = []) {
  const start = Date.now();
  console.log(`\n=== [verify] ${label} (npm run ${scriptName}) ===`);
  const cmd = IS_WIN ? "cmd.exe" : "npm";
  const cmdArgs = IS_WIN
    ? ["/d", "/s", "/c", "npm", "run", scriptName, ...extraArgs]
    : ["run", scriptName, ...extraArgs];

  const result = spawnSync(cmd, cmdArgs, {
    cwd: ROOT,
    stdio: "inherit",
    env: {
      ...process.env,
      CI: process.env.CI || "1",
    },
  });

  const elapsed = Date.now() - start;
  const ok = result.status === 0 && !result.error;
  if (!ok) {
    console.error(
      `[verify] FAILED: ${label} (exit=${result.status ?? "err"}, ${formatMs(elapsed)})`
    );
    if (result.error) {
      console.error(result.error);
    }
  } else {
    console.log(`[verify] PASSED: ${label} (${formatMs(elapsed)})`);
  }
  return { label, ok, elapsed, status: result.status ?? 1 };
}

function walkFiles(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, out);
    } else if (entry.isFile()) {
      out.push(full);
    }
  }
  return out;
}

/**
 * Audits `.next/` and `public/` to guarantee zero leakage of:
 *  - sprint directory / reference boards / concept PDFs
 *  - test fixture credentials / capture seeders in client bundles
 *  - server-only secret names/values in client chunks
 *  - raster concept PNGs shipped as runtime assets
 */
function auditCleanBuild() {
  const start = Date.now();
  console.log("\n=== [verify] Clean-bundle & static output audit ===");
  const findings = [];

  const nextDir = join(ROOT, ".next");
  const nextStaticDir = join(nextDir, "static");
  const publicDir = join(ROOT, "public");

  if (!existsSync(nextDir)) {
    findings.push("Missing .next build output directory.");
  }

  const forbiddenFilenames = [
    "One-More-Storey.png",
    "01-Living-Room.png",
    "02-Enchanted-Library.png",
    "03-Reading-Room.png",
    "04-Bedroom.png",
    "05-Cloud-Bedroom.png",
    "06-Dream-Bedroom.png",
    "07-Kitchen.png",
    "08-Potion-Kitchen.png",
    "09-Art-Studio.png",
    "10-Playroom.png",
    "11-Secret-Garden.png",
    "12-Music-Room.png",
    "13-Conservatory.png",
    "14-Observatory.png",
    "15-Rooftop-Garden.png",
    "01-Welcome-Home.png",
    "02-My-Books.png",
    "03-Finishing-a-Book.png",
    "04-Decorating.png",
    "05-House-Visits.png",
    "06-Treasures.png",
    "07-House-on-a-laptop.png",
    "08-Decorating-on-a-laptop.png",
    "09-Reading-Again.png",
    "10-Reading-Log.png",
  ];

  // Check filenames across .next and public
  const allOutputFiles = [...walkFiles(nextDir), ...walkFiles(publicDir)];
  for (const file of allOutputFiles) {
    const rel = relative(ROOT, file).replace(/\\/g, "/");
    const lower = rel.toLowerCase();

    if (lower.includes("one-more-storey-sprint") || lower.includes("docs/sprints")) {
      findings.push(`Sprint path leaked into output: ${rel}`);
    }
    if (lower.endsWith(".pdf")) {
      findings.push(`Design PDF leaked into output: ${rel}`);
    }
    for (const forbidden of forbiddenFilenames) {
      if (rel.endsWith("/" + forbidden) || rel === forbidden) {
        findings.push(`Concept board PNG leaked into output: ${rel}`);
      }
    }
  }

  // Scan client JS/CSS bundles in .next/static for secrets, sprint paths, and test fixtures
  const clientForbiddenPatterns = [
    { label: "sprint directory reference", regex: /One-More-Storey-Sprint|docs\/sprints/i },
    { label: "concept board path", regex: /design\/Rooms\/\d+-|design\/Views\/\d+-|design\/House\/One-More-Storey/i },
    { label: "test fixture password", regex: /MapleParent-TestPass|PipReader-TestPass|WrenReader-TestPass|CapturePass-/ },
    { label: "capture seeder symbol", regex: /seedCaptureDatabase|seedSyntheticFamily|seedCompleteHouseReader/ },
    { label: "server-only DB driver in client bundle", regex: /@electric-sql\/pglite|DATABASE_URL|DIRECT_DATABASE_URL/ },
    { label: "server-only secret env in client bundle", regex: /SESSION_SECRET|GOOGLE_BOOKS_API_KEY/ },
    { label: "test fixture flag in client bundle", regex: /OMS_ALLOW_TEST_FIXTURES|OMS_ALLOW_PGLITE_IN_PROD/ },
  ];

  const textExts = new Set([".js", ".mjs", ".cjs", ".css", ".html", ".json", ".txt"]);
  const staticFiles = walkFiles(nextStaticDir);
  let scannedClientFiles = 0;

  for (const file of staticFiles) {
    if (!textExts.has(extname(file).toLowerCase())) continue;
    const stats = statSync(file);
    if (stats.size > 15 * 1024 * 1024) continue;
    const content = readFileSync(file, "utf8");
    scannedClientFiles++;
    const rel = relative(ROOT, file).replace(/\\/g, "/");
    for (const pat of clientForbiddenPatterns) {
      if (pat.regex.test(content)) {
        findings.push(`Client bundle leak (${pat.label}) in ${rel}`);
      }
    }
  }

  // Scan server output in .next/server for sprint paths or hardcoded test credentials
  const serverForbiddenPatterns = [
    { label: "sprint directory reference", regex: /One-More-Storey-Sprint|docs\/sprints/i },
    { label: "test fixture password", regex: /MapleParent-TestPass|PipReader-TestPass|WrenReader-TestPass|CapturePass-/ },
  ];
  const serverFiles = walkFiles(join(nextDir, "server"));
  let scannedServerFiles = 0;
  for (const file of serverFiles) {
    if (!textExts.has(extname(file).toLowerCase())) continue;
    const stats = statSync(file);
    if (stats.size > 15 * 1024 * 1024) continue;
    const content = readFileSync(file, "utf8");
    scannedServerFiles++;
    const rel = relative(ROOT, file).replace(/\\/g, "/");
    for (const pat of serverForbiddenPatterns) {
      if (pat.regex.test(content)) {
        findings.push(`Server bundle leak (${pat.label}) in ${rel}`);
      }
    }
  }

  const elapsed = Date.now() - start;
  const ok = findings.length === 0;
  if (ok) {
    console.log(
      `[verify] PASSED: Clean-bundle audit (scanned ${scannedClientFiles} client files, ${scannedServerFiles} server files, 0 leaks, ${formatMs(elapsed)})`
    );
  } else {
    console.error(`[verify] FAILED: Clean-bundle audit (${findings.length} finding(s)):`);
    for (const f of findings) {
      console.error(`  - ${f}`);
    }
  }
  return { label: "Clean-bundle audit", ok, elapsed, status: ok ? 0 : 1 };
}

function main() {
  const totalStart = Date.now();
  const results = [];

  const steps = [
    () => runNpmScript("Typecheck", "typecheck"),
    () => runNpmScript("Lint", "lint"),
    () => runNpmScript("Unit & domain tests", "test"),
    () => runNpmScript("Integration tests", "test:integration"),
    () => runNpmScript("Artwork validation", "art:check"),
    () => runNpmScript("Artwork SVG export", "art:export"),
  ];

  if (!SKIP_BUILD) {
    steps.push(() => runNpmScript("Production build", "build"));
    steps.push(() => auditCleanBuild());
  }

  if (!SKIP_E2E) {
    steps.push(() => runNpmScript("End-to-end Playwright tests", "test:e2e"));
  }

  let failed = false;
  for (const step of steps) {
    const res = step();
    results.push(res);
    if (!res.ok) {
      failed = true;
      break;
    }
  }

  console.log("\n=== [verify] Summary ===");
  for (const r of results) {
    console.log(`  ${r.ok ? "PASS" : "FAIL"}  ${r.label} (${formatMs(r.elapsed)})`);
  }
  console.log(`Total elapsed: ${formatMs(Date.now() - totalStart)}`);

  if (failed) {
    console.error("[verify] Release verification FAILED.");
    process.exit(1);
  }
  console.log("[verify] All automated release checks PASSED.");
  console.log(
    "[verify] Reminder: visual sign-off is separate — run `node .\\docs\\sprints\\One-More-Storey-Sprint\\tools\\review.mjs --final` after inspecting all captures."
  );
}

main();
