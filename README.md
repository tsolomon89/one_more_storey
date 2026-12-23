# One More Storey

A private, illustrated, installable family reading web app for iPhone and laptop with an expanding **5-storey, 15-room dollhouse**. Readers earn points from confirmed finished books based on word-count bands and reader-relative difficulty, unlock rooms in any order using durable lifetime-point keys, decorate rooms with permanently owned items across fixed positions, collect 8 reading treasures, and open read-only house visits with an independent player ID and visit secret.

---

## Prerequisites (Windows PowerShell 5.1)

- **Node.js:** 20.18+ or 24 LTS (`node -v`)
- **npm:** 10+ (`npm -v`)
- **Database (choose one):**
  1. **Zero-setup local embedded PostgreSQL (default in dev):** File-backed PGlite stored in `.data/oms-pglite` — works out of the box on Windows even when Docker is stopped.
  2. **Docker Desktop PostgreSQL 16:** Provided via `docker-compose.yml` with a persistent volume.
  3. **Managed Neon / PostgreSQL:** Any `postgresql://` connection string in `.env.local`.

> **PowerShell 5.1 Note:** Use semicolons (`;`) rather than `&&` to chain commands.

---

## Quick Start (Fresh Windows Machine)

### 1. Install dependencies

```powershell
npm ci
```

### 2. Configure environment

Copy `.env.example` to `.env.local` and review settings:

```powershell
Copy-Item .env.example .env.local
```

- By default, local development uses `DATABASE_URL=pglite://.data/oms-pglite` and automatically generates a private per-install session secret in `.data/local-session-secret` (gitignored).
- To use Docker PostgreSQL 16 instead:

```powershell
docker compose up -d
# Then set DATABASE_URL=postgresql://oms:oms_local_dev_only@localhost:5432/one_more_storey in .env.local
```

### 3. Apply database migrations

```powershell
npm run db:migrate
```

### 4. Provision the first parent account

Run the secure interactive CLI (password input is masked; never uses a hardcoded password):

```powershell
npm run parent:create
```

For automated/scripted local clean-room checks only, credentials may be passed via environment variables (`OMS_PARENT_USERNAME`, `OMS_PARENT_PASSWORD`, `OMS_FAMILY_NAME`). A second bootstrap of an existing parent is rejected.

### 5. Start the application

Development server:

```powershell
npm run dev
```

Production build & start (verify with a real PostgreSQL `DATABASE_URL`, or set `$env:OMS_ALLOW_PGLITE_IN_PROD="1"` strictly for local Windows clean-room verification without Docker):

```powershell
npm run build; npm start
```

Open `http://localhost:3000/login`. Press `Ctrl+C` in the terminal to stop the server.

---

## Normal Family Workflow

1. **Parent Setup:** Sign in at `/login` with the parent account created above. Visit `/parent/readers` to create separate logins for each reader (e.g., two readers) and set each reader's default challenge level (*Familiar ×0.75*, *At my level ×1*, *Challenging ×1.5*, *Ambitious ×2*).
2. **Reading & Finishing:** Each reader signs in to see their own house starting with the **Living Room** and its live bookshelf. Search books via Open Library / Google Books or enter a book by hand, log optional paper pages or Kindle percentage, and tap **I finished it!** to confirm completion and earn points.
3. **Opening Rooms & Decorating:** Lifetime points unlock permanent brass keys for any remaining room on the 5-storey house (spending available points in the shop never reduces lifetime points or removes keys). Preview items live before buying or swapping owned items across compatible rooms.
4. **Pending Word Counts & Parent Tuning:** Books without a known word count can still be finished (*On your shelf · points pending*). The parent resolves bands or exact word counts in `/parent/queue` (settling pending finishes once in chronological order) and can review or tune pacing in `/parent/balance`, or export family reading history as JSON.
5. **House Visits:** Visits are closed by default. A reader opens `/visits`, sets a visit secret separate from their login password, and shares their Player ID and visit secret. Closing visits or changing the secret immediately revokes active guest views.

---

## Verification, Tests & Artwork Commands

