# One More Storey — QA Test Matrix, Browser Engine Log & Clean-Room Verification

## 1. Automated Release Verification Results

All commands were executed from the repository root (`C:\Development\Projects\one_more_storey`) on the final build after all Round 1–4 fixes landed.

| Command | Scope | Result |
| --- | --- | --- |
| `npm run typecheck` | TypeScript strict mode (`tsc --noEmit`) | **PASS** (0 errors, 8.56s) |
| `npm run lint` | ESLint (`eslint .`) | **PASS** (0 errors, 0 warnings, 7.99s) |
| `npm test` | Pure domain scoring, rereads, milestones, 8 treasures, balance validation (`contracts/examples.json`) | **PASS** (**92 / 92** tests across 2 suites, 1.60s) |
| `npm run test:integration` | Isolated DB transactions, concurrency/idempotency races, permissions, visits, pending backfill, parent tuning, 100-book shelf, SSRF guard | **PASS** (**12 / 12** tests across 5 suites, 12.15s) |
| `npm run art:check` | XML parser allowlist + all 155 required contract IDs (`contracts/art.json`) | **PASS** (**318 / 318** SVGs valid, **155 / 155** contract IDs, 0 rasters/scripts/broken refs, 1.21s) |
| `npm run art:export` | Export all standalone SVGs to `artifacts/oms/svg/` | **PASS** (**318** SVGs exported across 15 rooms + 5 shared groups, 1.04s) |
| `npm run build` | Production Next.js 15.5.31 build | **PASS** (57 routes, 0 warnings/errors, 29.15s) |
| Clean-bundle audit (`scripts/verify.mjs`) | Scans `.next/static`, `.next/server`, and `public/` for sprint paths, concept boards, design PDFs, fixture leaks, and secrets | **PASS** (84 client files, 233 server files, **0 leaks**, 174ms) |
| `npm run test:e2e` | Playwright browser journeys against real built production server (`next start`) | **PASS** (**12 / 12** passed: `chromium-phone` 4/4, `chromium-laptop` 4/4, `webkit-phone` 4/4, 158.17s) |
| `npm run verify` | Full automated release pipeline (all checks above in sequence) | **PASS** (exit 0, 220.05s) |
| `npm run art:capture` | Deterministic capture of all 111 baseline PNGs (76 targets) + 10 extra trouble cases | **PASS** (**111 / 111** contract PNGs + **10 / 10** extras) |
| `node .\docs\sprints\One-More-Storey-Sprint\tools\review.mjs --final` | Strict visual sign-off gallery check after multimodal inspection of every capture | **PASS** (**PNGs 111/111 \| SVGs 318/318 \| Issues 0**, exit 0) |

---

## 2. Vertical Slice Journey (`briefs/02-Product.md`) — VERIFIED

Verified end-to-end in `src/tests/e2e/01-vertical-slice.spec.ts` across `chromium-phone`, `chromium-laptop`, and `webkit-phone`:

1. Two independent readers (`Reader A`, `Reader B`) seeded against isolated PGlite DB; production `/capture/*` returns 404; unauthenticated deep-links redirect to `/login`; Reader A's first house opens with only Living Room open, empty working shelf, and free starter swaps (`detail-wall-stars` uses `"Use"` with 0 charge).
2. Fixture catalogue search for `Willow Wood` (687 words, 40-page paper + Kindle editions) previews exact first-read award of **40 points** at level.
3. Paper page `24 / 40` logs `60%` with **0 points**, persists across a second independent browser context/session, `100%` grants **0 points** until explicit `"I finished it!"` confirmation (cancel path verified), and confirmation grants exactly **40 lifetime / 40 available**, 1 shelf spine, **Golden Bookmark**, and **1 permanent room key**.
4. Live preview of `Meadow rug` (`25 pts`) on Living Room floor, cancel with 0 charge, then purchase (`Buy for 25`) leaves **15 available / 40 lifetime** with persistent ownership.
5. Non-sequential unlock of `Observatory` (Storey 5 centre) persists across fresh login; Kindle reread of `Willow Wood` awards **+20 points** (`floor(40 / 2)`), keeps **1 spine with 2 dated entries**, updates balances to **60 lifetime / 35 available**, and grants no duplicate Golden Bookmark. Reader B remains completely isolated (0 points, 1 open room, empty shelf).

