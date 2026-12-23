# One More Storey — Vercel & Neon Production Deployment Runbook

This runbook covers deploying **One More Storey** to **Vercel** backed by managed **Neon PostgreSQL**, configuring secrets safely, running controlled database migrations, bootstrapping the first parent account, and verifying standalone iPhone Home Screen usage.

> **Important:** Production deployment, managed database creation, and real-device iPhone verification are performed by the family administrator (repository owner). Never deploy test fixtures, sprint reference artwork, or local PGlite databases to production.

---

## 1. Hosting & Runtime Configuration

- **Project Root:** Repository root (`package.json`, `next.config.ts`, `src/app/`).
- **Framework Preset:** Next.js (App Router, Next.js 15.x).
- **Node.js Runtime:** Node 24 LTS (minimum `>=20.18.0`, matching `package.json#engines`).
- **Install Command:** `npm ci`
- **Build Command:** `npm run build`
- **Deployment Exclusions:** `.vercelignore` and `next.config.ts` (`outputFileTracingExcludes`) strip `docs/sprints/`, `docs/qa/`, `artifacts/`, `.data/`, `src/tests/`, and capture scripts from serverless traces and static output.

---

## 2. Managed PostgreSQL (Neon) & Connection Pooling

1. Create a **Neon** project in your chosen region (closest to your Vercel deployment region, e.g. `eu-west-2` / London).
2. Provision **two isolated Neon branches**:
   - `main` -> **Production**
   - `preview` (or per-PR Neon branches via Vercel integration) -> **Preview**
   - Never share the Production database with Preview deployments or local tests.
3. Capture both Neon connection strings:
   - **Pooled URL (`DATABASE_URL`):** Hostname with `-pooler` and `?sslmode=require` — used by the Next.js server runtime (`pg.Pool` with bounded connections).
   - **Direct URL (`DIRECT_DATABASE_URL`):** Non-pooled direct endpoint with `?sslmode=require` — used strictly for `npm run db:migrate`.
4. Confirm `NODE_ENV=production` refuses any `pglite://` URL or missing `DATABASE_URL` (fail-closed guard in `src/db/index.ts`).

---

## 3. Environment Secrets (Vercel Project Settings)

Configure these as **Server-Only** environment variables in Vercel (never prefix with `NEXT_PUBLIC_`):

| Variable | Environments | Notes |
| --- | --- | --- |
| `DATABASE_URL` | Production, Preview | Neon pooled PostgreSQL URI (`postgresql://...sslmode=require`). |
| `DIRECT_DATABASE_URL` | Production, Preview | Neon direct PostgreSQL URI used during migrations. |
| `SESSION_SECRET` | Production, Preview | Distinct per-environment random 64-char hex secret (`node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`). |
| `APP_ORIGIN` | Production, Preview | Canonical HTTPS origin (e.g. `https://one-more-storey.example.com`). Used for strict Origin/CSRF checks on mutations. |
| `OMS_COOKIE_SECURE` | Production, Preview | Set to `true` (also defaulted automatically under `NODE_ENV=production`). |
| `OPENLIBRARY_USER_AGENT` | Production, Preview | Polite identifying header for Open Library requests. |
| `GOOGLE_BOOKS_API_KEY` | Production, Preview (Optional) | Server-only API key if Google Books discovery is enabled. |

**Strictly unset / `0` in Production and Preview:**
- `OMS_TEST_CATALOGUE` / `OMS_TEST_CATALOGUE_ONLY` / `OMS_ALLOW_TEST_FIXTURES` (must NOT be set)
- `OMS_CAPTURE_MODE` (must NOT be set — `/capture/*` returns 404 in production)
- `OMS_ALLOW_PGLITE_IN_PROD` (must NOT be set)

---

## 4. Controlled Database Migration Step

Always back up or branch the database before applying schema changes:

```powershell
# 1. Create a Neon snapshot / branch checkpoint via Neon CLI (example):
neonctl branches create --parent main --name backup-pre-deploy-$(Get-Date -Format yyyyMMdd-HHmm)

# 2. Run idempotent migrations explicitly against the target direct database:
$env:DIRECT_DATABASE_URL = "<neon-direct-postgres-url>"
$env:NODE_ENV = "production"
npm run db:migrate
```

Migrations are tracked in `_oms_migrations` and wrapped in transactions. Do not auto-run destructive migrations inside serverless request handlers.

---

## 5. Secure First-Parent Setup & Family Onboarding

Run the one-time interactive parent bootstrap against the migrated production database from a trusted admin terminal (never commit credentials or pass passwords in shell history):

```powershell
$env:DIRECT_DATABASE_URL = "<neon-direct-postgres-url>"
$env:NODE_ENV = "production"
npm run parent:create
```