| Command | Purpose |
| --- | --- |
| `npm run db:migrate` | Apply idempotent SQL migrations (`src/db/migrations/`) |
| `npm run parent:create` | Securely bootstrap the initial family & parent account |
| `npm run typecheck` | Strict TypeScript verification (`tsc --noEmit`) |
| `npm run lint` | ESLint check across the codebase |
| `npm test` | Deterministic unit & domain tests (Vitest, no watch mode) |
| `npm run test:integration` | Transactional, concurrency, auth & boundary tests against isolated databases |
| `npm run test:e2e` | Playwright browser E2E flows across phone & laptop viewports *(on Node 24 LTS, prefix `$env:NODE_OPTIONS='--import tsx'; npm run test:e2e` to avoid Playwright's CJS `import.meta` loader error)* |
| `npm run art:check` | Validate all 318 SVG assets (155/155 contract IDs) & runtime catalogue XML/security rules |
| `npm run art:export` | Export all 318 standalone self-contained SVGs to `artifacts/oms/svg/` |
| `node scripts/build-icons.mjs` | Deterministically rebuild `public/icons/icon.svg` and PWA PNGs (`apple-touch-icon.png` 180×180, `icon-192.png`, `icon-512.png`) from `src/artwork/shared/interface.ts` |
| `npm run art:capture` | Capture deterministic phone, laptop & strip visual evidence (`artifacts/oms/captures/`, 111 baseline PNGs + 10 extras) |
| `npm run verify` | Full automated release pipeline (typecheck, lint, unit, integration, art check/export, build, clean-bundle audit, E2E) |
| `node .\docs\sprints\One-More-Storey-Sprint\tools\review.mjs --final` | Strict visual review gallery & digest check (`artifacts/oms/index.html`) |
| `node .\artifacts\oms\full-graphics\build-results-zip.mjs --round final --verify` | Package & offline-verify the local full-graphics results archive (`artifacts/oms/OMS-Graphics-Results.zip`) |

### Isolated Test Fixtures

Test fixtures (`src/db/fixtures.ts`, `src/db/seed-capture.ts`, and `src/server/catalogue/fixtures.ts` enabled only with `OMS_TEST_CATALOGUE=1` / `OMS_TEST_CATALOGUE_ONLY=1` or `OMS_ALLOW_TEST_FIXTURES=1`) strictly refuse to execute when `NODE_ENV=production` and always run against isolated per-suite databases (`pglite://:memory:` or a dedicated temp path). No demo accounts or test bypasses exist in production builds.

---

## Documentation, Visual Evidence & Deployment

- **Implementation Status:** [docs/implementation/STATUS.md](docs/implementation/STATUS.md)
- **Architecture Reference:** [docs/implementation/ARCHITECTURE.md](docs/implementation/ARCHITECTURE.md)
- **Gameplay Specification:** [docs/implementation/GAMEPLAY.md](docs/implementation/GAMEPLAY.md)
- **Artwork Pipeline & Asset Mapping:** [docs/implementation/ART-PIPELINE.md](docs/implementation/ART-PIPELINE.md) *(includes the Living Room pilot decision, `src/artwork/storybook.ts` pure-SVG workflow, icon generator, and how to author the next interchangeable piece)*
- **Production Deployment Runbook (Vercel + Neon):** [docs/implementation/DEPLOYMENT.md](docs/implementation/DEPLOYMENT.md)
- **Full-Graphics Overhaul Progress & Scorecard:** [docs/qa/one-more-storey/graphics-progress.md](docs/qa/one-more-storey/graphics-progress.md)
- **QA Test Matrix & Clean-Room Log:** [docs/qa/one-more-storey/test-matrix.md](docs/qa/one-more-storey/test-matrix.md)
- **Visual Corrections Log:** [docs/qa/one-more-storey/corrections-log.md](docs/qa/one-more-storey/corrections-log.md)
- **Vector Batch Review Log:** [docs/qa/one-more-storey/vector-batch-log.md](docs/qa/one-more-storey/vector-batch-log.md)
- **Local Visual Review Galleries & Results Archive (local generated, gitignored):**
  - Main review gallery: `artifacts/oms/index.html`
  - Extended 491-item full-graphics gallery: `artifacts/oms/full-graphics/atlas/reviews/final/index.html`
  - Portable Living Room 4-method pilot gallery: `artifacts/oms/full-graphics/pilot/reviews/r2/portable/index.html`
  - Full 15-room swap contact sheets (221 sheets / 1,904 renders): `artifacts/oms/full-graphics/swaps/final/index.html`
  - Self-contained offline results archive: `artifacts/oms/OMS-Graphics-Results.zip` *(local deliverable; no push or deploy performed during the graphics overhaul)*
