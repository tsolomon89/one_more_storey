# Capture, correct and deliver

Run from the existing repository root. PowerShell examples use the intended Windows location. Use the pinned lockfile and preferably Node 24. The tools resolve the repository’s own TypeScript loader, React, Sharp and Playwright. Chromium is required. The original kit must remain under `docs/sprints/One-More-Storey-Sprint`. Use the original commands from that location only for the original contract. The new kit never needs to become part of the app.

## 1 · Preflight and freeze the starting build

Check the working tree, local instructions, installed dependencies and active version. If the code moved on, record any legitimate differences against `contracts/inventory.json`. Preserve prior QA files, SVGs, captures and notes before regenerating them. Use a clean, isolated test environment with synthetic accounts and no production credentials. The repository capture script resets `.data/capture-pglite`. Protect any existing database and previous evidence by choosing a clean evaluation checkout or directory. Avoid concurrent builds or tests sharing the same Next output. Bring any resulting production changes back into the intended working tree without losing unrelated work.

Run each command separately and check exit status. Use `npm ci` only where locked dependencies are missing. For a missing browser use `npx playwright install chromium` if available. `OMS_GRAPHICS_CHROME` can point the new tools at an existing compatible Chromium. The repository's stock Playwright tools may still need their own browser installation. Isolate a launcher workaround if needed and record it. When development scripts differ from the reviewed version, adapt a documented local copy of the tool. Keep checks and originals intact.

```powershell
Set-Location 'C:\Development\Projects\one_more_storey'
$Sprint = 'docs/sprints/OMS-Full-Graphics'
$G = 'artifacts/oms/full-graphics'
$H = "$Sprint/tools/house.mjs"
$Lab = "$Sprint/tools/lab.mjs"
$Swap = "$Sprint/tools/swaps.mjs"
$Measure = "$Sprint/tools/landmarks.mjs"
$Old = 'docs/sprints/One-More-Storey-Sprint/tools/review.mjs'
git status --short --branch
git rev-parse HEAD
node --version
node "$Sprint/tools/check.mjs"
npm run art:check
npm run art:export
node $H capture base
npm run art:capture
node $H attach base
node $Lab init
node $Lab capture base
node $Lab gallery r1
node $Measure init final
```

`capture base` runs the registry and SSR scene components. `attach base` copies the 111 required app shots from the original script. Verify first that the capture process completed using the same unedited sources and that its screenshots are fresh. Preserve optional trouble cases separately. Archive earlier evidence if an old run exists. Never overwrite the starting control with a new build. When following the pilot lab, skip commands already completed here.

- `reference/Room-Review.html` is a ready-to-open offline reference. It uses 30 lossless, pixel-checked WebP copies of the starting room renders at `6595fd6`. They show the furnished fixtures. Use its **Load new render** button to test a candidate PNG locally. Choose **Earlier study** only on Strawberry Sunday. These examples remain historical if the checked-out code differs.
- `contracts/art.json` and `contracts/visuals.json` retain their historical paths. This kit resolves each plate under `reference/boards` by filename. `crops.json` contains proportional viewing windows for the two furnished interiors per room. Open the full PNG to see all edges, item groups and labels.
- `contracts/rooms.json` lists the starting slots, looks, dependencies and suggested features. `inventory.json` names every registered drawing, its source and the extra surfaces. Check actual runtime placements because shared assets can have several owners. `baselineSvg` measures the original exported vector file. The new capture also produces a fingerprint of the rendered pixels.

## 2 · Work in batches

Follow the experiment in briefs 01 to 04 first. On completion put the best editable work into the game sources. Then execute the transfer rooms and every remaining assignment. Use short unused lower-case round names. These examples show an intermediate pass.

```powershell
node $H capture batch1
node $H compare batch1
Start-Process "$G/atlas/reviews/batch1/index.html"
node $Swap library1 enchanted-library both
Start-Process "$G/swaps/library1/index.html"
```

Early reviews without `attach` are useful for the registry and room compositions. They are ineligible for final approval. `compare` preserves the first gallery written to each round. To add the complete app set, capture under a fresh label and attach before comparing. For the final build `base` and the final round must both have the full set.

### Swap coverage

`node $Swap <round> <room-id|all> <pairs|shop|both>` renders actual `RoomScene` components in Chromium. The outputs live in `$G/swaps/<round>`. Inspect every sheet, then reopen questionable cells at master size in the running app. The manifest maps each sheet to exact layouts and preview overrides. Confirm the catalogue and compatibility counts have not regressed.

| Pass | What it runs at the reviewed revision |
| --- | --- |
| `pairs` | Three independent A/B choices against each of two support layouts. Eight combinations × two contexts × 15 rooms give 240 images. Read each code in the order printed above the sheet. |
| `shop` | Each compatible single preview on top of look A. The registry supplied 1,664 placements across 239 items. Inspect every appearance of the same shared item in different slots. |
| `both` | 1,904 room renders across 221 contact sheets. This is a visual sweep. Test the actual interactions and unusual combinations separately. |

Verify every item that could float, intersect, change depth or leave a glow against the alternate arrangement. Test a preview followed by cancel, buy/equip, refresh, revisit, remove, then a guest display. Do not hide a bad combination by reducing compatibility. If an existing mapping defect is the cause, isolate it and correct the visual mapping while preserving the player’s owned and equipped IDs.

### Measure actual geometry