1. Follow the interactive prompts (the password prompt is masked and never echoed).
2. A second bootstrap attempt is automatically rejected once a parent account exists.
3. Open your deployed HTTPS URL `/login` and sign in as the parent.
4. Go to **Parent Console -> Readers** (`/parent/readers`) to create the two reader accounts (and any future family readers), set per-reader default reading difficulty, and reset credentials whenever needed.
5. Never expose or seed demo accounts in production.

---

## 6. Backups & Point-in-Time Recovery

- **Automatic PITR:** Enable Neon Point-in-Time Restore (retain at least 7–30 days on your plan).
- **Logical Backups:** Schedule periodic `pg_dump --format=custom` exports to encrypted private storage, and use the in-app **Parent Console -> Balance & Export** JSON export for a readable family reading record backup (exports strip password hashes and visit secrets).
- **Recovery Drill:** Restore a Neon backup branch to a Preview deployment, run read-only verification of accounts/books/layouts, and promote only after verifying data integrity.

---

## 7. Post-Deploy Validation Checklist

1. **Auth, Health & Security:**
   - `GET /api/health` returns `200 {"ok":true,"status":"healthy"}`.
   - Unauthenticated `GET /house`, `/books`, `/parent` redirect to `/login`.
   - Unauthenticated API calls return `401` with `Cache-Control: no-store`.
   - `/capture/living-room-a` returns `404` in production.
   - `GET /manifest.webmanifest`, `/icons/icon-192.png`, `/icons/icon-512.png`, and `/icons/apple-touch-icon.png` return `200`.
   - Response headers include `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, and `Referrer-Policy`.
   - Verify `.next` / static paths expose no `docs/sprints/` or fixture files.
2. **Core Family & Discovery Smoke Test:**
   - Sign in as Reader 1 -> verify Living Room opens with empty bookshelf & free starter swaps.
   - Search a real book on `/books/find` -> confirm live Open Library (and optional Google Books) discovery returns results with safe covers or local SVG fallback.
   - Sign in as Parent -> verify family library, pending queue, balance preview, and export work.
   - Sign in as Reader 2 -> verify completely isolated house, points, and books.
3. **iPhone Safari & Home Screen Web App (Physical Device Check):**
   - Open the HTTPS URL in Safari on iPhone.
   - Tap **Share -> Add to Home Screen** -> verify the custom storybook house icon (`apple-touch-icon`) and title **One More Storey**.
   - Launch from the Home Screen -> verify standalone full-screen framing, safe-area padding around Dynamic Island / notch / home indicator, portrait & landscape layouts, on-screen keyboard scrolling on `/login`, `/books/find`, `/books/[workId]/log`, and session persistence after backgrounding and returning.
   - Verify guest visit foreground recheck clears the guest view immediately after the host closes visits or rotates the secret.

---

## 8. Rollback Procedure

1. **Application Rollback:** In Vercel Deployments, promote the previous verified production deployment (`vercel promote <previous-deployment-url>` or Vercel dashboard **Instant Rollback**).
2. **Database Rollback:** Keep schema migrations backwards-compatible (additive). If a migration must be reversed, restore the pre-deploy Neon branch created in Step 4 and update `DATABASE_URL` / `DIRECT_DATABASE_URL` if needed before re-enabling traffic.

---

## 9. Live Deployment Status & Remaining Owner Actions

- **Completed (2026-12-23):**
  - Vercel project `timothy-solomons-projects/one-more-storey` linked to `tsolomon89/one_more_storey` (`main`) and deployed live at **`https://one-more-storey.vercel.app`** (`iad1`).
  - Dedicated Neon PostgreSQL database **`one-more-storey-db`** (`iad1`) provisioned, connected across `Production`, `Preview`, and `Development`, and migrated (`0001_initial.sql`, 20/20 tables verified).
  - Server-only secrets (`SESSION_SECRET`, `OMS_COOKIE_SECURE`, `OPENLIBRARY_USER_AGENT`, `APP_ORIGIN`) configured on Vercel with zero test/capture flags.
  - Full 15/15 live Playwright E2E suite (`scripts/e2e-live.mjs`) verified over HTTPS against live Neon (including live Open Library search) and torn down cleanly (`families=0, accounts=0, _oms_migrations=1`).
- **Remaining Owner Actions:**
  - Run `npm run parent:create` against Production Neon (`DATABASE_URL_UNPOOLED` / `DIRECT_DATABASE_URL`) to provision the real family parent account, then create reader logins at `https://one-more-storey.vercel.app/parent/readers`.
  - Optionally add `GOOGLE_BOOKS_API_KEY` on Vercel if Google Books discovery is desired alongside Open Library.
  - Perform physical-device iPhone Safari & Home Screen standalone installation check on `https://one-more-storey.vercel.app`.
