# Living Room pilot decision

## Compare what the player actually sees

For the control and each method, inspect all captured images side by side. Zoom the PNGs, including both shelves and the lower third of the scene. Check the isolated items in addition to the composed room. Use the raw source PNG wherever the previous HTML review has a compressed copy. The code under test must be responsible for the image. No screenshot painting, colour correction after capture or selective cropping to disguise a defect.

A close match means a viewer recognises the same geometry, materials and lighting at play size and sees consistent details at laptop size. The live room will not be pixel-identical to a static board with an always-full shelf. Treat differences that maintain reader state as intentional. Measure the full shelf against the board and judge empty, one-book and eight-book states separately.

## Score the two looks independently

Use each criterion's 0–5 score in `judgements.json`. Anchor 0 to absent or broken, 1 to an approximate placeholder, 2 to recognisable objects with major differences, 3 to a good arrangement with obvious visual gaps, 4 to small visible differences and 5 to a close match on phone and laptop with only minor residual detail at magnification. Use half-points when they help distinguish results. For each score below 5 identify the material difference in the visual log. Reserve 5 for actually inspected evidence.

| JSON field | Weight | Key observations |
| --- | ---: | --- |
| `composition` | 25 | Painted bounds, floor depth, perspective, scale, contacts, negative space |
| `forms` | 20 | Three-quarter chair, roll of the arms, pillow mass, carved cabinet, lamp and rug contours |
| `materials` | 20 | Pencil edge variation, oak grain, velvet, woven braid, paper and glass |
| `lighting` | 20 | Daylight, shade recesses, lamp warmth, cast shadows, glow attached to the correct item |
| `ornament` | 10 | Fruit embroidery, stars, picture, leaves, moulding, individual book details |
| `smallScale` | 5 | Phone composition and tiny cutaway, clear primary shapes without shimmer |

For each look sum `weight × score / 5`. Compare the two-look mean and show the weaker score alongside it. This is a review rubric and never a percentage of pixel similarity. A result that looks good only under one wallpaper is unfinished. Optional registered image differences, outline masks and colour measurements can diagnose defects. They never replace a visual judgement.

**Decision rule.** Identify the visual leader and the best deployable candidate separately. Compare viable options by their two-look mean and review the weaker look. Where results are within two points and are visually indistinguishable in actual use, favour editable pure vectors, then the lower measured maintenance and delivery cost. If painted layers clearly reproduce more of the concept, say so. Document any earlier constraints that a later rollout would need to change. If no candidate is close enough, report the most promising approach and outstanding work. Then extend the strongest editable techniques across all 15 rooms. Test them against each room’s own reference.

## Functional acceptance

Use the same small local adapter for interactive evaluations of each candidate. One option is a temporary development-only selector in a separate checkout that resolves the requested candidate's slot and asset maps before passing them into the existing room components. This must be impossible to enable in a production build. Keep the base renderer selectable. Never rely on a selector in a real family account. Use the repo's synthetic test fixtures and browser harness. Do not connect a test to a live database.

For each approach, preserve screenshots of the real UI at phone and laptop widths, with the following evidence.

- Fresh room and protected shelf target. Zero books goes to Find a book. One and eight show the actual recent spines and open Finished. A ninth work goes on the full shelf. A reread moves one spine forward. No invented completed covers. Equip the Golden Bookmark, Special Bookcase and Golden Library styling with owned synthetic fixtures.
- A, B and mixed look. Select seat, lamp and rug independently. Check all eight combinations of the two chairs × two lamps × two rugs under each wallpaper. Include swapping the picture, pale floor and curtain, and one shared rug. Generate a contact sheet. Inspect each cell. The lamp rests on the table, the rug stays on the floor, the chair cannot cover the shelf, and no shadow survives its source item. Verify alternate directions of the mixed swap.
- Editor, owned-item selection, Meadow preview, cancel, buy for 25 and persistence after refresh. The 40-point fixture leaves 15 available and 40 lifetime. No automatic unlock from spending. Inspect the editor's actual hit areas, keyboard control, shop thumbnails and selected state. Return to the original room without reloading a screenshot.
- Guest visit with private books, optional visible finished covers, then revoke. Verify the real read-only state separately from the lab's anonymous spine drawing. Do not record or export actual secrets. Confirm the house miniature stays in the ground-floor left bay and neighbouring rooms remain unchanged. Check cross-room items still work in another compatible room using synthetic fixtures only.
- At minimum inspect 390 × 844, 1440 × 960, narrow 320 px, and a 2× display. Check the app with reduced motion. Repeat finalists in WebKit where available. State separately whether a physical iPhone was tested.

