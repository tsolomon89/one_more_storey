# One More Storey — Implementation Status

- **Date:** 2026-12-23
- **Current Phase:** **Full-Graphics Overhaul COMPLETE & Verified Locally (`round = final`, 318/318 SVGs Improved, 0 Retained, 0 Issues)** — ready for offline archive inspection (`artifacts/oms/OMS-Graphics-Results.zip`); no remote push or production redeploy performed yet.
- **Next Exact Action:** Inspect the packaged offline galleries inside `artifacts/oms/OMS-Graphics-Results.zip`; when ready to ship the graphics overhaul, commit and deploy to Vercel, then verify on a physical iPhone Safari / Home Screen install.

---

## Environment & Tooling Record

- **OS / Shell:** Windows (PowerShell 5.1 — `;` command chaining only)
- **Node.js / npm:** `v24.9.0` / `11.6.0` (`package-lock.json` locked, `sharp 0.35.6` / `libvips 8.18.8` / `librsvg 2.63.4`)
- **Playwright Engines Verified on Windows:** Chromium (`161.0.8219.4`, v1260) and WebKit (`27.2`, v2413) — both verified across `390×844` phone, `1440×960` laptop, `320×640` narrow phone, `2×` DPR, and `prefers-reduced-motion: reduce`.
- **Prior Baseline Preserved:** Original sprint outputs archived intact at `artifacts/oms/prior-sprint-backup/`; all 107 packaged sprint inputs verified unmodified via `check.mjs`.
- **Live Hosting & Managed Database (Prior Release — Unchanged Locally):** Vercel (`https://one-more-storey.vercel.app`, `iad1`) + Neon PostgreSQL (`one-more-storey-db`, 20/20 tables migrated). Local dev/tests use file-backed `@electric-sql/pglite` (`.data/oms-pglite`) or isolated `:memory:` DBs; production fail-closed guard verified (`404` on `/capture/*`).

---

## Full-Graphics Pilot Decision & Architecture Summary

- **Living Room Three-Method Pilot (`artifacts/oms/full-graphics/pilot/reviews/r2/portable/index.html`):**
  - `base` (Repo Control, `assessed`): **39.0 / 39.0** (`MAE 3.25 / 3.41 pp`, `17.7 KB` Brotli)
  - Earlier static reference study (`Strawberry-Sunday.svg`, Look A only): *~62.5* (`MAE 1.632 pp`)
  - `drawn` (Method A · Procedural Authored SVG, `assessed`): **88.5 / 88.5** (`MAE 0.48 / 0.62 pp`, `386.9 KB` raw / `65.5 KB` Brotli, `0 px` RAM, `2,508` DOM nodes)
  - `layered` (Method B · Layered SVG, `proxy`): **91.0 / 91.0** (`MAE 0.26 / 0.29 pp`, `536.7 KB` raw / `99.0 KB` Brotli, `0 px` RAM, `2,971` DOM nodes — native Gemini `svg_layering` API was unavailable locally, executed honestly as independent model-authored fallback)
  - `hybrid` (Method C · Painted Layers + SVG, `assessed`): **95.5 / 93.5** (mean **94.5**, `MAE 0.68 / 0.45 pp`, `684.0 KB` 15 WebPs / `667.4 KB` Brotli, `17.19 MB` RGBA RAM, `29` DOM nodes — local painted-layer isolation fallback; no external image-gen API available)
- **Production Decision:** Preserve the strict **pure editable SVG production contract** (`0` rasters, `0` decoded bitmap RAM, `0/3` cold blank frames vs `1/3` laptop / `2/3` phone on uncached `hybrid`, `10.3–11.9 ms` 30-swap median vs `25.5 ms` on `hybrid`) by synthesizing all three routes into `src/artwork/storybook.ts` + all 15 room modules and 5 shared modules. Production Living Room achieved **`91 / 91` (`beatsStudy: true` across 6/6 regions, `0.375 / 0.397 pp` MAE — `8.7× / 8.6×` better than Base and `4.4×` tighter than `Strawberry-Sunday.svg`, 0 flags)**.
- **Full Coverage (`318 / 318` Registered SVGs + `9 / 9` Extra Surfaces — `0` Retained):**
  - **243 room SVGs** across all 15 rooms / 30 looks (`src/artwork/rooms/*.ts`), built on shared pure-SVG storybook primitives (`src/artwork/storybook.ts`).
  - **75 shared SVGs** across `architecture.ts` (12), `detail.ts` (31), `interface.ts` (15), `library.ts` (9), and `awards.ts` (8).
  - **9 extra inline/renderer/icon surfaces:** `AppShell.tsx`, `StorybookChrome.tsx`, `BookCoverView.tsx`, `src/server/catalogue/covers.ts`, `LivingRoomShelf.tsx`, `HouseCutaway.tsx` (`hideShellOverlay` eliminates duplicate cutaway room frames), `RoomScene.tsx`, `SvgAssetView.tsx` (hardened fallback ID scoper), and `public/icons/icon.svg` + `scripts/build-icons.mjs` (`icon-512.png`, `icon-192.png`, opaque full-bleed `apple-touch-icon.png`).

