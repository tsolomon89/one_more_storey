# One More Storey — Architecture Reference

This document describes the implemented architecture of **One More Storey** at repository root (`package.json`, `next.config.ts`, `src/`). The application and its migrations are completely independent of `docs/sprints/`.

---

## 1. Runtime Stack & Module Layout

- **Framework:** Next.js 15.5.31 (App Router) + React 19 + TypeScript 5.8 (`strict: true`) on Node.js 24 LTS (compatible with `>=20.18.0`).
- **Styling & Rendering:** Accessible semantic HTML, Storybook parchment CSS design system (`src/app/globals.css`), and deterministic multi-layered vector SVG rendering (`src/rendering/*`).
- **Database & ORM:** Drizzle ORM (`src/db/schema.ts`, `src/db/index.ts`) over PostgreSQL (`pg.Pool`) in production/preview/Docker and embedded PostgreSQL (`@electric-sql/pglite`) for zero-setup Windows local development and isolated parallel test databases.
- **Validation & Parsing:** Zod (`zod`) for configuration & API boundary validation; `fast-xml-parser` for strict SVG XML validation (`scripts/art-check.mjs`).

```text
src/
  config/balance.ts          # Validated immutable defaults + Zod settings schema (zero sprint reads)
  db/
    schema.ts                # 19 PostgreSQL tables + partial unique indexes & check constraints
    index.ts                 # Dual pg/PGlite adapter, prod fail-closed guard, serialized transactions
    migrations/0001_initial.sql
    fixtures.ts              # Non-prod synthetic family & work builders
    seed-capture.ts          # Non-prod deterministic capture state builder
  domain/                    # Pure, side-effect-free gameplay logic (scoring, milestones, treasures, economy, visits)
  server/
    auth/                    # scrypt hashing, server sessions, guest grants, CSRF, persistent rate limits, guards
    catalogue/               # Open Library & Google Books discovery, cover host allowlist, non-prod fixture provider
    services/                # Atomic transactional services (reading, house, shop, books, treasures, visits, parent)
  artwork/
    types.ts, tokens.ts, storybook.ts, sanitize.ts
    shared/                  # 75 shared architecture, interface, library, award & detail SVGs
    rooms/                   # 15 room modules (243 SVGs: shell, overlay, 6 pair items, supporting layers, slots/subAnchors)
    registry.ts, catalogue.ts
  rendering/                 # SvgAssetView, RoomScene, HouseCutaway, LivingRoomShelf, ItemStrip, BookCoverView
  components/                # Storybook UI chrome (AppShell, StorybookChrome), modals, pickers, forms, error recovery
  app/                       # Next.js App Router pages, PWA manifest, and /api/** route handlers
  tests/                     # domain/ & unit/ (Vitest, 119 tests), integration/ (Vitest + isolated DB, 12 tests), e2e/ (Playwright, 12 tests)
scripts/
  build-icons.mjs            # Deterministic Sharp generator: interface-app-mark -> public/icons/{icon.svg,*.png}
  art-check.mjs, art-export.mjs, art-capture.mjs, db-migrate.mjs, parent-create.mjs, verify.mjs
```

---

## 2. Database Schema & Persistence Invariants

All mutations persist to PostgreSQL with explicit foreign keys, check constraints, and partial unique indexes (`src/db/schema.ts` and `src/db/migrations/0001_initial.sql`):