Disqualify a method from production recommendation if it bakes in a switchable object, fake book history, lost touch target or private data, breaks independent ownership or relies on runtime generation. Flag unacceptable performance or asset safety problems. Keep the visual comparison for disqualified candidates and explain the failure.

## Cost and rendering evidence

Use one browser build and machine, same session conditions, same viewport, same network and cache policy, and equivalent locally served assets. Record hardware and browser. Separate local lab diagnostics from realistic interactive app measurements.

1. Count total source and delivered bytes, number of layers, loaded asset bytes, vector nodes, path complexity, decoded raster dimensions and estimated decoded memory. The viewer's counters cover replacement assets only. Inline test data and expanded DOM bytes are unsuitable estimates of deployed transfer cost.
2. With a development-only integration, measure cold and warm room display, editor open, frame delay from choosing a replacement to its next painted frame, and cutting back to the full house. Use actual browser navigation and performance marks. Define start/end conditions. Use at least five cold opens, a warm-up, then 30 repeat swaps per method. Show median, p95 for the swap series and raw timings. Record the slowest view and visible flicker. Keep screenshot encoding out of timing measurements.
3. Compare with the same baseline. Inspect a 15-room cutaway with only this room replaced. Avoid projecting full-house performance as a measured result. If needed test a smaller thumbnail generated from the same IDs. Note whether a reduction loses any visually important detail.
4. Record generation attempts, elapsed effort, major manual repairs, raw output editability, transparent-edge quality, reuse across both looks and any actual provider cost available. Leave unavailable numbers explicitly unknown.

## Repo regression checks

Use the repository's existing locked scripts for typecheck, lint, unit and integration tests, SVG export/check, production build and local browser tests. Run production validation with the unmodified production gate. Keep experimental rasters out of `art:export`. Preserve existing QA artefacts before running export or capture utilities. Inspect the production trace, emitted public files and network requests for the absence of lab selectors, design inputs, ignored assets and generation requests. No change to the live installation.

```powershell
npm run typecheck
npm run lint
npm test
npm run test:integration
npm run art:export
npm run art:check
npm run build
npm run test:e2e
git status --short
```

Check the exit code of each command. On the reviewed checkout the default Playwright runner could fail to parse `import.meta.url` in `src/db/index.ts`. First try the standard command. If the same error recurs, the following local workaround preloads the existing TS loader. Record both outcomes.

```powershell
$oldNodeOptions = $env:NODE_OPTIONS
try {
  $env:NODE_OPTIONS = "$oldNodeOptions --import tsx".Trim()
  npm run test:e2e
} finally {
  $env:NODE_OPTIONS = $oldNodeOptions
}
```

This does not install missing browsers. If necessary use an isolated Playwright configuration for an available local executable. Record omissions. The previous audit's successful tests are historical context. Never reuse them as evidence for changed work. Do not run `scripts/e2e-live.mjs`.

## Continue directly into implementation

Record the visual leader, strongest editable SVG result, runner-up, reasons and remaining issues. Preserve the pilot files as one section of the full results. Follow the fidelity and rollout briefs and continue through all fifteen rooms, the house and the shared library in the working repository. There is no approval checkpoint between phases. If the hybrid has the closest surface treatment, use its isolated painted parts to improve the editable vectors across the library and preserve the local hybrid comparison. Keep the checked-in production vector contract intact.