---

## Room-by-Room Final Scorecard (15 / 15 Rooms · 30 / 30 Looks Verified)

Every single look beats `base` by **`1.9×–9.5×`** on landmark MAE (`artifacts/oms/full-graphics/measure/final/residuals.json`), scores **`91–94 / 100`**, and passes all `16/16` A/B pair swaps (`240` pair combos + `1,664` cross-room shop previews across `221` sheets):

| # | Room | Storey / Family | Final Score (A / B) | Landmark MAE `before -> after` (A) | Landmark MAE `before -> after` (B) | Notes / Intentional Swap Trade-Offs |
| ---: | --- | --- | :---: | --- | --- | --- |
| 01 | **Living Room** | S1 · Traditional | **91 / 91** | `3.249 -> 0.375 pp` (`8.7×`, 0 flags) | `3.407 -> 0.397 pp` (`8.6×`, 0 flags) | **`beatsStudy: true`** (6/6 regions beat `Strawberry-Sunday.svg` `1.632 pp`); live 5-shelf working bookcase (`SHELF_BASELINES=[151..559]`) |
| 02 | **Enchanted Library** | S1 · Magical | **91 / 93** | `2.151 -> 0.530 pp` (`4.1×`, 0 flags) | `2.694 -> 0.668 pp` (`4.0×`, 0 flags) | Raised circular arch, open glowing Look B book, physically separate `plant` & `lantern`; Look B lifted to 93 after Phase 5 `detail-plant-woodland-fern` |
| 03 | **Reading Room** | S1 · Creative | **92 / 92** | `3.437 -> 0.587 pp` (`5.9×`, 1 flag) | `3.450 -> 0.811 pp` (`4.3×`, 1 flag) | Twin arched windows `<0.2 pp`; bench plinth `-0.13 pp`; `Book basket` & `Daisy pitcher` both grounded on 3-leg oak stool |
| 04 | **Bedroom** | S2 · Traditional | **91 / 91** | `6.490 -> 0.994 pp` (`6.5×`, 1 flag) | `4.595 -> 0.853 pp` (`5.4×`, 1 flag) | 3/4 turned bed frames + masked front posts (`contact` `2.98 / 2.83 pp` unified so both quilts drape cleanly with 0 doubled bedding) |
| 05 | **Cloud Bedroom** | S2 · Magical | **92 / 93** | `3.852 -> 0.591 pp` (`6.5×`, 0 flags) | `2.758 -> 0.502 pp` (`5.5×`, 0 flags) | Layered canopies, lit pillows, rugs fully visible under both cloud beds |
| 06 | **Dream Bedroom** | S2 · Creative | **92 / 92** | `5.385 -> 0.960 pp` (`5.6×`, 1 flag) | `4.061 -> 0.789 pp` (`5.1×`, 1 flag) | Deep lit treehouse & sailboat alcoves, grounded slides, all 3 pairs `<= 1.9 pp` |
| 07 | **Kitchen** | S3 · Traditional | **93 / 93** | `1.956 -> 0.977 pp` (`2.0×`, 1 flag) | `3.500 -> 1.445 pp` (`2.4×`, 1 flag) | Restored island-to-cooker floor depth, hammered copper pans & wall shadows, shared island bay (`island` `4.60 pp` on B) |
| 08 | **Potion Kitchen** | S3 · Magical | **94 / 94** | `2.333 -> 0.543 pp` (`4.3×`, 0 flags) | `2.432 -> 0.699 pp` (`3.5×`, 0 flags) | Strongest tied overall score; velvety tinted steam plumes, reflective cauldrons, dual-contrast transparent bottles |
| 09 | **Art Studio** | S3 · Creative | **93 / 92** | `3.529 -> 0.401 pp` (`8.8×`, 0 flags) | `3.469 -> 0.480 pp` (`7.2×`, 0 flags) | Restored brush pot on right stool, hanging linocuts, dappled shadows, 0 flags both looks |
| 10 | **Playroom** | S4 · Traditional | **93 / 93** | `2.883 -> 1.174 pp` (`2.5×`, 1 flag) | `4.937 -> 0.986 pp` (`5.0×`, 1 flag) | Populated rabbit/fox puppet theatre readable on phone (`354px`), gathered curtains, shared shelf height (`fixed-feature` `6.20 pp` on A) |
| 11 | **Secret Garden** | S4 · Magical | **92 / 93** | `3.452 -> 0.533 pp` (`6.5×`, 0 flags) | `4.510 -> 1.047 pp` (`4.3×`, 0 flags) | Multi-tiered foxgloves/ferns/wisteria, clear stepping-stone path, arch-anchored lanterns, 0 flags both looks |
| 12 | **Music Room** | S4 · Creative | **93 / 93** | `3.167 -> 1.698 pp` (`1.9×`, 1 flag) | `3.600 -> 1.187 pp` (`3.0×`, 1 flag) | Glossy ebony grand & painted upright pianos, matched stool heights (`pair/contact` `0.71 / 0.49 pp`; shared wall painting centered at midpoint `7.64 / 8.02 pp`) |
| 13 | **Conservatory** | S5 · Traditional | **92 / 93** | `4.105 -> 1.234 pp` (`3.3×`, 1 flag) | `6.696 -> 0.702 pp` (`9.5×`, 1 flag) | Largest geometric leap (`9.5×` on Look B); garden canopy beyond glass, interlocking wicker/cane, dual-anchor stand/basket; noted board-inherent overlap on `planter-b × garden-display-a` |
| 14 | **Observatory** | S5 · Magical | **94 / 94** | `4.237 -> 0.525 pp` (`8.1×`, 0 flags) | `4.274 -> 0.527 pp` (`8.1×`, 0 flags) | Strongest tied overall score; translucent watercolor aurora, deep starfield, unobstructed eyepieces, 0 flags both looks |
| 15 | **Rooftop Garden** | S5 · Creative | **93 / 92** | `3.586 -> 0.673 pp` (`5.3×`, 1 flag) | `9.415 -> 4.828 pp` (`2.0×`, 1 flag) | Distant village skyline & pergola florals; Look B `accessory` (`27.03 pp`) intentionally unified onto shared tabletop bay so `Tea set` & `Picnic basket` stay 100% grounded across all 16/16 swaps (`seating/pot/fixed-feature <= 1.68 pp`) |

