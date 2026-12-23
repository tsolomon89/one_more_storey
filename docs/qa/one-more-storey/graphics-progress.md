# One More Storey — Full Graphics Progress Log

Persistent work log for `docs/sprints/OMS-Full-Graphics/RUN.md` (format per `RESUME.md`). No private data or credentials.

---

## Checkpoint 1 — Start (Preflight, Frozen Controls & Live Source Discovery)

- **Date**: 2026-12-23
- **Git Branch & Revision**: `main...origin/main` at `6595fd672f667bd2c9352b865e0d189a80596065`
- **Pre-existing Working Tree Edits**: Clean on all tracked files (`?? docs/sprints/OMS-Full-Graphics/` untracked sprint kit only). All prior tracked QA files under `docs/qa/one-more-storey/` preserved intact. Pre-existing `artifacts/oms/` (`notes.json`, `current.json`, `index.html`, `manifest.json`, `report.json`, `captures/`, `svg/`, `studies/`) archived to `artifacts/oms/prior-sprint-backup/` before regeneration.
- **Source Drift vs `contracts/inventory.json`**: **Zero drift.**
  - `inventory.assets`: 318/318 IDs match live `src/artwork/registry.ts` (0 missing, 0 added, 0 baseline SVG SHA-256 mismatches; 155/155 original contract IDs present).
  - `inventory.other`: 8/8 files present with exact SHA-256 matches.
  - `house.mjs capture base` tracked source digest (`src/` + `public/`): `a2523f7b302c9111b465c102a895d202e0b25596f5738421038ae3eefe36ca8e`.
- **Environment & Browser Build**:
  - OS / Shell: Windows (PowerShell 5.1)
  - Node / npm: `v24.9.0` / `11.6.0`
  - Playwright Chromium: `161.0.8219.4` (`C:\Users\Audna\AppData\Local\ms-playwright\chromium-1260\chrome-win64\chrome.exe`)
  - `sharp`: installed (`0.35.6`, `libvips 8.18.8`, `librsvg 2.63.4`)

### Preflight & Baseline Freeze Verification (All Exit Code 0)

| Step | Command | Result |
| --- | --- | --- |
| Sprint checksums | `node docs/sprints/OMS-Full-Graphics/tools/check.mjs` | Exit 0 — Verified 107 packaged inputs |
| Art validator | `npm run art:check` | Exit 0 — 318 SVG assets valid, 155/155 contract IDs |
| SVG export | `npm run art:export` | Exit 0 — 318 standalone SVGs exported to `artifacts/oms/svg/` |
| Atlas base capture | `node docs/sprints/OMS-Full-Graphics/tools/house.mjs capture base` | Exit 0 — 318 previews, 62 compositions, 9 surface checks |
| Full app capture | `npm run art:capture` | Exit 0 — 111 contract PNGs + 10 extra trouble-case PNGs |
| Atlas UI attach | `node docs/sprints/OMS-Full-Graphics/tools/house.mjs attach base` | Exit 0 — 111/111 app shots attached to `base` |
| Pilot init | `node docs/sprints/OMS-Full-Graphics/tools/lab.mjs init` | Exit 0 — `candidates/{drawn,layered,hybrid}/` ready |
| Pilot base capture | `node docs/sprints/OMS-Full-Graphics/tools/lab.mjs capture base` | Exit 0 — 22 captures frozen in `pilot/runs/control/base/` |
| Pilot R1 gallery | `node docs/sprints/OMS-Full-Graphics/tools/lab.mjs gallery r1` | Exit 0 — Partial R1 gallery + `judgements.json` scaffold |
| Landmarks init | `node docs/sprints/OMS-Full-Graphics/tools/landmarks.mjs init final` | Exit 0 — `measure/final/observations.json` created |

### Frozen Control Paths

- Prior sprint backup: `artifacts/oms/prior-sprint-backup/`
- Atlas baseline (`318` assets, `62` scenes, `111` UI shots): `artifacts/oms/full-graphics/atlas/runs/base/`
- Baseline extra trouble cases (`10` PNGs): `artifacts/oms/full-graphics/atlas/base-extras/`
- Pilot lab frozen baseline (`22` PNGs): `artifacts/oms/full-graphics/pilot/runs/control/base/`
- Pilot lab R1 review scaffold: `artifacts/oms/full-graphics/pilot/reviews/r1/`
- Geometry measurements: `artifacts/oms/full-graphics/measure/final/observations.json`