| Table | Purpose & Key Invariants |
| --- | --- |
| `families`, `family_settings` | Family root and versioned balance configuration (`revision >= 1`, `settings_json`, `updated_by`). |
| `accounts` | Parent and reader logins (`role IN ('parent','reader')`, case-insensitive unique `lower(username)`, unique random `player_id` never `OWL-27`, per-reader `default_difficulty`, `active`). |
| `sessions`, `auth_rate_limits` | Server-backed HMAC-SHA256-hashed session tokens with expiry; persistent rate-limit counters separated by scope. |
| `works`, `editions` | Family-scoped book catalogue preserving stable `work_id`, `author_key`, `series_key` / `series_total_volumes`, `word_count`, `word_band_index`, `is_confirmed_wordless`, and linked paper/Kindle editions (`unique(work_id, provider, provider_id)`). |
| `reader_works` | Per-reader shelf status (`want_to_read`/`reading`/`finished`), personal difficulty, independent `is_favourite`, and `active_attempt_id` (`unique(reader_id, work_id)`). |
| `reading_attempts` | Individual paper or Kindle reading attempts. Partial unique index `reading_attempts_active_uidx` enforces **at most one active attempt** per `(reader_id, work_id)`. Partial unique index `reading_attempts_completed_ordinal_uidx` enforces permanent unique completion ordinals (`1, 2, 3...`). |
| `point_ledger` | Immutable ledger of `book_finish`, `pending_settle`, and `shop_purchase` deltas (`delta_lifetime >= 0`, signed `delta_available`). Unique `(reader_id, operation_id)` + partial unique index `point_ledger_attempt_award_once_uidx` ensure an attempt is paid **at most once**. |
| `room_unlocks` | Ordinal milestone grants (`1..15`, `unique(reader_id, milestone_ordinal)`). Partial unique index `room_unlocks_reader_room_uidx` guarantees one claim per room (`room_id IS NOT NULL`). |
| `owned_items`, `room_layouts` | Permanent per-reader ownership (`unique(reader_id, item_id)`) and versioned per-room layouts (`revision >= 1`, `equipped_json`) preventing stale overwrites. |
| `reader_treasures`, `word_count_contributions` | Unique per-reader achievement awards (`unique(reader_id, treasure_id)`) and once-per-attempt exact word contributions (`unique(attempt_id)`). |
| `visit_policies`, `visit_grants` | Owner visit toggle, `scrypt`-hashed visit secret, monotonic `access_version`, `share_finished_books` toggle, and short-lived server grants bound to `(visitor_id, owner_id, access_version)`. |
| `audit_logs`, `idempotency_records` | Family-scoped administrative audit trail (never storing plaintext secrets) and `(reader_or_actor_id, operation_id)` replay/conflict ledger. |

### Transaction Serialisation & Idempotency

- `withSerializedTransaction(db, lockKey, fn)` in `src/db/index.ts` combines an in-process per-key queue (protecting single-connection PGlite) with PostgreSQL `pg_advisory_xact_lock(hashtext(lockKey))` (serialising concurrent serverless instances against Neon/PostgreSQL).
- `executeIdempotent` (`src/server/services/lock.ts`) hashes the canonical mutation payload (`stablePayloadHash`):
  - Same `operationId` + same payload hash -> replays the committed response safely without duplicating side effects.
  - Same `operationId` + different payload hash -> rejects with HTTP `409 IDEMPOTENCY_CONFLICT`.
- All mutating endpoints check `expectedRevision` / `expectedQuote` inside the serialised transaction so stale tabs or simultaneous devices receive explicit `409` conflicts instead of silent overwrites or double charges.

---

## 3. Authentication, Authorisation & Security Boundaries

- **Password & Secret Hashing (`src/server/auth/password.ts`):** `node:crypto` `scrypt` (`N=16384, r=8, p=1`, random 16-byte salt, 64-byte key) verified via `crypto.timingSafeEqual`. Used for both login passwords and owner visit secrets.
- **Sessions (`src/server/auth/session.ts`):** Random 32-byte base64url tokens hashed via HMAC-SHA256 with `SESSION_SECRET` (required in production; auto-generated per-install in gitignored `.data/local-session-secret` in dev). Delivered in `HttpOnly`, `SameSite=Lax`, `Secure` (production) cookies (`oms_session`, `oms_visit_grant`). Sign-out and password reset immediately revoke server rows.
- **CSRF / Origin Checks (`src/server/auth/csrf.ts`):** All non-safe HTTP methods validate `Sec-Fetch-Site`, `Origin`, and `Referer` against `APP_ORIGIN` and the request host.
- **Bounded Rate Limits (`src/server/auth/rate-limit.ts`):** Separate persistent DB rate limits for login (`account`, `ip`) and visit entry (`visitor+target`, `visitor`, `ip`).
- **Role & Scope Guards (`src/server/auth/guards.ts`):** Every route calls `requireAuth`, `requireReader`, `requireParent`, or `requireGuestGrant` and enforces family/reader scoping on the server. All `/api/**` responses emit `Cache-Control: no-store, no-cache, must-revalidate, private`.
- **Guest Projection Boundary (`src/server/services/visits.ts`):** Unknown Player ID, closed house, and wrong secret return the exact same error (`401 VISIT_DENIED`). Valid guest responses construct an explicit allowlisted DTO (house layout, open rooms, optional covers/titles ONLY when `share_finished_books=true`). Owner balances, reading dates, progress, difficulties, usernames, and secrets are never included.
- **Book Discovery & Cover Safety (`src/server/catalogue/*`):** External lookups (Open Library + optional Google Books) send only search queries/ISBNs (zero user data), use timeouts and retry/backoff, treat provider text strictly as text, and validate cover URLs against an explicit host allowlist with local SVG fallback (`library-book-fallback`).

---

## 4. Vector Artwork & Rendering Pipeline