- **Strongest Looks:** `Observatory` (`94/94`, `0.525/0.527 pp`, 0 flags), `Potion Kitchen` (`94/94`, `0.543/0.699 pp`, 0 flags), `Living Room` (`91/91`, `0.375/0.397 pp`, 0 flags, `beatsStudy: true`), `Art Studio` (`93/92`, `0.401/0.480 pp`, 0 flags), `Cloud Bedroom` (`92/93`, `0.591/0.502 pp`, 0 flags).
- **Weakest / Most Trade-Off-Sensitive Looks:** `Rooftop Garden Look B` (`92/100`, `4.828 pp` MAE due to shared tabletop bay swap unification), `Music Room Look A` (`93/100`, `1.698 pp` MAE due to shared midpoint wall painting), `Kitchen Look B` (`93/100`, `1.445 pp` MAE), `Bedroom Look A` (`91/100`, `0.994 pp` MAE), `Conservatory Look A` (`92/100`, `1.234 pp` MAE).

---

## Final Verification Gates & Outcomes (`round = final`)

| Gate / Command | Exit Code | Verified Outcome |
| --- | ---: | --- |
| `npm run typecheck` | 0 | 0 TypeScript errors |
| `npm run lint` | 0 | 0 errors, 1 non-blocking unused-var warning (`src/artwork/rooms/dream-bedroom.ts:396 'bx'`) |
| `npm test` | 0 | 4/4 suites, **119 / 119** unit & domain tests PASS (`full-graphics.test.ts` 21/21, `svg-scoping-and-renderers.test.ts` 6/6) |
| `npm run test:integration` | 0 | 5/5 suites, **12 / 12** isolated-DB transactional integration tests PASS |
| `npm run art:export` | 0 | **318 / 318** standalone SVGs exported to `artifacts/oms/svg/` (`155/155` contract IDs, 15 rooms) |
| `npm run art:check` | 0 | **318 / 318** production SVGs PASS strict XML/tag/ref/safety validation (`0` rasters, `0` duplicate IDs) |
| `node scripts/build-icons.mjs` | 0 | Regenerated `public/icons/icon.svg` + `icon-512.png` (`512×512`), `icon-192.png` (`192×192`), opaque `apple-touch-icon.png` (`180×180`) |
| `npm run build` + clean-bundle audit | 0 | Clean production build (`BUILD_ID=Dn1hHjgh6_JAIAv9e4C9O`); **86 client / 235 server files, 0 leaks** |
| `npm run test:e2e` (standard) | 1 | Known Node 24 Playwright CJS `import.meta` limitation (see Honest Limitations below) |
| `$env:NODE_OPTIONS='--import tsx'; npm run test:e2e` | 0 | **12 / 12** E2E tests PASS (`chromium-phone`, `chromium-laptop`, `webkit-phone`) |
| `node artifacts/oms/full-graphics/pilot/bench/ui-acceptance.mjs` | 0 | **29 / 29** live Chromium + WebKit `27.2 @ 2×` DPR + `320px` + reduced-motion UI checks PASS (`0` console/5xx/duplicate-ID errors; `/api/assets/synthetic-fallback-test` HTTP 200 escaped SVG; 15-room cutaway `12,614` nodes in `754ms` Chromium / `811ms` WebKit) |
| `node docs/sprints/OMS-Full-Graphics/tools/house.mjs capture/attach/compare final` | 0 | **491 comparisons** (`318` assets + `62` scenes + `111/111` app PNGs + 10 extras) at `atlas/reviews/final/index.html` |
| `node docs/sprints/OMS-Full-Graphics/tools/swaps.mjs final all both` | 0 | **1,904 swap renders** (`15` rooms, `240` pairs, `1,664` shop previews, `239` unique items) across **221 sheets** at `swaps/final/index.html` |
| `node docs/sprints/OMS-Full-Graphics/tools/landmarks.mjs report final` | 0 | **30 / 30** looks verified in `measure/final/{observations,residuals}.json` (`0` regressions) |
| `node docs/sprints/OMS-Full-Graphics/tools/house.mjs verify final` | 0 | **0 outstanding checks** (`assets: 318 improved / 0 retained`, `surfaces: 9/9`, `scenes: 62/62`, `ui: 111/111`, `issues: []`) |
| `node docs/sprints/One-More-Storey-Sprint/tools/review.mjs --final` | 0 | **PNGs 111/111 \| SVGs 318/318 \| Issues 0** (`artifacts/oms/notes.json` 77/77 fresh matching digests) |

