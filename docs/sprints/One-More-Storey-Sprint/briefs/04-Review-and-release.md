# Review prompt · Prove the complete app works

Run this throughout implementation and again against the final production build. The supplied helpers run under Node with no packages. Create the missing application-side scripts yourself, using the same application code and renderer that the reader uses.

## 1 · Exercise real logic

Implement reproducible root commands. These names are the sprint interface. Additional commands are fine.

| Command | Expected work |
| --- | --- |
| `npm run db:migrate`, `npm run parent:create` | Apply versioned migrations, then securely set up the first parent on a fresh local system. |
| `npm run dev`, `npm run build`, `npm start` | Run development, build for production and serve the built application. |
| `npm run lint`, `npm run typecheck`, `npm test` | Lint, type-check and run deterministic business and component tests without watch mode. |
| `npm run test:integration` | Apply migrations and exercise server boundaries, transaction races, persistence and independent sessions against an isolated database. |
| `npm run test:e2e` | Browser automation for complete reader, parent and guest flows. Use realistic user interactions on the built app. |
| `npm run art:check`, `npm run art:export` | Parse and validate the runtime catalogue and SVGs. Export all production designs from their actual sources. |
| `npm run art:capture` | Use browser automation with deterministic synthetic states to produce the evidence defined below. |
| `npm run verify` | Automated release sequence with meaningful nonzero exits. Keep deliberate visual sign-off separate. |

Run every row in design/Spec/05-Platform-and-tests.md and the acceptance journey in 02-Product.md. Read contracts/examples.json as frozen expectations for the actual application services. Check all band edges, all four multipliers, unknown versus zero, the zero floor, pending order, attempt identity, editions, shelves, thresholds and all tier prices. Never test a reimplementation of the score in place of the application. Include failed, delayed, retried and concurrent transactions with different operation IDs and two active devices. Check access controls with isolated fixture accounts. Test sign-out, session expiry, stale settings, save conflicts, service outages, mobile keyboard and a missed network response after commit. Verify real catalogue access when reachable and report fixture-only integrations honestly.

Exercise opening every room in a non-sequential order, claiming multiple thresholds, reusing furnishings, and returning after room 15. Traverse all illustrated looks through the same catalogue as a normal player. Prove actual ownership and purchasing independently of the full-inventory visual fixture. Check all treasures, guest access revocation, cover sharing, a long list, a missing-count backfill and parent export. Test across Chromium and WebKit where supported, including 390 × 844, a narrow 320 or 360 CSS-pixel portrait, landscape and a 1440 × 960 laptop. Check keyboard-only use, contrast and reduced motion. Capture any console and network errors. Real Safari installation and WebKit emulation are separate results.

## 2 · Build the capture pipeline

Use paths relative to the repository root. Create a clean generated namespace under `artifacts/oms` and ignore large evidence files in Git. Keep durable review notes in `docs/qa/one-more-storey`. Preserve prior evidence when fixing a defect. Files in the sprint remain immutable except for the instruction move.

1. Enumerate the entire runtime asset registry. Export each resolved source as a standalone self-contained vector in `artifacts/oms/svg/<id>.svg`, including extras beyond contracts/art.json. Lowercase dashed IDs, local viewBox and resolved definitions. No external sprite dependencies. A framework component can render to this file for inspection. Never author a second cosmetic export solely for QA.
2. Read every record in **contracts/visuals.json**. For each entry in its render array, save the PNG `artifacts/oms/captures/<id>--<render>.png`. For example, `living-room-a--phone.png`, `living-room-a--laptop.png`, `living-room-items--strip.png` and `visit-guest--phone.png`. Use the specified CSS viewports. Capture a real full screen for routes and only the native artwork region for rooms and the two house states. The cutaway route includes navigation whereas house-complete isolates the illustrated house. Render each strip with the six actual inventory components in contract order on a neutral surface. A responsive room may have the same design at two widths, but each evidence image must be the native render at that width. Use device scale 1 and avoid identical fixed-size component crops.
3. Use isolated, deterministic records and a test-only state builder. Exercise the real layout, fonts, routes, permission model, price and catalogues. Wait for fonts and artwork to load, stabilise the clock and motion and avoid hover overlays. Seed all-owned shots independently of the empty first-run case. No screenshots of mocks, boards, simplified alternate renderers or local copies of the expected PNGs. Do not expose a test bypass in production.
4. Capture extra trouble cases outside the named set, including an empty shelf and a full one, a mixed room per storey, long titles, pending status, ambiguous search, cancel versus commit, lost connection and revoked guest access. Use evidence from real interaction. Store personal information nowhere in these fixtures.
5. The baseline contains 30 looks at two sizes, 15 six-piece strips, two house states at two sizes, 24 phone screens, two laptop screens and three supporting parent screens at two sizes. That makes **111 PNG captures across 76 targets**. Also check real touch and desktop usability of secondary screens. The requirement is full coverage of the actual app, even if you add states beyond this list.

