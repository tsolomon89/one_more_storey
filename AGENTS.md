# One More Storey · project instructions

Work from the repository root. The initial build prompt is [RUN.md](docs/sprints/One-More-Storey-Sprint/RUN.md). Its design kit, spec and contracts are under the same sprint folder. On a fresh checkout read them before making scope decisions. The first five-room study in history is retired. Preserve user edits and more recent authorised decisions.

## Non-negotiable gameplay

- A signed-in child has one personal, expanding 15-room house across five storeys. The Living Room and its functional shelf are always available. Other rooms unlock individually, in the reader's chosen order. Earned choices are durable. Purchases draw only from available points.
- A confirmed finish pays once. No incremental awards, quiz, timer or automatic award at 100%. Use the exact word-count bands and reader-specific 0.75×, 1×, 1.5×, 2× multipliers. Round the first award half up. Each intentional reread earns floor(previous award / 2), eventually zero. Unknown length can be pending. Print and Kindle editions share history for the same work.
- One collection of permanently owned items per reader, reusable across all compatible fixed positions. Both illustrated looks and every room must be attainable. Preserve the distinction between owned, equipped, earned, pending and previewed.
- Visitors present a shareable player ID and an owner-controlled secret separate from login. Default closed, read-only, revocable. Keep books private unless the owner opts into sharing completed covers and titles. No public directory or messages.
- Parent administration stays. No external reward store, seasonal décor, real-money payments or player competition.

## Build discipline

Use strict types, a single validated configuration, database constraints and server-side authorisation. Apply mutations atomically with replay protection. Keep the application and its migrations independent of the sprint directory. Keep secrets, live reader data, diagnostics, large captures, reference boards and design PDFs out of client bundles and production artefacts. Use synthetic test data only. Never commit passwords.

Own the reference-to-SVG workflow. Source artwork must be editable vectors with shared scale, lighting, attachments and stable IDs. Use image-generation AI during development. Never embed a raster in a production SVG or turn a whole concept board into a clickable background. Render and actually inspect the application and the assets on phone and laptop. Fix mismatches, repeat checks, retain evidence. When changing an item, check affected scenes, preview, thumbnail and guest display.

Maintain root README, docs/implementation/STATUS.md, current gameplay and architecture documentation, test coverage and visual evidence as part of delivery. Prefer existing commands and locked dependencies. Re-run relevant checks on every change. Release claims require a current production build, verified behaviour and visual review. Respect later user instructions. Keep historical inputs unchanged and explain any superseding decision in active project docs.