---

## Honest Limitations & Residual Notes

1. **No External Image-Gen / Native Layered-SVG API in Local Environment:** During the Living Room pilot, neither a live external image-generation API nor a native `gemini-nano-banana-3` `svg_layering` API was available. Method B (`layered`) was executed and honestly tagged `proxy` (independent model-authored SVG fallback), and Method C (`hybrid`) used local painted-layer isolation + WebP packaging. Production uses 100% deterministic editable pure SVG (`0` proxy dependencies, `0` external generation calls).
2. **Playwright on Node 24 LTS:** Standard `npm run test:e2e` encounters Playwright's Node 24 CJS `import.meta` loader error; running with `$env:NODE_OPTIONS='--import tsx'; npm run test:e2e` passes `12/12` cleanly across Chromium and WebKit.
3. **No Physical iPhone Hardware Tested:** Playwright WebKit `27.2` at `390×844 @ 2×` DPR, `320px` narrow portrait, and opaque `180×180` `apple-touch-icon.png` were verified on Windows; physical iPhone Safari safe-area insets, virtual keyboard scroll, and Home Screen launch remain external real-device checks.
4. **Non-Blocking Lint Warning:** `npm run lint` exits `0` with one minor unused-variable warning (`src/artwork/rooms/dream-bedroom.ts:396 'bx'`), left untouched post-capture to preserve locked `final` source hashes.
5. **Local Deliverable Only (No Push / Deploy):** Final results are packaged locally at `artifacts/oms/OMS-Graphics-Results.zip` without pushing to GitHub or deploying to Vercel.

---

## Evidence & Documentation Paths

- Root guide: `README.md`
- Architecture reference: `docs/implementation/ARCHITECTURE.md`
- Gameplay specification: `docs/implementation/GAMEPLAY.md`
- Artwork pipeline & 318-SVG authoring guide: `docs/implementation/ART-PIPELINE.md`
- Deployment runbook (Vercel + Neon): `docs/implementation/DEPLOYMENT.md`
- Full-graphics overhaul log: `docs/qa/one-more-storey/graphics-progress.md`
- Offline results archive (local deliverable): `artifacts/oms/OMS-Graphics-Results.zip`
- Local galleries: `artifacts/oms/index.html`, `artifacts/oms/full-graphics/atlas/reviews/final/index.html`, `artifacts/oms/full-graphics/pilot/reviews/r2/portable/index.html`, `artifacts/oms/full-graphics/swaps/final/index.html`