### Live Artwork & Graphics Source Discovery (Full Checkout Scan)

Scanned all 190 non-doc source/asset/config files across the entire repository outside `node_modules`, `.next`, `docs/sprints`, `artifacts`, `playwright-report`, `test-results`, `.git`, and `.data`.

1. **Registered SVG Registry (`318` assets across 20 source modules — exact match to `inventory.assets`)**:
   - 15 room modules (`src/artwork/rooms/*.ts`): `15` `room-shell` + `90` `room-pair` + `138` `room-support` = **243 room assets**.
   - 5 shared modules (`src/artwork/shared/{architecture,awards,detail,interface,library}.ts`): `12` architecture + `8` awards + `31` detail + `15` interface + `9` library = **75 shared assets**.
2. **Bundled Extra Surfaces (`8` files in `inventory.other` — all exact hash matches)**:
   - `src/components/AppShell.tsx` — 4 inline SVG nav icons (`HouseIcon`, `BooksIcon`, `TreasureIcon`, `SignOutIcon`).
   - `src/components/StorybookChrome.tsx` — 3 inline SVG icons (`BrassStarIcon`, `LeafSprig`, `BrassKeyIcon`) + CSS arch/ribbon chrome.
   - `src/rendering/BookCoverView.tsx` — CSS fallback book cover + inline SVG `showGoldenBookmark` ribbon overlay.
   - `src/server/catalogue/covers.ts` — server-generated SVG string (`renderLocalFallbackCoverSvg`).
   - `src/rendering/LivingRoomShelf.tsx` — dynamic book spines, `specialBookcaseStyle` gilded frame/star, and inline SVG Golden Bookmark with tassel over `architecture-bookshelf-empty`/`-spines`.
   - `src/rendering/HouseCutaway.tsx` — 1200×2060 composite SVG (`twilight`, `roof`, lawn rect `#6F9744`, `shell`, 15 nested room/curtain bays, `plinth`, title ribbon + `<text>`).
   - `src/rendering/RoomScene.tsx` — 1000×800 composite SVG (arch `clipPath`, `base-backdrop` wall/floor rects, z-ordered `shell`, equipped slots, dynamic shelf, standalone treasures, foreground `shellOverlay`).
   - `public/icons/icon.svg` — standalone 128×128 master PWA SVG icon (`2,976` bytes).
3. **Additional Live-Discovered Graphic / Wrapper / Icon Surfaces (outside `inventory.other`)**:
   - `src/rendering/SvgAssetView.tsx` — **automatically added as surface #9 by `house.mjs`**. Wrapper rendering `<svg>` (`SvgAssetView`) and nested `<svg>` (`NestedSvgAssetLayer`) with `{{id}}` namespacing (`resolveSvgAssetBody`). Emits all 318 registered assets; verify no duplicate IDs/clip regressions.
   - `public/icons/apple-touch-icon.png` (`180×180`, RGBA PNG, `24,004` B), `public/icons/icon-192.png` (`192×192`, RGBA PNG, `25,991` B), `public/icons/icon-512.png` (`512×512`, RGBA PNG, `112,728` B) — static raster PWA icons linked from `src/app/layout.tsx` and `src/app/manifest.ts`. **Note**: No standalone icon-build script exists in `scripts/`; must regenerate all 3 PNGs cleanly from updated `public/icons/icon.svg` via `sharp` during shared/icon phase.
   - `src/artwork/tokens.ts` — shared vector builder helpers (`PALETTE`, `STROKE`, `oakFrameDefs`, `brassStarMarkup`, `sparkleMarkup`, `carvedOakRoomOverlay`, `floorPlanksMarkup`, `decorativeBookRow`, `castShadowEllipse`). Shared edits affect consuming room and shared modules and require revisiting affected scenes.
   - `src/rendering/ItemStrip.tsx` & `src/rendering/artwork-client.ts` — client rendering wrappers (`ItemStrip` renders 6-item strips via `SvgAssetView`; `artwork-client.ts` resolves `/api/assets/<id>` cover SVGs).
   - `src/app/api/assets/[assetId]/route.ts` — HTTP SVG endpoint serving `buildStandaloneSvg(asset)` or `renderLocalFallbackCoverSvg(title, author)`.
   - `src/app/globals.css` — CSS gradient/wood/parchment/brass chrome styles (`.oms-arch-frame`, `.oms-arch-crown`, `.oms-ribbon`, `.oms-wood-plank`, `.oms-hotspot-btn`, `.oms-shell--twilight`, `body` radial gradients). Zero `mask-image` or `data:image/svg` URIs.
   - `src/artwork/sanitize.ts`, `src/components/CaptureStage.tsx`, `scripts/art-export.mjs`, `scripts/art-check.mjs`, `scripts/art-capture.mjs` — artwork sanitizer, capture fixture harness, and export/check/capture tooling (zero hidden icon generators outside `scripts/`).

