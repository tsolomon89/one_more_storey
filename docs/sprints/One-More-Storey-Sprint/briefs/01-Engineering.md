# Engineering prompt · Build a real application from an empty root

Use the first three sections to get a reproducible local app running. Complete the remaining work alongside the product flows. Continue with the other briefs without waiting.

## Default architecture

Use one application at R. Recommended defaults are a supported Node LTS, npm with a single committed lockfile, stable Next.js App Router, TypeScript strict mode, React, accessible HTML, CSS and SVG, and PostgreSQL with typed migrations. A reasonable starting choice is Drizzle and a Postgres driver compatible with the chosen host and real transactions. Use maintained authentication and password libraries and server-backed sessions. Use a unit test runner and Playwright for browser tests. Choose mutually compatible, maintained versions at execution time. Verify the actual installed APIs. If the environment requires an alternative, document how it meets the same runtime and verification requirements. No external AI runtime is necessary.

The repository is nonempty because it contains this sprint. Initialise package and config files in place or scaffold into a temporary sibling directory and selectively bring over the app files. Do not relocate or replace docs, create a nested Git repo or blindly import a template. Keep server-only code outside the client graph. Remove sample pages, badges and default starter graphics. Use src/app for routes and sections for server, domain, rendering, artwork, catalogue and tests. Prefer a small number of clear modules over a second framework.

## First successful run

- Inspect existing files, tooling and port availability. Establish the root package, source control ignores, lockfile, type checker, linter, test runner, dev server, error boundary and production build. Confirm the initial page in an actual browser.
- Provide a working fresh-machine path on Windows. Support local Postgres or a project-specific disposable database with a persistent development volume. Provide compose configuration if useful. If Docker is unavailable use an available local PostgreSQL service or a compatible embedded development adapter with a file-backed store. Never require an external paid service for the first run. Exercise concurrency and integration against real Postgres when available and state any remaining differences.
- Provide explicit non-destructive migration and first-parent commands. A local runner may create random per-install secrets in a gitignored file with restricted permissions. Never ship a shared password. Accept parent credentials through an interactive masked prompt or a secure provisioning mechanism. Reject a second bootstrap of the same account. The parent signs in and creates or resets two reader logins through the interface. Allow additional privately provisioned readers. Do not put the children's real identities in source, captures or default data.
- Provide isolated fixtures for tests and screenshot generation, including two synthetic readers, a parent and multiple save states. Require explicit development or test mode and an isolated database. Separate databases for parallel tests. Prevent seed, fixture and reset methods from operating on production. No hidden demo accounts, credential dumps or publicly reachable QA routes.
- Root README must document prerequisites, Windows PowerShell commands, environment setup, database start, migration, first account, starting/stopping, tests, importing fixtures and a normal family workflow. Verify the commands in a clean local directory and fresh database.

## Configuration

Copy the values of design/Spec/balance.json into typed, validated runtime configuration under R. Strip source board paths from runtime objects and replace with actual vector asset IDs. Initialise versioned family settings once, then use the current saved version as authority. Do not read the sprint at runtime or reset edited settings on each deploy. Keep the sprint fixture immutable and test default values against it. Validate increasing contiguous bands, integer amounts, zero starter threshold, 15 ordered unlock entries, and category tiers. Store multipliers as an exact quarter-unit ratio for scoring. Keep settings edits parent-only and show the effects before confirming.

Supply .env.example with descriptions, safe placeholders and whether each setting belongs to local, test, preview, production or art generation. Include database connection for app and migrations, session secret, trusted origin, provider keys if required, and test-only flags. Read secrets only on the server or in development tooling. Do not put provider secrets, account IDs or test URLs in browser-exposed variables. The app must build from its own source with the sprint and all evidence excluded. Use .gitignore, .vercelignore and build excludes as appropriate. Verify production bundles, static output and server traces contain none of the sprint, private config, test fixtures or development tooling.

## Persistent model and invariants

