# Execute the complete One More Storey build

You own implementation and verification of the entire private reading game. Begin work now. This is an execution request. A plan, scaffold, component gallery, static prototype, partial house or passing build alone cannot finish it.

## 1 · Establish the repository

The expected workspace is `C:\Development\Projects\one_more_storey`. Call this **R**. This file lives at **S** = `R/docs/sprints/One-More-Storey-Sprint`. All commands below start in R. Derive paths from the checkout so a different drive works. The initial repo may contain only docs and Git metadata. Never create a second application directory under S or R.

1. Inspect the root, existing instructions, working tree, runtime, package manager, available browser, image and database tools. Preserve work even when a previous run has started. Do not wipe the directory, reinitialise existing Git, create a public project or use a force scaffold. If no Git metadata exists, work directly in the local folder.
2. **Move both instruction files from S/root to R.** Run the following safe installer. It verifies the package before moving. It preflights both destinations and refuses conflicting content.

```powershell
node .\docs\sprints\One-More-Storey-Sprint\tools\bootstrap.mjs --check
node .\docs\sprints\One-More-Storey-Sprint\tools\bootstrap.mjs --install
```

3. Read R/AGENTS.md and R/GEMINI.md immediately, even when your IDE will only auto-discover them in its next session. On a genuine conflict preserve existing instructions and incorporate compatible project rules without deleting another author’s work. If Node is missing, inspect available compatible runtimes or set up a local supported LTS toolchain within permissions. A manual move of these two files to previously empty targets is equivalent. Keep all other sprint inputs in place.
4. Read S/design/README.md, **all six** files in S/design/Spec and balance.json. Read the four briefs below and inspect the contracts. Open the original PNGs visually as you work. View the PDF index, house, Living Room, Enchanted Library, Art Studio and the app boards before establishing the UI. The PDF follows reading order. The image filenames have their own numbering. Use the mappings in contracts/visuals.json. Never substitute reading alt text for viewing the artwork.
5. Follow the user’s latest instructions first. For conflicts within these files, apply the project rules, then this sprint and its briefs, then the supplied kit. The 155 named SVG exports are required even where earlier notes discuss raster exceptions. Written game behaviour and balance data govern gameplay. PNGs govern the look. Contracts define visual coverage and test fixtures. S/history is provenance only. Do not import it, use its rules or publish it.

## 2 · Outcome and scope

One private, responsive, installable family web app for iPhone and laptop with persistent saves, a parent account and two independent reader accounts. The branded house has **15 distinct rooms in five storeys**. Every reader starts with the Living Room. Each earned key opens one remaining room of the reader’s choice. The living room shelf is the real reading record. Spending cannot remove unlocks. The shop uses fixed positions and permanent ownership. Word-count bands, reader-relative difficulty and confirmed finishes determine points. Rereads pay progressively less. Include achievement décor and owner-controlled read-only visits via player ID plus a separate visit secret.

Exclude seasonal content, parent-awarded prizes, cash purchases, native wrappers, automatic Kindle sync, marketing pages, chat, public profiles, social feeds, public sign-up and leaderboards. Keep administrative tools. No artificial data or demo sign-ins in production.

## 3 · Run all phases without asking for the next prompt

| Phase | Work | Exit evidence |
| --- | --- | --- |
| 0 | Follow [Engineering](briefs/01-Engineering.md). Bring up the project, local database, migrations, isolated test fixtures and real authentication. | Root build runs. A parent can set up readers. Data survives restart. |
| 1 | Follow [Product](briefs/02-Product.md) and [Artwork](briefs/03-Artwork.md) together. Prove the vertical slice with final-quality Living Room, search, manual book, 40-point finish, shelf, 25-point rug and Observatory selection. | Real browser journey persists across two sessions. Compare Living Room A and B to page 2 now. |
| 2 | Finish book acquisition, missing counts, rewards, parent workflows and simultaneous actions. Build all 15 slots on the house, unlock selection and ownership. | Domain and integration checks pass against the same application functions used on screen. |
| 3 | Generate and integrate all SVGs and both looks for every room. Work storey by storey, including supporting art, shop, smaller cutaway views and all illustrated app screens. | 15 playable rooms, all visual variants, functional navigation, no placeholders or baked-in controls. |
| 4 | Complete visits, collection, milestones, full administration, accessibility, responsive PWA and error recovery. | Test with two signed-in readers and one parent. Check direct server denials and persistence. |
| 5 | Execute [Review and release](briefs/04-Review-and-release.md). Compare, critique, repair, recapture and repeat until the checks and visual goals are satisfied. | Fresh evidence, working build, tested clean setup, release notes and outstanding external checks accurately reported. |

If cloud access, a physical phone, a provider key or one generator is unavailable, use the specified local alternatives, record the gap and keep working independently. Do not ask the owner to supply routine design or implementation choices. Investigate failures before changing approach. Do not weaken tests, skip remaining rooms, accept placeholder art or mark unseen comparisons passed. If one capability still prevents verification, clearly identify the exact missing evidence and continue every other check.

## 4 · Required records

Create R/docs/implementation/STATUS.md at startup and keep it current after each phase and room batch. Include date, current phase, next exact action, decisions, commands and outcomes, failed checks, room-by-room progress, paths to evidence and outstanding external dependencies. Store reusable application docs in R/docs/implementation and small durable review records in R/docs/qa. Large captures, temporary generator output and private fixture data belong in ignored folders. Update the root README, not this package. Use ordinary local checkpoints. Never discard uncommitted user work. No push, live deployment, paid subscription or modification of production data is required.

End with a concise report of completed behaviour, local startup and parent setup commands, verification actually executed, visual corrections and remaining real-device or service checks. Do not print credentials. Include a link or path to the comparison gallery and the deployment runbook.
