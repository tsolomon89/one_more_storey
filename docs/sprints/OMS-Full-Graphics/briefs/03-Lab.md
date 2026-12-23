# Living Room pilot lab

The lab lives in the sprint folder and runs from the existing repository root. It uses the repo's React components, registry and TypeScript support. The browser paints deterministic server-rendered markup. The lab performs no database writes, account setup, network image calls or deployment. Interaction testing is a separate step.

## First run · Windows PowerShell

```powershell
Set-Location 'C:\Development\Projects\one_more_storey'
$Sprint = 'docs/sprints/OMS-Full-Graphics'
$Lab = "$Sprint/tools/lab.mjs"
$Work = 'artifacts/oms/full-graphics/pilot'
node "$Sprint/tools/check.mjs"
git status --short --branch
git rev-parse HEAD
node --version
npm --version
```

Use the locked dependency tree. Run `npm ci` in the isolated evaluation checkout if dependencies are missing. Use the installed Playwright Chromium. If the browser binary is missing, use `npx playwright install chromium` or set `$env:OMS_GRAPHICS_CHROME` to an existing compatible Chromium executable. The lab resolves dependencies from the working repo, including `sharp` for alpha checks. Check optional Next dependencies are installed before adding anything. Use the repo Node version, preferably Node 24. No additional service is required for the capture harness.

```powershell
node $Lab init
node $Lab capture base
node $Lab gallery r1
Start-Process "$Work/reviews/r1/index.html"
```

Run `capture base` once before edits. It creates `runs/control/base` and refuses to overwrite it. `init` creates missing candidate folders and blank entry files only. It also places the editable study chair in `candidates/drawn/`. It never automatically registers an asset. The gallery can be opened with only the baseline. A later call adds newly captured methods while preserving earlier notes. Resolve environment drift before reusing an earlier baseline.

## Input contract

Each method has its own `$Work/candidates/<method>/entry.json`. Use UTF-8. File paths are relative to that method's folder and use simple letters, digits, dots, slashes, underscores and hyphens. Start by testing the prior chair in `drawn/entry.json` with this sample.

```json
{
  "assets": {
    "living-room-seat-a": "chair-study.svg"
  },
  "slots": {
    "seat": { "x": 50, "y": 264, "width": 429, "height": 429 }
  }
}
```

This is a smoke test. Run `node $Lab capture drawn studytest` and `node $Lab gallery studytest`. Check the pose in the room, then refine both seats and all the other components before the real round. That mount is a trial fit. A slot adjustment affects every item at that slot. Correct per-item alignment in local viewBoxes and padding where appropriate.

- The definitive keys are `contracts/lab.json` → `pairIds` and `supportIds`. Each maps to one local SVG, or in hybrid only, a PNG or WebP. Register the six pairs even if the current room inherits some shared architecture. A missing key falls through to the live artwork for early experiments. Complete each route and explain every inherited supporting element.
- Optional `slots` override only numeric `x`, `y`, `width` and `height`, by current slot ID. Available slot IDs are `wallpaper`, `flooring`, `wall-art`, `curtain`, `rug`, `seat`, `bookshelf` and `side-light`. Keep access, z-order and semantics intact. Room art is 1000 × 800. Verify any changes to hotspot placement when integrating interactively.
- Use UTF-8 SVG with a single root and `viewBox="0 0 W H"`. Use positive numeric W and H, local IDs, presentation attributes, `href="#id"` and `url(#id)`. Keep root-level transforms and styling on an inner group. The loader extracts the body and viewBox, then namespaces inner references. Omit XML entity encodings, DOCTYPE, style attributes, CSS, event handlers, external links, fonts and root-dependent styling. Use recognised elements from `src/artwork/sanitize.ts`. Check model-generated files before loading them. Inspect diagnostic output for unknown attributes and references. A local preflight cannot certify arbitrary model output.
- Use transparent artwork except for the flat wall and floor finishes. Hybrid files are decoded locally. The helper checks format and a meaningful range of alpha values for cutouts. It then inserts a transient image layer in the test DOM. This adapter is excluded from production. Keep each PNG or WebP separately named. The lab uses native image dimensions as the viewBox. Supply an aspect ratio matching the mount and an aspect of 320:620 for the cabinet.
- The bundled entry format swaps one logical object per key. Preserve richer layered sources separately. Build compound raster objects from independent layers in a deterministic local export step if necessary. Never flatten multiple gameplay slots to satisfy the interface. If a trial needs a separate light layer or geometry beyond a single box, extend a working copy of the harness with that named layer and tests. Recheck and document all four methods under the same conditions.
- For B, save `$Work/candidates/layered/provenance.md`. Copy `contracts/provenance-template.md` for each method. Store raw generations outside any public directory. Keep an immutable copy of candidate sources per round before changing them.