---

## 3. Release Acceptance Matrix (`design/Spec/05-Platform-and-tests.md`) — 18 / 18 PASSED

| # | Scenario | Verification Layer | Status |
| --- | --- | --- | --- |
| 1 | First login: only Living Room open, empty bookcase, free starter swaps, locked previews | Integration (`reading-and-rewards`) + E2E (`01-vertical-slice`) | **PASS** |
| 2 | 50 vs 51 words at level (10 vs 16), familiar 50 words (8), wordless vs unknown length | Unit (`scoring-and-examples`) + Integration + E2E (`02-books-pending-parent`) | **PASS** |
| 3 | Page 24/40 & Kindle 60% both show 60%; 100% progress grants 0 until explicit finish | Unit + Integration + E2E (`01-vertical-slice`) | **PASS** |
| 4 | Repeated finish or purchase from two devices/requests: single grant/debit, no negative balance | Integration (`reading-and-rewards`, `house-shop-milestones`) + E2E (`04-responsive-a11y-errors`) | **PASS** |
| 5 | Alternating print & Kindle rereads: 40, 20, 10, 5, 2, 1, 0; single spine; Reader B independent | Unit + Integration + E2E (`01-vertical-slice`) | **PASS** |
| 6 | Unknown length + missing cover + reread -> fallback cover, parent sets 40-pt band -> 40 & 20 once | Integration (`reading-and-rewards`) + E2E (`02-books-pending-parent`) | **PASS** |
| 7 | Earn 40, spend 25 -> 40 lifetime, 15 available, 1 room choice survives, rug stays owned on swap | Integration (`house-shop-milestones`) + E2E (`01-vertical-slice`) | **PASS** |
| 8 | First award of 320 -> Living Room + 5 choices; claim Observatory, defer 4, resume later | Integration + E2E (`03-rooms-treasures-visits`) | **PASS** |
| 9 | Simultaneous room claims: 1 key cannot open 2 rooms; 2 keys cannot be consumed on 1 room | Integration (`house-shop-milestones`) | **PASS** |
| 10 | 1,499 -> 1,500 lifetime: 14 -> 15 rooms; further reading earns points, no 16th room/stray key | Unit + Integration (`house-shop-milestones`) + E2E (`03-rooms-treasures-visits`) | **PASS** |
| 11 | Parent tuning changes: past rooms/items survive; raising never revokes; lowering grants missing once | Unit + Integration (`parent-and-catalogue`) + E2E (`02-books-pending-parent`) | **PASS** |
| 12 | Furniture catalogue: all 15 room configs valid, preview/cancel free, compatibility & price parity | Unit + Integration + E2E (`01`, `03`) + Visual (`111` PNGs + `5` mixed extras) | **PASS** |
| 13 | Shelf grows to 100 titles: all reachable, long titles wrap, favourites filter, decorative spines excluded | Integration (`parent-and-catalogue`) + E2E (`02`) + Visual (`extra--living-room-full-shelf`) | **PASS** |
| 14 | All 8 treasures, single Golden Bookmark, band-only vs qualified Known words, exact count backfill | Unit + Integration (`treasures-visits-privacy`) + E2E (`01`, `03`) | **PASS** |
| 15 | Guest access: unknown ID / wrong key / closed give identical 401; read-only; no private JSON; immediate revocation | Integration (`treasures-visits-privacy`, `api-routes`) + E2E (`03-rooms-treasures-visits`) | **PASS** |
| 16 | Visibility switches: cover sharing off -> decorative spines only; toggle on then off clears access | Integration + E2E (`03-rooms-treasures-visits`) | **PASS** |
| 17 | Phone & laptop: 390×844, 320px narrow, 844×390 landscape, 1440×960, keyboard-only, reduced motion, two-session persistence | E2E (`04-responsive-a11y-errors`, Chromium phone/laptop & WebKit phone) | **PASS** |
| 18 | Failed saves: offline/connection loss -> `"Still to save"` banner, no false confirm, reconcile on retry, stale revision conflict (409) | Integration (`reading-and-rewards`, `house-shop-milestones`) + E2E (`04-responsive-a11y-errors`) + Visual (`extra--still-to-save`) | **PASS** |

---

## 4. Visual Coverage & Evidence Summary