Open `$G/measure/final/observations.json`. Start with the reference and original build. Fill the final bounds from the actual new master. Use the viewer’s drag tool or image inspection. Record `[left, top, right, bottom]` in each **full source image’s own pixels**. If viewing a crop, add its origin. Measure the outer frame and visible painted edges, excluding diffuse shadows and slot padding. The contact line can have zero height. Confirm the Living Room estimates by sight. Other rooms require the three pair positions, a recognisable fixed feature and a contact. Describe those features in the report so the measurement is reproducible.

```powershell
node $Measure report final
```

The generated `residuals.json` gives signed deviations for each edge and mean absolute deviations in percentage points of frame width or height. Compare the starting build, the earlier A study and the result. Fix the largest visible deviations first. Inspect every alert, including errors over two points, remaining size or perspective differences and any look that failed to improve. A missing measurement causes a nonzero exit. Residual flags require visual investigation even on exit 0. Never adjust the observations just to get a green check.

## 3 · Regressions and fresh final evidence

Run a full, clean validation on final sources. Use the repository’s normal environment setup and standard commands. Keep the original code and tests for production asset safety, data boundaries and validation. Underlying book search, reading, visits, account separation and spending must remain functional. Include tests for common generator changes, namespaced IDs on a repeated mount, independent swaps, focus, overlap and fallback text where relevant. See [04](04-Decision.md) for browser and performance methodology. Repeat performance checks in the fully furnished house, room, shop and editor. Track the cost of shared detail at cutaway scale. Investigate material regressions and optimise where needed.

```powershell
npm run typecheck
npm run lint
npm test
npm run test:integration
npm run art:export
npm run art:check
npm run build
npm run test:e2e
node $H capture final
npm run art:capture
node $H attach final
node $H compare final
node $Swap final all both
node $Old --draft
Start-Process "$G/atlas/reviews/final/index.html"
Start-Process "$G/swaps/final/index.html"
Start-Process 'artifacts/oms/index.html'
```

Review authenticated synthetic fixtures and isolated art. Inspect phone at 390 × 844, laptop at 1440 × 960, 320 px narrow layout, 2× density and reduced motion. Use WebKit if available. Check colour edges on light and dark grounds. Report physical-device coverage separately. Do not run live account utilities.

### Record two independent reviews

**Extended gallery.** In `$G/atlas/reviews/final/judgements.json` retain generated IDs, digests and links. Open each comparison and its original at full size. Use the overlay as a guide to framing only. It centres proportional crops by width. For more precise registration match a common frame origin and one uniform scale. Keep aspect differences visible. For isolated pieces inspect the corresponding part of the board, along with the actual game context. Mixed scenes and some shared pieces have an indirect reference. The three parent views have no direct board.

- For each asset, scene and app shot fill `status`, `observation` and `action`. Describe something you actually saw and which source group or constraint explains it. Use `improved` when visually closer. Use `retained` only where preservation is justified and add a specific `reason`. Unchanged named pieces, shells or compositions fail. Review every unchanged decorative asset, including supports. A missing or inferior result stays open.
- For the three Strawberry Sunday comparisons add `beatsStudy` and `comparison`. Set true only after the stronger regional and geometry checks in [05](05-Fidelity.md). For each extra surface also record `evidence` with real file paths or capture IDs. List specific inline drawings reviewed within that source.
- Preserve a per-look table of the six scores, reference name, remaining visible gap, worst landmark, correction and image links. List changed, retained and failed counts separately. Keep issue logs and contact sheet review notes. Never auto-fill verdicts or pass based on changed bytes.

**Original app review.** Use the freshly generated `artifacts/oms/current.json` mapping. In `artifacts/oms/notes.json` record the per-target digest, evidence-based observation, action and `status` of `pass` only after authentic inspection. Review the complete `vectors` set as well as the 76 screen targets. Keep this evidence distinct from the extended gallery. Retain earlier review notes for comparison outside the live output location.

```powershell
node $Measure report final
node $H verify final
node $Old --final
git diff --check
git status --short --branch
```

The extended verifier checks inventory, capture files, unchanged scenes, evidence bindings, required judgements and stale source state. No script can declare an artistic match. If a fix changes the source, rerun affected checks and create fresh final evidence under a new round name. Use final review commands with that same name, regenerate the original captures and recheck all affected comparisons. Keep failures visible. Cross-check against the actual visual outcome before declaring completion.

## 4 · Return the implemented app and the proof

Update the active README, implementation status, art pipeline, architecture and relevant gameplay or QA notes. Document the new source workflow and how to make the next interchangeable piece. Leave the actual changed files and reproducible drawing sources in the repository. Avoid checking in large temporary results. Preserve editable layered sources and provenance locally. No push or deployment.

Create `artifacts/oms/OMS-Graphics-Results.zip` from an explicit selection of clean files. Give it a short top-level guide, a copy of the final gallery with its entire relative `media` folder, the pilot portable gallery and images, swap sheets and manifest, measurements, comparison scores and failed/retained items, QA summaries, reproduction commands, generation and performance notes. Include an implementation patch or source manifest covering new and modified files. Exclude private data, unrelated edits, databases, credentials, browser profiles, application dependencies, build trees and untrusted raw model output. Extract it to a fresh folder, open each gallery offline and check links.

In the final message identify the implementation, visual leader and deployable route, which evidence beat the study, which rooms are still furthest from their originals and why, exact coverage, failures or substitutions, remaining limitations and paths to the local package and code. Distinguish any inaccessible generation mode or untested device from a success. The user should be able to open the pictures and decide independently.