## Capture and inspect

Once the three manifests point to actual candidates, run the following commands individually and resolve any errors.

```powershell
node $Lab capture drawn r1
node $Lab capture layered r1
node $Lab capture hybrid r1
node $Lab gallery r1
Start-Process "$Work/reviews/r1/index.html"
```

The lab writes PNG files and a receipt into `runs/<round>/<method>/`. Each receipt contains input digests, current Git revision, browser version, file bytes, raster pixel totals and per-view output hashes. The baseline is shared. Output folders are immutable. A failed attempt may leave a `.pending-<pid>` folder for diagnosis. No successful result is overwritten.

| View keys | What they exercise |
| --- | --- |
| `a`, `b`, `mixed` | Both furnished looks and Strawberry Sunday with crescent lamp. All use the decorative full shelf. |
| `starter`, `one`, `eight` | A real empty starter, first book without rug, and eight spines with Meadow equipped |
| `guest` | Synthetic mixed room using the anonymous shelf drawing mode |
| `preview` | One recent book, Meadow passed through the preview override on a starter layout |
| `mini` | Living Room in the full 15-room cutaway with eight recent works |
| `items` | The six production slots' illustrations in contract order, 1500 × 300 |

Nine states at 390 × 844 and 1440 × 960 produce 18 captures. Room crops have fixed widths of 354 and 680 CSS pixels, with the cutaway capped at 500. Three additional 1000 × 800 master drawings and the strip make **22 per method**. All four methods produce **88 distinct evidence positions** in the first round. Browser device scale factor is 1 for this controlled comparison. Use actual application viewports and a high-density pass for interaction and surface review.

The comparison viewer works from disk. Select a target and method. Open the originals at full resolution. Hide the labels for a shuffled review, then reveal them before recording the judgement. Overlay is available only for the two direct visual matches. The laptop mixed board has different UI framing. The remaining boards are contextual. No tool can infer fidelity from the file count.

## Record, verify and repeat

1. Open `$Work/reviews/r1/judgements.json`. Preserve the round and digest. For each method including the control, give both looks a 0–5 score on every axis. Fill the observation, difference, next-change, workflow and runtime evidence fields. Include actual file paths in your notes. List the keys of images genuinely inspected in `seen`, for example `a-phone`, `b-master`, `mixed-laptop` and `items`. The receipt names all 22. Never copy a list of keys before inspection.
2. Use status `assessed` for a completed route, `rejected` for an assessed result with a disqualifying issue, or `proxy` for an incomplete substitute. The verifier flags proxies and missing approaches. Keep the failure visible and produce a qualified comparison of the available evidence.
3. Run `node $Lab verify r1` **before** replacing candidate sources. It checks the current local candidate files, capture digests, named assets, duplicate renders, review completeness and the B provenance file. It writes `tally.json` only on a complete review. It cannot decide whether the sources are genuinely independent, whether an observation is true or whether a room works interactively.
4. Archive the round's source folders, measurements and notes. Fix defects in the working copies. Run the three captures, gallery and review again with `r2`, then `r3` if useful. Keep `base` unchanged. A fresh round needs a fresh review. To reverify an old round after edits, use its exact archived inputs in a separate copy.
5. After the final gallery build, run `node "$Sprint/tools/portable.mjs" r2` with the actual final round. This makes `reviews/r2/portable/index.html` and a sibling `images/` directory, removing repo-relative dependencies. Copy both together into the results ZIP. To create another copy use `node "$Sprint/tools/portable.mjs" r2 portable2`. This helper only collects comparison images. Add scores, code, editable sources and reports separately.

## Relevant implementation

`src/artwork/rooms/living-room.ts` owns the layouts, IDs, object geometry and slots. `src/artwork/shared/detail.ts` owns many surfaces. Check `src/artwork/shared/architecture.ts`, `tokens.ts`, `registry.ts` and `catalogue.ts` before any shared-layer changes. The kit uses `RoomScene.tsx`, `LivingRoomShelf.tsx`, `ItemStrip.tsx` and `HouseCutaway.tsx` from `src/rendering`. The capture mode in `src/components/CaptureStage.tsx` and `scripts/art-capture.mjs` is useful for checking real app behaviour in a disposable development environment. Keep the production 404 on capture routes. The lab's static SSR does not exercise authenticated route navigation, live state, cost, persistence, device touch or API privacy.