- **Review gallery:** `artifacts/oms/index.html` (`review.mjs --final`: **PNGs 111/111 | SVGs 318/318 | Issues 0**)
- **Checked visual judgements:** `artifacts/oms/notes.json` (durable backup at `docs/qa/one-more-storey/visual-review-notes.json`)
- **Vector batch review log (all 318 SVGs):** `docs/qa/one-more-storey/vector-batch-log.md`
- **Before / After visual & QA corrections log (18 items across 4 rounds):** `docs/qa/one-more-storey/corrections-log.md` with archived before-captures under `docs/qa/one-more-storey/corrections/`
- **Extra trouble-case captures verified (`artifacts/oms/captures/extra--*.png`):**
  - `extra--living-room-empty-shelf--phone.png` & `extra--living-room-full-shelf--phone.png`
  - `extra--mixed-storey1-living-room--laptop.png` through `extra--mixed-storey5-rooftop-garden--laptop.png` (one mixed room per storey)
  - `extra--pending-status--phone.png` (unknown-length fallback hardcover with pending badge)
  - `extra--still-to-save--phone.png` (lost connection recovery banner)
  - `extra--revoked-guest--phone.png` (immediate revocation screen)

---

## 5. Browser Engine & Platform Log

- **Host OS:** Windows (PowerShell 5.1)
- **Node.js / npm:** v24.9.0 / 11.6.0
- **Playwright Chromium (Desktop & Phone 390×844, Narrow 320×568, Landscape 844×390, Laptop 1440×960):** **8 / 8 PASSED** (`chromium-phone` 4/4, `chromium-laptop` 4/4), zero uncaught console or page errors.
- **Playwright WebKit (Phone 390×844 emulation on Windows):** **4 / 4 PASSED** (`webkit-phone` 4/4), zero uncaught page errors.

### External Checks Not Executable on Local Windows Host (Honest Scope Boundary)
1. **Physical iPhone Safari & iOS "Add to Home Screen" standalone PWA install:** WebKit desktop emulation verified responsive layout, manifest (`200`), Apple touch icon (`200`), and full E2E flows (both locally and live against `https://one-more-storey.vercel.app`), while physical iOS Safari safe-area insets and standalone Home Screen installation require a physical iPhone over HTTPS.

---

## 7. Live Vercel Production + Neon PostgreSQL E2E Verification Log — PASSED (Exit 0)

Executed via `node .\scripts\e2e-live.mjs` directly against live HTTPS production **`https://one-more-storey.vercel.app`** (`dpl_H8RqHnziJn4VyGy6XeG3Xh5pFx1S`, commit `a483ae1`, dedicated Neon PostgreSQL database `one-more-storey-db`):

