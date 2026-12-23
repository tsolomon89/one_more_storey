# One More Storey — Implementation Status

- **Date:** 2026-12-23
- **Current Phase:** **Phase 5 COMPLETE — Deployed Live on Vercel + Neon PostgreSQL & Verified (15/15 Live E2E)**
- **Next Exact Action:** Run `npm run parent:create` against Production Neon for the real family account and test iPhone Safari / Add to Home Screen on a physical iPhone (`https://one-more-storey.vercel.app`).

## Environment & Tooling Record

- **OS:** Windows (PowerShell 5.1 — `;` command chaining only)
- **Node.js / npm:** v24.9.0 / 11.6.0 (`package-lock.json` committed, 567 packages installed)
- **Sprint Integrity:** `node .\docs\sprints\One-More-Storey-Sprint\tools\bootstrap.mjs --check` -> **PASS** (60 sprint inputs verified unmodified: 15 rooms, 30 looks, 155 named SVG exports, 76 visual checks; `AGENTS.md` and `GEMINI.md` installed at repository root).
- **Git & Remote:** Initialized on `main` and pushed to `https://github.com/tsolomon89/one_more_storey.git` (Vercel Git-linked production auto-deploy active).
- **Live Hosting & Managed Database:**
  - **Vercel Project:** `timothy-solomons-projects/one-more-storey` -> **`https://one-more-storey.vercel.app`** (region `iad1`, `1.56 MB` serverless functions, `0` `@electric-sql/pglite` NFT trace matches).
  - **Neon PostgreSQL:** Dedicated `one-more-storey-db` (`store_QaIGoR9iABWKMB3P`, region `iad1`) connected exclusively to `one-more-storey` (`Production`, `Preview`, `Development`); **20/20 tables** (`19` schema tables + `_oms_migrations`) migrated via `npm run db:migrate` (`0001_initial.sql`).
  - **Local Dev & Test Adapter:** File-backed `@electric-sql/pglite` at `.data/oms-pglite` (lazy-loaded only in non-production) and isolated `:memory:` DBs for parallel tests; `docker-compose.yml` also supports local PostgreSQL 16. Production fail-closed guard verified.
- **Playwright Engines Verified on Windows:** Chromium (`161.0.8219.4`, v1260) and WebKit (`27.2`, v2413) both passed full E2E runs (`chromium-phone` 4/4, `chromium-laptop` 4/4, `webkit-phone` 4/4) with zero uncaught console or page errors.

## Architecture & Artwork Summary

- **Application (`docs/implementation/ARCHITECTURE.md`, `docs/implementation/GAMEPLAY.md`):** Next.js 15.5.31 App Router + React 19 + TypeScript 5.8 strict mode (57 built routes), 19-table PostgreSQL schema (`src/db/schema.ts`, `src/db/migrations/0001_initial.sql`), serialized transactional services with idempotency & conflict detection, scrypt auth + HMAC-SHA256 server sessions + CSRF/Origin checks + DB-backed rate limits + redacted read-only guest visit grants.
- **Artwork & Catalogue (`docs/implementation/ART-PIPELINE.md`):** **318** pure-vector editable SVGs (**155/155** required contract IDs + **163** supporting/shop/UI SVGs; 0 rasters, 0 scripts, 0 external URLs, 0 `sourcePlate` sprint strings in runtime bundles), **239** equippable catalogue items covering 100% of all 10 shop categories × 3 price tiers and all 10 design collections. Developed using the hybrid Nano Banana (`image-generator`) hero study + direct multimodal concept-plate-to-SVG reconstruction loop.

## Phase Checklist