## 3 · Inspect, fix and repeat

From R run this command as early as the first room.

```powershell
node .\docs\sprints\One-More-Storey-Sprint\tools\review.mjs --draft
```

Open `artifacts/oms/index.html` in a local browser. The gallery shows a reference crop with a link to the whole board, the actual renders, and a separate vector gallery. Open the actual images in a vision-capable tool at useful resolution. Direct file inspection also works when HTML preview is restricted. For each room inspect both looks and all six items. Expand individual vectors to verify the details. Inspect the phone and laptop UI and resolve differences against the full source. A review of contact sheets alone cannot establish that small details work.

Compare silhouette, proportions, frame, lighting, materials, readable controls, placement and clipping. A failed comparison requires a fix and a new capture. Save a before/after pair and the correction for material discrepancies. Preserve a brief reason for deliberate responsive differences. A small stylistic variation is acceptable if the composition, objects and interaction are faithful. Repeated recolouring of rough primitives, missing details, themed placeholders, text clipped by controls or art covering the bookshelf require revision. Screen captures document observed behaviour. Pixel difference alone cannot compare painted art to hand-authored vector geometry.

**Record a judgement after looking.** The gallery writes current.json with content digests and report.json with missing or stale results. In `artifacts/oms/notes.json`, maintain an object keyed by each target ID and a final `vectors` entry. For each record, use the digest for that exact evidence from current.json, status `pass`, `revise` or `unseen`, a specific observation and the correction or reason for acceptance. For the vector entry, link a batch log accounting for all required and additional IDs, including individual exceptions. Keep detailed per-batch notes in docs/qa. Example structure for work in progress follows.

```json
{
  "living-room-a": {
    "digest": "replace with current digest only after inspection",
    "status": "revise",
    "observation": "Example only. The right chair leg floats above the floor in the phone capture.",
    "action": "Move the attachment down and check both wallpapers again."
  }
}
```

Never generate automatic passes, copy this example as evidence or bulk-approve hashes. Regenerating different evidence invalidates that judgement. Save the checked notes and asset-level log in docs/qa after review. Only restore durable notes when their hashes match. Run the final command after the last export and capture.

```powershell
node .\docs\sprints\One-More-Storey-Sprint\tools\review.mjs --final
```

It must exit zero. It checks completeness, simple structural issues, duplicate PNGs, exact reference reuse, recorded decisions and stale digests. It cannot assess artistry, prove an image was viewed, replace XML validation or detect all substitutions. Never edit it to make failures disappear. If visual tools are unavailable, build the gallery and mark uninspected work pending with the precise obstacle.

## 4 · Clean delivery

Perform a clean locked install, fresh database migration and real first-use flow. Re-run the commands, test production startup, inspect public artefacts, check that the app can build without the sprint directory in an isolated copy and verify that progress survives a restart. Do not alter the user's checkout for a clean-room test. Verify loading a deep link, static icons, authentication redirects and the manifest. Record browser engines and platforms actually used.

Leave R/README.md, .env.example, one lockfile, migrations, runtime assets, root instructions, test suites, a current game spec, docs/implementation/STATUS.md, docs/qa/one-more-storey and a Vercel deployment runbook. Explain the project root, runtime, install and build commands, managed PostgreSQL, connection pooling, preview isolation, secrets, controlled migration step, secure parent setup, account creation, backup, recovery, validation, iPhone Home Screen and rollback. Keep test seeding out of builds. Document every outstanding external prerequisite. Leave production deployment to the owner.

Provide a final report with working routes, data and art coverage, command outcomes with counts, examples of visual corrections, local startup instructions, actual gallery path and skipped real-world checks. Separate functional failures from pending credentials or device checks. Keep going while an authorised local step can improve the deliverable.