### Baseline Benchmark Summary (Recorded by `verifier` in #8)

- Living Room `base` pilot scores: `39.0/100` (Look A), `39.0/100` (Look B).
- Living Room landmark MAE vs `01-Living-Room.png`: `base` Look A = `3.25 pp` (worst `rug` `13.41 pp`), `base` Look B = `3.41 pp` (worst `rug` `13.32 pp`); prior SVG study (`Strawberry-Sunday.svg`) Look A = `1.63 pp` (worst `seat` `3.78 pp`).

---

## Checkpoint 2 — Living Room Pilot (Completed — Round 1 & Round 2 Verified)

- **Date**: 2026-12-23
- **Evidence & Galleries**:
  - Round 1 captures (88 PNGs): `artifacts/oms/full-graphics/pilot/runs/r1/{drawn,layered,hybrid}/` + `control/base/`, review in `artifacts/oms/full-graphics/pilot/reviews/r1/{index.html,judgements.json,visual-review.md}`
  - Round 2 captures (88 PNGs): `artifacts/oms/full-graphics/pilot/runs/r2/{drawn,layered,hybrid}/` + `control/base/`, review in `artifacts/oms/full-graphics/pilot/reviews/r2/{index.html,judgements.json,visual-review.md}`
  - Frozen candidate archives: `candidates/{drawn/archive-r1,layered/archive/r1,hybrid/archive-r1}` (`r2` candidates frozen intact under `candidates/{drawn,layered,hybrid}/`)
  - Portable Round 2 gallery (`portable.mjs r2` exit 0): `artifacts/oms/full-graphics/pilot/reviews/r2/portable/` (`index.html` + `images/`)
- **Verification Outcomes**:
  - `lab.mjs verify r1` -> Exit 1 solely on expected honest proxy flag (`layered is proxy evidence only`); zero hash, schema, completeness, or duplicate errors.
  - `lab.mjs verify r2` -> Exit 1 solely on expected honest proxy flag (`layered is proxy evidence only`); zero hash, schema, completeness, or duplicate errors.
  - `portable.mjs r2` -> Exit 0.

### Pilot Scorecard, Footprints & Provenance (`r1` -> `r2`)

| Method | Actual Format | Provenance & Status | Look A (`r1` -> `r2`) | Look B (`r1` -> `r2`) | Mean (`r2`) | Weaker (`r2`) | Landmark MAE (A / B) | Delivered Footprint & DOM (`a-master`) |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| `base` (Control) | Production SVG (`6595fd6`) | `assessed` — unedited repo control | 39.0 | 39.0 | **39.0** | 39.0 | 3.25 pp / 3.41 pp | Live baseline / 0 px / 1,065 nodes |
| *Earlier Study* (`Strawberry-Sunday.svg`) | Static SVG (ref only) | Reference control (Look A only, non-swappable) | *~62.5* | *N/A* | *N/A* | *N/A* | *1.63 pp (A)* | Static single-file study |
| **`hybrid`** (Method C · Painted Layers + SVG) | 15 transparent `1x` WebP (q92/a100) + lossless `2x` PNG masters in `masters/` | `assessed` — local painted-layer fallback (no external image-gen API available; contour matting, color-unmix defringing, 9-slice arch, quilted surfaces; documented in `candidates/hybrid/provenance.md`) | 83.0 -> **95.5** | 83.0 -> **93.5** | **94.5** | **93.5** | ~0.68 pp / **0.45 pp** | 684.0 KB (15 WebPs) / 4.51M px (17.2 MB RGBA) / 29 nodes |
| **`layered`** (Method B · Layered SVG) | 15 pure editable SVGs (`raw/` & `raw-r2/` preserved) | **`proxy`** — native `gemini-nano-banana-3` `svg_layering` API unavailable in this environment; executed faithfully as independent model-authored SVG fallback (`candidates/layered/provenance.md`; semantic editability proved on `#ornament-strawberry-1` in `r1` & `r2`) | 77.5 -> **91.0** | 78.5 -> **91.0** | **91.0** | **91.0** | **~0.26 pp / ~0.29 pp** | 536.7 KB (15 SVGs) / **0 px** / 2,971 nodes |
| **`drawn`** (Method A · Authored SVG) | 15 pure editable SVGs (`build-drawn.mjs` procedural ESM) | `assessed` — fully deterministic hand-authored procedural SVG (`candidates/drawn/provenance.md`) | 78.0 -> **88.5** | 80.0 -> **88.5** | **88.5** | **88.5** | ~0.48 pp / ~0.62 pp | **386.9 KB** (15 SVGs) / **0 px** / 2,508 nodes |