- [x] **Phase 0 — Platform & Infrastructure:** Bootstrap `AGENTS.md` & `GEMINI.md`, root package & lockfile, configs, `src/config/balance.ts`, 19-table schema & idempotent migrations, `scripts/parent-create.mjs`, `src/server/auth/*`, Playwright Chromium + WebKit.
- [x] **Phase 1 — Vertical Slice & Early Visual Gate:** Living Room A/B + 6-item strip + `house-new`, Willow Wood search/manual, paper/Kindle progress, 40-pt finish, live shelf, 25-pt Meadow rug purchase, non-sequential Observatory unlock, reread halving, and Round 1 visual fixes.
- [x] **Phase 2 — Full Backend Domain & Integration Tests:** Pure domain engine (`92/92` unit tests covering every row of `contracts/examples.json`), catalogue discovery with cover host allowlist, all `/api/**` endpoints, and `12/12` integration tests (concurrency races, idempotency, stale quote/revision, pending backfill, guest revocation, 100-book shelf, parent tuning/merge/export).
- [x] **Phase 3 — All 15 Rooms, 30 Looks, 318 SVGs & Storybook UI:** All 15 room modules wired in `src/artwork/registry.ts` & `src/artwork/catalogue.ts`, `RoomScene` / `HouseCutaway` / `LivingRoomShelf` / `ItemStrip` / `SvgAssetView` renderer, and all illustrated reader, guest, and parent routes.
- [x] **Phase 4 — Visits, 8 Treasures, Parent Admin, Responsive PWA & Error Recovery:** Owner-controlled revocable visits, all 8 treasures with qualified Known words, full parent console (`/parent/readers`, `/parent/queue`, `/parent/balance`), PWA manifest & PNG icons, safe-area insets, keyboard accessibility, reduced motion, and `"Still to save"` offline/error recovery.
- [x] **Phase 5 — Independent QA, Visual Comparison, Repair Loop & Clean-Room Delivery:** 18 visual/functional/clean-bundle defects resolved across Rounds 1–4, `review.mjs --final` PASS (`111/111` PNGs, `318/318` SVGs, `0` issues), `npm run verify` PASS (exit 0), and isolated clean-room build & restart persistence check PASS (exit 0).

## Room-by-Room Progress (15 / 15 Complete & Visually Verified)

| Storey | Left (Traditional) | Centre (Magical) | Right (Creative) |
| --- | --- | --- | --- |
| 5 | Conservatory: **COMPLETE & visually verified** (Look A/B + strip) | Observatory: **COMPLETE & visually verified** (Look A/B + strip) | Rooftop Garden: **COMPLETE & visually verified** (Look A/B + strip) |
| 4 | Playroom: **COMPLETE & visually verified** (Look A/B + strip) | Secret Garden: **COMPLETE & visually verified** (Look A/B + strip) | Music Room: **COMPLETE & visually verified** (Look A/B + strip) |
| 3 | Kitchen: **COMPLETE & visually verified** (Look A/B + strip) | Potion Kitchen: **COMPLETE & visually verified** (Look A/B + strip) | Art Studio: **COMPLETE & visually verified** (Look A/B + strip) |
| 2 | Bedroom: **COMPLETE & visually verified** (Look A/B + strip) | Cloud Bedroom: **COMPLETE & visually verified** (Look A/B + strip) | Dream Bedroom: **COMPLETE & visually verified** (Look A/B + strip) |
| 1 | Living Room: **COMPLETE & visually verified** (Look A/B + strip) | Enchanted Library: **COMPLETE & visually verified** (Look A/B + strip) | Reading Room: **COMPLETE & visually verified** (Look A/B + strip) |

## Final Commands & Outcomes Log