| # | Live Production Check | Browser / Transport | Result |
| --- | --- | --- | --- |
| 1 | Neon pre-flight check | `pg` SSL (`verify-full`) | **PASS** (`_oms_migrations=1`, `families=0`) |
| 2 | Parent bootstrap & duplicate guard (`npm run parent:create`) | Live Neon Postgres | **PASS** (1st succeeded, 2nd rejected nonzero) |
| 3 | HTTPS boundaries, headers, CSRF, Secure cookies & PWA | HTTPS `fetch` | **PASS** (`health` 200, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `capture` 404, unauth 401, CSRF 403, `HttpOnly; Secure; SameSite=Lax`, manifest & 3 PNG icons 200) |
| 4 | Unauthenticated browser deep-links (`/house`, `/parent`) | Chromium Phone 390×844 | **PASS** (redirected to `/login`) |
| 5 | Parent Console reader provisioning (`Maya` & `Sam`) | Chromium Laptop 1440×960 | **PASS** (persisted on Neon) |
| 6 | First-login Living Room & free starter swap (`detail-wall-stars`) | Chromium Phone 390×844 | **PASS** (`"Use"` 0 pts, persisted across reload) |
| 7 | Live Open Library HTTPS catalogue search (`"The Gruffalo"`) | Chromium Phone 390×844 | **PASS** (12 real hits returned over live HTTPS) |
| 8 | Cross-session progress (`60%`), `100% = 0 pts`, cancel path & confirmed `+40` finish | Chromium Phone + Laptop | **PASS** (`60%` persisted cross-session on Neon, `+40` pts + Golden Bookmark + 1 room key) |
| 9 | Golden Bookmark treasure display (free) | Chromium Laptop 1440×960 | **PASS** (mounted on Living Room shelf) |
| 10 | Decorate preview, cancel & Meadow rug purchase (`25 pts`) | Chromium Laptop 1440×960 | **PASS** (`15 available / 40 lifetime` persisted across reload) |
| 11 | Non-sequential Observatory unlock (Storey 5 centre) | Chromium Laptop 1440×960 | **PASS** (`Living Room` + `Observatory` open; 13 locked; persisted) |
| 12 | Kindle reread half-reward & single-spine history | Chromium Phone 390×844 | **PASS** (`+20 pts -> 35 avail / 60 life`, `Read 2 times`, 2 dated entries, no duplicate bookmark) |
| 13 | Reader B isolation, Visits privacy, cover opt-in & immediate revocation | Chromium Phone 390×844 | **PASS** (identical 401s across unknown ID / closed / wrong secret, redacted DTO, cover sharing on/off, instant `Visit ended` revocation) |
| 14 | Unknown-length pending finish, parent queue backfill (idempotent), balance preview & secret-free JSON export | Chromium Phone + Laptop | **PASS** (settled `+40` once `-> 75 avail / 100 life`, zero hashes/secrets in export) |
| 15 | WebKit Phone live HTTPS core flow | WebKit Phone 390×844 | **PASS** (House, Observatory, Living Room & Finished shelf clean, 0 runtime/5xx errors) |
| 16 | Mandatory clean teardown on live Neon + `.env.live-e2e.local` removal | `pg` SSL + HTTPS | **PASS** (`families=0, accounts=0, sessions=0, works=0, _oms_migrations=1`; `.env.live-e2e.local` deleted; post-teardown `/api/health -> 200`, `/login -> 200`) |

---

## 6. Clean-Room Verification Log — PASSED (Exit 0)

Executed outside the workspace at `%TEMP%\oms-cleanroom-verify` with `docs/sprints/`, `artifacts/`, `.data/`, `.next/`, `node_modules/`, `.git/`, and `.env*` strictly excluded:

1. **Exclusion check:** Confirmed `docs/sprints/` and `artifacts/` completely absent from clean-room copy.
2. **Locked install:** `npm ci --no-audit --no-fund` installed 567 packages cleanly from committed `package-lock.json` (57s).
3. **Fresh database migration:** `npm run db:migrate` applied `0001_initial.sql` (1/1 migration) cleanly.
4. **Parent bootstrap:** `npm run parent:create` created synthetic family `"Clean Room Family"` and parent `"cleanparent"`.
5. **Production build:** `npm run build` compiled all 57 Next.js 15.5.31 routes cleanly with zero sprint dependency.
6. **Clean-room bundle audit:** Scanned 84 files under `.next/static` and `public/` -> **0 leaks** (zero sprint paths, concept boards, design PDFs, fixture users, or secrets).
7. **Live Production Boot #1 (`next start`, `NODE_ENV=production`, port 3188):**
   - `GET /api/health` -> `200 {"ok":true,"status":"healthy"}`
   - `GET /` (unauth) -> `307 /login`
   - `GET /house` & `GET /parent` (unauth) -> static shells with zero private family/parent data; real Chromium browser deep-links redirected immediately to `/login`
   - `GET /api/house` & `GET /api/parent/overview` (unauth) -> `401`
   - `GET /capture/living-room-a` -> `404` (production guard active)
   - `GET /manifest.webmanifest` -> `200` (`name: "One More Storey"`, 3 icons)
   - `GET /icons/icon-192.png` (25,991 B), `/icons/icon-512.png` (112,728 B), `/icons/apple-touch-icon.png` (24,004 B) -> all `200` valid PNGs
   - `POST /api/auth/login` (`cleanparent`) -> `200`; `POST /api/parent/readers` (`cleanreader`) -> `201`
   - Server stopped cleanly.
8. **Live Production Boot #2 (Server Restart Persistence Check):**
   - Restarted `next start` against the same database; signed in as `cleanreader` (`200`); `GET /api/house` -> `200` (`openRooms=1/15`, `availablePoints=0`, `lifetimePoints=0`, `visitsEnabled=false`).
   - Server stopped cleanly and `%TEMP%\oms-cleanroom-verify` removed completely.