Implement the records in design/Spec/05-Platform-and-tests.md. Prefer foreign keys, uniqueness, scoped queries, robust serialisation and bounded transaction retries where needed. Keep audit history readable without duplicating secrets.

| Domain | Enforce |
| --- | --- |
| Accounts and roles | Parent, reader and family scope. Unique login and independent shareable player ID. Sessions expire, sign-out and credential reset invalidate them. |
| Catalogue | Stable work identity plus editions, provider aliases, ISBNs, author/series IDs, format, source of word count or chosen band. Keep private family corrections scoped. Preserve existing reading history when matching duplicate editions. |
| Reading | At most one active attempt for a reader/work. Progress belongs to the attempt. A confirmed finish has a permanent unique attempt ID and per-reader work ordinal even when pending. Independent favourites and saved list. |
| Economy | One immutable grant per completed attempt once priced. Ledger records reference their cause. One purchase per reader/design. A retried operation has the same effect and response. Same request ID with a different payload is an error. |
| Milestones | Grant by **ordinal milestone**, unique per reader. Repricing thresholds never reissues spent keys. One claim per granted ordinal and per selected room. Living Room is a starter grant already claimed. |
| Décor | Catalogue design, ownership, compatible positions and equipped IDs. A room layout carries a revision. Prevent silent stale overwrites. Store rendered choices independently of any currently previewed option. |
| Treasures | One grant per reader/achievement with counted reading contributions. Correcting an exact count adjusts its contribution only once. |
| Visits | Separate owner policy, secret hash, revocation version, short-lived scoped grant and private shelf flag. Never expose a database row directly as guest JSON. |

Confirming a finish is one authenticated operation. Lock or otherwise serialise changes for the reader, check ownership and active attempt, reconcile any retry, validate the displayed quote, record the completion, award or mark pending, grant all thresholds and treasures, commit, then notify. Keep network requests outside that transaction. A simultaneous second call with a different operation ID must still find the same attempt. A preview or stale quote cannot create a debit. Charge and equip together. On failed saves show an actionable retry, retain the intended change and reconcile on reconnect. A page reload or a switch of device reads authoritative committed state. Avoid optimistic confirmation before commit.

## Boundaries

- Use secure password hashing through a maintained library, protected HTTP-only cookies, appropriate same-site and HTTPS settings, server-side access checks for every query and command, origin or CSRF protection for writes and bounded sign-in and visit attempts. Use parameterised queries and strict input validation. Never cache a personalised response publicly or record secrets or reading histories in analytics. Do not rely on a client-selected user ID or a hidden button for permissions.
- A parent's scope covers their family only. Readers can change only their own records. The visitor grant allows only the owner's redacted house projection. No login password is requested to visit a house. Guests can never operate the host's account. Explicitly map every allowed guest field.
- Book discovery has timeouts, cache controls according to provider terms, request deduplication, graceful offline errors, attribution and backoff. Present provider text as text. Validate expected cover hosts and media, never accept arbitrary fetch targets. Serve a local fallback cover when missing. Keep the reading history functional during catalogue outages.
- Design a mobile-first standalone web app. Include a manifest, title, theme, proper icons including iPhone home icon derived from the SVG mark, safe area insets and portrait and landscape support. Never cache private pages or queue duplicate financial changes in a service worker. A connection is required for confirmed writes. Offline messaging and retry are sufficient. Do not claim device tests based on a browser emulator.

## Official reference starting points

Check the selected runtime and versions against [Next.js authentication](https://nextjs.org/docs/app/guides/authentication), [web app manifest](https://nextjs.org/docs/app/guides/progressive-web-apps), [Vercel storage](https://vercel.com/docs/storage), [deployment exclusions](https://vercel.com/docs/deployments/vercel-ignore), [Open Library usage limits](https://openlibrary.org/developers/api), [Google Books](https://developers.google.com/books/docs/v1/using), [Apple Home Screen](https://support.apple.com/en-gb/guide/iphone/iphea86e5236/ios) and the security references in the supplied kit. Keep the supplied product decisions even if a tutorial suggests more features.