| Command | Outcome |
| --- | --- |
| `node .\docs\sprints\One-More-Storey-Sprint\tools\bootstrap.mjs --check` | **PASS** — 60 sprint inputs verified unmodified |
| `npm run db:migrate` (2x) | **PASS** — `0001_initial.sql` applied once, skipped idempotently on second run |
| `npm run parent:create` (fresh + duplicate check) | **PASS** — parent provisioned; duplicate bootstrap rejected (exit 1) |
| `npm run typecheck` | **PASS** — 0 TypeScript errors |
| `npm run lint` | **PASS** — 0 errors, 0 warnings |
| `npm test` | **PASS** — **92 / 92** unit tests across 2 suites |
| `npm run test:integration` | **PASS** — **12 / 12** integration tests across 5 isolated-DB suites |
| `npm run art:check` | **PASS** — **318 / 318** SVGs valid, **155 / 155** required contract IDs, 0 issues |
| `npm run art:export` | **PASS** — **318** standalone SVGs exported to `artifacts/oms/svg/` |
| `npm run build` | **PASS** — Next.js 15.5.31 production build (57 routes, 0 warnings/errors) |
| Clean-bundle audit (`scripts/verify.mjs`) | **PASS** — 84 client files, 233 server files, **0 leaks** |
| `npm run test:e2e` | **PASS** — **12 / 12** Playwright E2E tests (`chromium-phone` 4/4, `chromium-laptop` 4/4, `webkit-phone` 4/4; 18/18 acceptance checks) |
| `npm run verify` | **PASS** — exit 0 (220.05s) |
| `npm run art:capture` | **PASS** — **111 / 111** contract PNGs (76 targets) + **10 / 10** extra trouble-case PNGs |
| `node .\docs\sprints\One-More-Storey-Sprint\tools\review.mjs --final` | **PASS** — exit 0 (**PNGs 111/111 \| SVGs 318/318 \| Issues 0**) |
| Clean-room build & restart check (`%TEMP%\oms-cleanroom-verify`, excluding `docs/sprints/` & `artifacts/`) | **PASS** — `npm ci`, `db:migrate`, `parent:create`, `build`, 0 bundle leaks, live `next start` health/auth/404-capture/manifest/icons/restart persistence verified |
| Live Vercel + Neon Deployment & Full Live Playwright E2E (`scripts/e2e-live.mjs` against `https://one-more-storey.vercel.app`) | **PASS** — **15 / 15** E2E groups passed across Chromium phone (`390×844`), Chromium laptop (`1440×960`), and WebKit phone (`390×844`): live Open Library HTTPS search (12 hits for `"The Gruffalo"`), cross-session Neon persistence, Willow Wood finish/rug/Observatory/reread, Reader B isolation & guest revocation, pending backfill, parent JSON export, 0 console/page/5xx errors, and clean Neon teardown (`families=0, accounts=0, sessions=0, works=0, _oms_migrations=1`) |

## Failed Checks

- None. All 18 visual, functional, and clean-bundle defects found during Rounds 1–4 were fixed and re-verified (see `docs/qa/one-more-storey/corrections-log.md`).

## Evidence & Documentation Paths

- Root guide: `README.md`
- Architecture reference: `docs/implementation/ARCHITECTURE.md`
- Gameplay specification: `docs/implementation/GAMEPLAY.md`
- Artwork pipeline & 155-ID provenance: `docs/implementation/ART-PIPELINE.md`
- Deployment runbook (Vercel + Neon): `docs/implementation/DEPLOYMENT.md`
- Visual comparison gallery: `artifacts/oms/index.html`
- QA test matrix & clean-room log: `docs/qa/one-more-storey/test-matrix.md`
- Visual corrections log (before/after): `docs/qa/one-more-storey/corrections-log.md`
- Vector batch log (all 318 SVGs): `docs/qa/one-more-storey/vector-batch-log.md`
- Durable visual review notes: `docs/qa/one-more-storey/visual-review-notes.json`

## Remaining External / Real-Device Checks (Post-Delivery)

1. **Physical iPhone Safari & iOS Home Screen Install:** Playwright WebKit phone emulation (`390×844`) against live HTTPS `https://one-more-storey.vercel.app` and PWA manifest/icons (`200`) passed on Windows, but real-device iOS Safari safe-area insets, on-screen keyboard scrolling, background/foreground resume, and standalone Home Screen installation require a physical iPhone.
2. **Real Family Parent Bootstrap:** The live Neon PostgreSQL database (`one-more-storey-db`) is cleanly migrated (`_oms_migrations=1`) with **0** synthetic/test families remaining after E2E teardown. Run `npm run parent:create` against Production Neon from a trusted terminal to create the real family parent account, then sign in at `https://one-more-storey.vercel.app/login` to create reader accounts.
3. **Optional Google Books API Key:** Live Open Library HTTPS discovery is already verified in production (`12` real hits for `"The Gruffalo"`). Configure `GOOGLE_BOOKS_API_KEY` on Vercel only if additional Google Books discovery quota is desired.