### Judgement & Phase 3–5 Production Transfer Decision

- **Visual Leader (`assessed`)**: `hybrid` (`94.5 / 100`, weaker `93.5`) — closest painted texture & material fidelity, but would require relaxing the pure-SVG production contract (`art:check` forbids `<image>`/rasters) and carries ~17.2 MB RGBA decoded RAM per room.
- **Strongest Pure-SVG Visual Result (`proxy`)**: `layered` (`91.0 / 100` on both looks, MAE `0.26 / 0.29 pp`) — proves pure editable vector SVG with `0` raster pixels crosses 90/100 on both looks.
- **Strongest Deployable Assessed Pure-SVG Route (`assessed`)**: `drawn` (`88.5 / 100` on both looks, `386.9 KB`, `0` raster pixels, zero proxy caveats).
- **Vs Earlier Study (`Strawberry-Sunday.svg`)**: All three `r2` routes win **6 of 6 regions** (chair/pillow, floor/rug, bookcase/spines, brass light/mushroom/table, window/wall, carving/edges) with zero regressions and 2.4×–6.3× lower MAE on both phone and laptop.
- **Production Synthesis & Transfer Choice**: Preserve the strict pure-SVG production contract (zero production rasters). Synthesize all three routes into real TypeScript sources (`src/artwork/storybook.ts`, `src/artwork/rooms/living-room.ts`, and Living Room shared assets in `detail.ts` / `architecture.ts`): `drawn r2`'s compact procedural generator structure + `layered r2`'s sub-0.3 pp landmark registration (62.6% shallow foreshortened rug viewBox, 26-lobe double-braided rug, flush single-pilaster bookcase + 67 varied leaning spines keeping exact `320x620` live baselines, 3-leg splayed side table, organic rounded oak corner scrolls, seamless `rx=44` bottom-corner oak spandrels, 43-leaf backlit vines, coprime matte colored-pencil velvet tooth) + `hybrid r2`'s warm sunlit colour and bounce-light calibration.
- **Pilot Cost & Rendering Benchmark (`04-Decision.md` — Verified PASS in #70)**: Complete 4-method inventory, Chromium (`1440×960` & `390×844`) + WebKit (`27.2`, `390×844 @ 2×`) cold/warm/30-swap/cutaway perf timings, `0.5×` hybrid thumbnail audit, and 20-cell swap contact sheets recorded in `artifacts/oms/full-graphics/pilot/bench/{inventory.json,perf-report.json,perf-report.md}`. Brotli transfer: `base` `17.7 KB`, `drawn` `65.5 KB`, `layered` `99.0 KB`, `hybrid` `667.4 KB` (`17.19 MB` RGBA RAM vs `0 MB`); 30-swap median on laptop: `8.3 / 11.9 / 10.3 / 25.5 ms` (`0/3` cold blank frames on SVGs vs `1/3` laptop / `2/3` phone on uncached `hybrid`). Live interactive UI acceptance (`ui-acceptance.mjs`) prepared and queued for next idle `.next` build.

---

## Checkpoint 3 — Rooms Progress

| Room | IDs Done / Total | Looks & Strip Status | Surfaces Touched | Score (A / B) | Worst Landmark / Mismatch | Latest Capture Paths | Next Action |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **01 · Living Room** | 8/8 room + 8/8 LR shared (`storybook.ts`, `living-room.ts`, `detail.ts`, `architecture.ts`) | **PASS (`beatsStudy: true`)** — A, B, mixed, strip, 16/16 pairs, 124 shop swaps, empty/8-book shelf | `src/artwork/storybook.ts`, `rooms/living-room.ts`, `shared/architecture.ts`, `shared/detail.ts` | **91 / 91** | Look A MAE `0.373 pp` (worst `tableContact` `1.09 pp`, 0 flags); Look B MAE `0.395 pp` (worst `lamp` `0.89 pp`, 0 flags); **6/6 regions beat study** | `atlas/runs/batch-lr/`, `atlas/reviews/batch-lr/`, `swaps/lr-check/`, `measure/final/observations.json` | Phase 5: fix `detail-curtain-floral-linen` rod height for cross-room compat |
| **02 · Enchanted Library** | 14/14 room (`cal2` + Phase 5 fern verified) | **PASS** — A, B, mixed, strip, 16/16 pairs & 137 shop swaps | `src/artwork/rooms/enchanted-library.ts`, `shared/detail.ts` | **91 / 93** | Look A MAE `0.530 pp` (max `1.73 pp`, 0 flags); Look B MAE `0.668 pp` (max `1.47 pp`, 0 flags); Look B lifted `89 -> 93` after Phase 5 `detail-plant-woodland-fern` | `atlas/runs/final/`, `swaps/final/`, `measure/final/observations.json` | Complete (`final` verified) |
| **03 · Reading Room** | 16/16 room (`cal` verified) | **PASS** — narrowed windows (`<0.1 pp`), grounded bench & 3-leg stool across 16/16 pairs & 127 shop swaps | `src/artwork/rooms/reading-room.ts` | **92 / 92** | Look A MAE `0.587 pp` (5.9× better than Base); Look B MAE `0.811 pp` (4.3× better than Base) | `atlas/runs/final/`, `swaps/final/`, `measure/final/observations.json` | Final gallery sign-off |
| **04 · Bedroom** | 23/23 room | **PASS** — 3/4 bed + masked front posts, 0 doubled bedding across 16/16 pairs & 133 shop swaps | `src/artwork/rooms/bedroom.ts` | **91 / 91** | Look A MAE `0.95 pp` (6.8× better than Base); Look B MAE `0.85 pp` (5.4× better than Base) | `atlas/runs/batch-b1/`, `swaps/bedroom1/`, `measure/final/observations.json` | Final full-house verification |
| **05 · Cloud Bedroom** | 18/18 room | **PASS** — rugs visible under both beds, 16/16 pairs & 85 shop swaps | `src/artwork/rooms/cloud-bedroom.ts` | **92 / 93** | Look A MAE `0.588 pp` (max `1.90 pp`, 0 flags); Look B MAE `0.502 pp` (max `0.95 pp`, 0 flags) | `atlas/runs/batch-b1/`, `swaps/cloud1/`, `measure/final/observations.json` | Final full-house verification |
| **06 · Dream Bedroom** | 16/16 room (`r4` verified) | **PASS** — 16/16 pairs & 93 shop swaps | `src/artwork/rooms/dream-bedroom.ts` | **92 / 92** | Look A MAE `0.964 pp` (5.6× lower than Base); Look B MAE `0.788 pp` (5.2× lower than Base); all 3 pairs `<=1.9 pp` | `atlas/runs/batch-pk/`, `swaps/dream2/`, `measure/final/observations.json` | Final full-house verification |
| **07 · Kitchen** | 17/17 room | **PASS** — island-to-cooker depth, copper pans, 16/16 pairs & 113 shop swaps | `src/artwork/rooms/kitchen.ts` | **93 / 93** | Look A MAE `0.980 pp` (down from `1.956`); Look B MAE `1.446 pp` (down from `3.500`) | `atlas/runs/batch-b2/`, `swaps/kitchen1/`, `measure/final/observations.json` | Final full-house verification |
| **08 · Potion Kitchen** | 20/20 room | **PASS** — velvety steam, cauldrons, crystals, transparent glass, 16/16 pairs & 114 shop swaps | `src/artwork/rooms/potion-kitchen.ts` | **94 / 94** | Look A MAE `0.540 pp` (max `1.76 pp`, 0 flags); Look B MAE `0.700 pp` (max `1.89 pp`, 0 flags) | `atlas/runs/batch-pk/`, `swaps/potion1/`, `measure/final/observations.json` | Final full-house verification |
| **09 · Art Studio** | 16/16 room | **PASS** — brush pot restored, fish linocuts, 16/16 pairs & 133 shop swaps | `src/artwork/rooms/art-studio.ts` | **93 / 92** | Look A MAE `0.400 pp` (max `1.76 pp`, 0 flags); Look B MAE `0.482 pp` (max `1.53 pp`, 0 flags) | `atlas/runs/batch-b1/`, `swaps/studio1/`, `measure/final/observations.json` | Final full-house verification |
| **10 · Playroom** | 16/16 room | **PASS** — populated rabbit/fox puppet stage, 16/16 pairs & 115 shop swaps | `src/artwork/rooms/playroom.ts` | **93 / 93** | Look A MAE `1.174 pp` (down from `2.882`); Look B MAE `0.986 pp` (5× lower than Base) | `atlas/runs/batch-b2/`, `swaps/playroom1/`, `measure/final/observations.json` | Final full-house verification |
| **11 · Secret Garden** | 16/16 room | **PASS** — layered ivy/foxgloves/wisteria depth, 16/16 pairs & 76 shop swaps | `src/artwork/rooms/secret-garden.ts` | **92 / 93** | Stone arch `<=0.4 pp`, lily fountain `<=1.1 pp` | `atlas/runs/batch-b2/`, `swaps/garden1/`, `measure/final/observations.json` | Final full-house verification |
| **12 · Music Room** | 18/18 room | **PASS** — grand & floral upright pianos, 16/16 pairs & 99 shop swaps | `src/artwork/rooms/music-room.ts` | **93 / 93** | Pair/contact MAE `0.71 / 0.49 pp` (shared painting at midpoint) | `atlas/runs/batch-b2/`, `swaps/music1/`, `measure/final/observations.json` | Final full-house verification |
| **13 · Conservatory** | 14/14 room | **PASS** — glasshouse garden depth, wicker/cane weaves, 16/16 pairs & 80 shop swaps | `src/artwork/rooms/conservatory.ts` | **92 / 93** | Look A MAE `1.234 pp` (3.3× better than Base); Look B MAE `0.702 pp` (9.5× better than Base) | `atlas/runs/final/`, `swaps/final/`, `measure/final/observations.json` | Final gallery sign-off |
| **14 · Observatory** | 15/15 room | **PASS** — translucent watercolor aurora, telescopes, 16/16 pairs & 115 shop swaps | `src/artwork/rooms/observatory.ts` | **94 / 94** | Look A MAE `0.525 pp` (0 flags); Look B MAE `0.527 pp` (0 flags, 8.1× better than Base) | `atlas/runs/final/`, `swaps/final/`, `measure/final/observations.json` | Final gallery sign-off |
| **15 · Rooftop Garden** | 16/16 room (`#113` fixed) | **PASS** — village skyline, pergola florals, 16/16 pairs grounded on shared tabletop bay & 120 shop swaps | `src/artwork/rooms/rooftop-garden.ts` | **93 / 92** | Look A MAE `0.673 pp` (5.3× better than Base); Look B MAE `4.828 pp` (2.0× better than Base; unified tabletop bay for 0 floating swaps) | `atlas/runs/final/`, `swaps/final/`, `measure/final/observations.json` | Final gallery sign-off |

---

## Checkpoint 4 — Shared, Inline & Icon Surfaces (All 5 Tracks Complete & Audited)

| Family / Surface | Rendered IDs & Scope | Consumers Rechecked | Evidence Paths | Status |
| --- | --- | --- | --- | --- |
| **Architecture (12 SVGs)** | `src/artwork/shared/architecture.ts` — roof/dome/gable, honey-oak cutaway shell, garden plinth, twilight sky, 3 full-bleed velvet curtains, wisteria door arch, open book panel, preserved room frame & bookshelves (`SHELF_BASELINES=[151..559]`) | `house-complete`, `house-new`, `/login`, `/books/[id]/log`, all 15 bays | `work/shared-architecture/`, `atlas/runs/final/scenes/house-*.png` | **PASS (#127)** |
| **Detail (31 SVGs)** | `src/artwork/shared/detail.ts` — 6 preserved Phase 3 Living Room / Cherry Rug assets + 25 rebuilt floors, wallpapers, arched curtains, lush `detail-plant-woodland-fern`, 3-leg `detail-side-table`, framed pictures, lanterns, plants, furniture | Enchanted Library Look B (now 93/100), Reading Room, Living Room, all 1,664 shop swaps | `work/shared-detail/`, `swaps/final/index.html` | **PASS (#127)** |
| **Library (9 SVGs) + Dynamic Covers** | `src/artwork/shared/library.ts`, `src/rendering/BookCoverView.tsx`, `src/server/catalogue/covers.ts` — heirloom hardcover series, paper/Kindle icons, completion emblem, closed door, guest badge, synchronized 10-seed client/server fallback covers with strict XML escaping | `/books`, `/books/find`, `/books/[id]`, `/books/[id]/log`, `/books/[id]/finish`, `/visits`, `/api/assets/*` | `work/shared-library/`, `atlas/runs/final/ui/` | **PASS (#127)** |
| **Interface (15 SVGs) + App Icons** | `src/artwork/shared/interface.ts`, `public/icons/icon.svg`, `scripts/build-icons.mjs` -> regenerated `icon-512.png` (`512×512`), `icon-192.png` (`192×192`), opaque `apple-touch-icon.png` (`180×180`) | `manifest.webmanifest`, `layout.tsx`, nav/key/star/ribbon chrome across all screens | `work/shared-interface/`, `public/icons/*` | **PASS (#127)** |
| **Awards (8 SVGs) + Inline Chrome & Renderers** | `src/artwork/shared/awards.ts`, `AppShell.tsx`, `StorybookChrome.tsx`, `SvgAssetView.tsx`, `RoomScene.tsx` (`hideShellOverlay`), `HouseCutaway.tsx`, `LivingRoomShelf.tsx`, `ItemStrip.tsx` | `/treasures`, `/treasures/[id]`, `/house`, `/rooms/[id]`, all mobile/laptop shells | `work/shared-awards-chrome/`, `atlas/runs/final/ui/` | **PASS (#127)** |

---

## Checkpoint 5 — Final Verification & Deliverable (**COMPLETE — ALL GATES PASS, 0 ISSUES, 0 RETAINED ASSETS**)

- **Date**: 2026-12-23
- **Final Round**: `final` (locked `.next/BUILD_ID = Dn1hHjgh6_JAIAv9e4C9O`; `0` source changes under `src/`, `public/`, `scripts/`, or `pilot/` after final capture)
- **Final Enchanted Library Score Note**: Following Phase 5 Track 2's upgrade of `detail-plant-woodland-fern`, Enchanted Library Look B rose from `89` to **`93 / 100`** (`final` room score range across all 30 looks: **`91–94 / 100`**).

### Phase 6 Automated Validation, Live UI Acceptance & Independent Sign-Off (`round = final`)

| # | Command / Gate | Exit Code | Verified Output / Counts |
| ---: | --- | ---: | --- |
| 1 | `npm run typecheck` | 0 | 0 TypeScript errors |
| 2 | `npm run lint` | 0 | 0 errors, 1 non-blocking unused-var warning (`src/artwork/rooms/dream-bedroom.ts:396 'bx'`) |
| 3 | `npm test` | 0 | 4/4 test files, **119 / 119** unit & domain tests PASS (`full-graphics.test.ts` 21/21, `svg-scoping-and-renderers.test.ts` 6/6) |
| 4 | `npm run test:integration` | 0 | 5/5 test files, **12 / 12** isolated-DB integration tests PASS |
| 5 | `npm run art:export` | 0 | **318 / 318** standalone SVGs exported (`155/155` contract IDs, 15 rooms) |
| 6 | `npm run art:check` | 0 | **318 / 318** production SVGs PASS (0 rasters, 0 scripts, 0 broken refs, 0 duplicate IDs) |
| 7 | `node scripts/build-icons.mjs` | 0 | Reproducibly generated `public/icons/icon.svg` + `icon-512.png` (`512×512`), `icon-192.png` (`192×192`), opaque `apple-touch-icon.png` (`180×180`) |
| 8 | `npm run build` + clean-bundle audit | 0 | Production build clean (`BUILD_ID=Dn1hHjgh6_JAIAv9e4C9O`); **86 client / 235 server files, 0 leaks** |
| 9a | `npm run test:e2e` (standard) | 1 | Known Node 24 Playwright CJS `import.meta` loader error (`04-Decision.md`) |
| 9b | `$env:NODE_OPTIONS='--import tsx'; npm run test:e2e` | 0 | **12 / 12** E2E tests PASS (`chromium-phone`, `chromium-laptop`, `webkit-phone`) |
| 10 | `node artifacts/oms/full-graphics/pilot/bench/ui-acceptance.mjs` + `write-report.mjs` | 0 | **29 / 29** live interactive UI & perf checks PASS across Chromium (`1440×960`, `390×844`, `320×640`, `2×` DPR, reduced motion) + Playwright WebKit `27.2` (`390×844 @ 2×` DPR + `1440×960`): `0` console/5xx/duplicate-ID errors; `/capture/*` HTTP 404; `/api/assets/synthetic-fallback-test` HTTP 200 strictly XML-escaped (`5,385 B`); 15-room cutaway `12,614` SVG nodes in `754 ms` Chromium / `811 ms` WebKit; `0px` horizontal overflow at `320px` |
| 11 | `node docs/sprints/OMS-Full-Graphics/tools/house.mjs capture/attach/compare final` | 0 | **491 comparisons** (`318` assets + `62` scenes + `111/111` app captures + `10` extras in `atlas/final-extras/`) at `atlas/reviews/final/index.html` |
| 12 | `node docs/sprints/OMS-Full-Graphics/tools/swaps.mjs final all both` | 0 | **1,904 swap renders** (`15` rooms, `240` pairs, `1,664` shop previews, `239` unique items) across **221 sheets** at `swaps/final/index.html` |
| 13 | `node docs/sprints/OMS-Full-Graphics/tools/landmarks.mjs report final` | 0 | **30 / 30** looks verified in `measure/final/{observations,residuals}.json` — all 30 beat `before` by `1.9×–9.5×`, `14/30` with `0` flags, `0` regressions |
| 14 | `node docs/sprints/OMS-Full-Graphics/tools/house.mjs verify final` | 0 | **0 outstanding checks** (`assets: 318 improved / 0 retained`, `surfaces: 9/9 improved`, `scenes: 62/62 improved`, `ui: 111/111 improved`, `beatsStudy: true`, `issues: []`) |
| 15 | `node docs/sprints/One-More-Storey-Sprint/tools/review.mjs --final` | 0 | **PNGs 111/111 \| SVGs 318/318 \| Issues 0** (`artifacts/oms/notes.json` 77/77 fresh matching digests; `artifacts/oms/prior-sprint-backup/` intact) |

### Exact Landmark Residual Summary (`artifacts/oms/full-graphics/measure/final/residuals.json`)

- **All 30/30 looks improved over `before` by `1.9×–9.5×`** (`0` regressions).
- **14/30 looks at `0` flags (`<= 2.0 pp` max edge on every landmark):** `living-room-{a,b}` (`0.375 / 0.397 pp`), `art-studio-{a,b}` (`0.401 / 0.480 pp`), `cloud-bedroom-{a,b}` (`0.591 / 0.502 pp`), `observatory-{a,b}` (`0.525 / 0.527 pp`), `enchanted-library-{a,b}` (`0.530 / 0.668 pp`), `potion-kitchen-{a,b}` (`0.543 / 0.699 pp`), `secret-garden-{a,b}` (`0.533 / 1.047 pp`).
- **29/30 looks at `<= 1.70 pp` MAE (`0.375–1.698 pp`).** Documented intentional cross-swap geometry trade-offs: `rooftop-garden-b` (`4.828 pp`, `accessory` unified onto shared tabletop bay for 16/16 grounded swaps), `music-room-{a,b}` (`1.698 / 1.187 pp`, shared wall painting centered between grand/upright lids), `bedroom-{a,b}` (`0.994 / 0.853 pp`, unified front-post contact for 0 doubled bedding), `conservatory-a` (`1.234 pp`, noted board-inherent overlap on `planter-b × garden-display-a`), `kitchen-b` (`1.445 pp`, shared island bay), `playroom-a` (`1.174 pp`, shared shelf height).

### Final Deliverable & Honest Limitations

- **Packaged Local Archive:** `artifacts/oms/OMS-Graphics-Results.zip` (built & offline-verified via `node artifacts/oms/full-graphics/build-results-zip.mjs --round final --verify` with explicit clean allowlist, SHA-256 manifest, offline HTML/JS link verification across `gallery-final`, `pilot-portable`, and `swaps`, and strict exclusion of `.data/`, `.env*`, secrets, rasters-in-SVGs, and raw proxy outputs). No remote push or deployment executed.
- **Documentation Refreshed:** `README.md`, `docs/implementation/STATUS.md`, `docs/implementation/ART-PIPELINE.md`, `docs/implementation/ARCHITECTURE.md`, and `docs/qa/one-more-storey/graphics-progress.md`.
- **Honest Limitations:** No external image-gen or native Gemini layered-SVG API locally (`layered` honestly marked `proxy`, `hybrid` used local painted-layer isolation; production uses 100% deterministic pure SVG); Playwright on Node 24 requires `NODE_OPTIONS=--import tsx`; WebKit `27.2 @ 2×` DPR tested via Playwright rather than physical iPhone hardware; 1 non-blocking unused-var lint warning (`dream-bedroom.ts:396 'bx'`).