- **Zero Raster Policy & Shared Storybook Library (`src/artwork/storybook.ts`):** Every asset in `src/artwork/` (all **318** registered SVGs) is pure editable vector SVG built on deterministic storybook primitives (coprime paper/velvet/woodgrain tooth patterns, warm sepia ink contours, honey-oak/walnut/pale timber gradients, foreshortened braided rugs, and live-shelf bookcase geometry) with `{{id}}` prefixed internal definitions. `scripts/art-check.mjs` parses every exported SVG with `fast-xml-parser` and enforces a strict tag/attribute allowlist (rejecting `<image>`, `<feImage>`, `<script>`, `<foreignObject>`, `data:`, external URLs, event handlers, and duplicate internal IDs).
- **Shared Renderer (`src/rendering/*`):**
  - `SvgAssetView`: Renders any `SvgAssetDef` with React `useId()` replacing `{{id}}` plus a hardened single-pass fallback rewriter in `resolveSvgAssetBody()` that deterministically scopes any stray local `id` and matching `url(#...)` / `href="#..."` / `xlink:href="#..."` references across repeated mounts (`0` duplicate DOM IDs verified across the 12,614-node 15-room cutaway).
  - `RoomScene`: Composites any room in `0 0 1000 800` in strict numeric `zIndex` order (`wallpaper:10 -> floor:15 -> shell:20 -> curtains/art:30 -> rug:40 -> furniture:50 -> linen/cushions:60 -> lamps/props:70 -> Living Room live book spines:82 -> displayed treasures:86 -> glow:90 -> carved oak shellOverlay:100`), automatically resolving `subAnchorKey` against `slot.subAnchors`. Exposes `hideShellOverlay` so cutaway bays omit duplicate room frames while standalone `/rooms/[roomId]` views retain the carved `rx=44` frame.
  - `HouseCutaway`: Renders the 5-storey × 3-column dollhouse (`0 0 1200 1600`), drawing edge-to-edge miniature `RoomSceneLayers` (`hideShellOverlay`, `viewBox="64 64 872 686"`) for unlocked rooms, full-bleed pleated velvet curtains for locked rooms, dual-stroke high-contrast active selection frames, and subtle unlock-ready key cues.
  - `LivingRoomShelf`: Preserves exact `SHELF_BASELINES = [151, 253, 355, 457, 559]` inside `320×620` with `useId()`-scoped gradients, dynamic reader spines (empty starter state with zero fake books), and real shelf treasure upgrades (`showGoldenBookmark`, `specialBookcaseStyle`, `goldenLibraryStyle`).
  - `BookCoverView` & `src/server/catalogue/covers.ts`: Synchronized client and server fallback hardcover SVG renderers sharing 10 deterministic `deriveBookColourSeed` themes, illustrated vignette medallions, smart title wrapping/hyphenation, and strict XML escaping (`sanitizeCoverUrl` host allowlist preserved).
- **Inline Chrome & PWA Icons:** `AppShell.tsx` and `StorybookChrome.tsx` draw `useId()`-scoped storybook navigation/ribbon/star/key/sprig vectors matching the registered interface set (`src/artwork/shared/interface.ts`). `scripts/build-icons.mjs` deterministically builds `public/icons/icon.svg` and `icon-512.png`, `icon-192.png`, and opaque edge-to-edge `apple-touch-icon.png` (`180×180`) from `buildAppMarkBody()` in `interface.ts`.
- **Export, Capture & Regression Tests:** `npm run art:export` exports all 318 standalone SVGs to `artifacts/oms/svg/<id>.svg`; `npm run art:capture` captures deterministic phone (`390×844`), laptop (`1440×960`), and 6-item strip (`1500×300`) PNGs; `src/tests/unit/full-graphics.test.ts` and `src/tests/domain/svg-scoping-and-renderers.test.ts` continuously verify generator determinism, ID isolation, all 240 room pair swaps, cover XSS escaping, and zero-leak bundle hygiene.

---

## 5. Deployment Target & Bundle Hygiene

- **Production:** Vercel (Next.js App Router) + Neon PostgreSQL (`DATABASE_URL` pooled runtime connection, `DIRECT_DATABASE_URL` for controlled `npm run db:migrate`).
- **Local Windows Dev & Tests:** File-backed PGlite (`.data/oms-pglite`) by default when `DATABASE_URL` is unset or `pglite://...`, plus `docker-compose.yml` for local PostgreSQL 16.
- **Production Guards:** `src/db/index.ts`, `src/db/fixtures.ts`, `src/db/seed-capture.ts`, `src/server/catalogue/fixtures.ts`, and `/capture/[targetId]` strictly refuse fixture/capture/PGlite fallback under `NODE_ENV=production`. `.vercelignore` and `next.config.ts#outputFileTracingExcludes` exclude `docs/sprints/`, `artifacts/`, `.data/`, and `src/tests/` from production bundles.
