# Product prompt · Connect the reading record to the house

Use design/README.md, all six design/Spec documents and the original board files. Implement each view as a reachable part of the same working app. Do not use hard-coded navigation from one sample screenshot to the next. The reading record, house, shop, visit and parent screens must work on a fresh account with zero books.

## Prove this journey first

1. Provision two independent readers locally. Enter the first house, see the front door open into a cutaway with just one furnished Living Room, a working shelf and free decor swaps.
2. Search for the illustrated fixture Willow Wood in the test catalogue. Give it 687 known words, a 40-page paper edition and a Kindle edition. Confirm the at-level first-read preview of 40. A live family account must use the actual catalogue or manual entry.
3. Save page 24 or 60% on Kindle. Reopen on a second device. Neither progress nor reaching the last page grants points. Confirm the finish, receive exactly 40 points, fill a spine, earn the Golden Bookmark and gain one permanent room choice. Cancel and retry paths work.
4. Preview the Meadow rug on the empty floor. Cancel without charge, then buy it for 25 and save. Show 15 available and 40 lifetime. Leave Strawberry Sunday’s chair and fit the crescent lamp if owned. Allow a player to mix looks. Keep the shop and actual room consistent.
5. Choose the Observatory, even if every other room is closed. See it light up at the top centre. Save and sign back in on another device. Complete the same work deliberately again for 20 via the other format. The result is one spine, two dates, 60 lifetime points and 35 available. No second Golden Bookmark. Reader B has none of A’s state.

## Routes and transitions

Use these logical routes or clear equivalents. Preserve browser back, deep-link access checks and return from a cancelled action. Board references are in design/Views. See contracts/visuals.json for exact state IDs.

| Area | Board | Required behaviour |
| --- | --- | --- |
| Sign in and house | 01, 07 | Front door, own house and 15 selectable room positions. Show earned choices, next threshold, current balance and a list alternative. Sign-out and return home always reachable. |
| Books | 02 | Living Room shelf opens Finished. Also support Want to read, Reading, Favourites, title/author search, ISBN, manual addition, book details and per-title history. |
| Log and finish | 10, 03, 09 | Choose paper or Kindle, save optional progress, explicit completion and cancel, known or pending award, read again with next value, zero-point finish. Celebration can lead to shelf, decoration or room choice. |
| House and editor | 04, 07, 08 | Preview any remaining room. Choose now or later. Show compatible options by fixed position, ownership, price, shortfall, available balance and resulting cost. Save, cancel, restore and re-equip across rooms. |
| Treasures | 06 | Display all eight thresholds or conditions, progress, owned details, unclaimed display options, earned decorations, locked position explanation and return to room. |
| Visits | 05 | Owner settings and secret rotation, visitor entry, redacted house and room views, exit or access loss. Keep both identities distinct. |
| Parent | Supporting views | Family setup, accounts and resets, close visits, reading history, pending resolution, metadata and difficulty, editable balancing, privacy, correction history, export and error recovery. |

## Catalogue and reading details

Implement a real Open Library search and edition lookup plus Google Books as a second provider when configured. Search by title, author and ISBN, support manual books without an ISBN. Offer barcode scanning as a progressive convenience if available, with manual ISBN entry always working. A camera is never required. Request permission only on explicit action and keep imagery local. Handle mismatches, duplicate providers, no results, bad identifiers, missing covers, rate limits, unavailable keys and offline search. Show the source, let a parent resolve ambiguous work matches and link editions, and preserve materially distinct retellings. Do not auto-merge based only on a title.

Do not estimate length from pages or a language model. Prefer a verified edition-specific count or trusted range within one band. Use parent-entered counts and band choices when needed. Keep confirmed wordless separate from unknown. Do not scrape sites, require paid data or collect Amazon credentials. On-screen Kindle progress is a manual percentage. Age can guide discovery. An at-level book defaults to ×1. Difficulty belongs to the reader and work. Use the spelling and values of design/Spec/balance.json in calculation tests.

A missing count must not prevent a finish. Keep a pending queue for the parent and a clear child status. Once resolved, process earlier attempts in order, grant each once, update shelves and show newly earned choices to the correct reader on next load. A first award is rounded half up after multiplying the base. Each later award uses floor(last settled award / 2) until zero. History, read count and known-word milestones continue. Freeze the confirmed rate and challenge for settled reads. For pending reads preserve the selected difficulty and reward rules at finish, then apply the confirmed length. Reconfirm before repricing if a known preview went stale. Do not award for starting, searching, saving, page movement, sharing or purchasing.

## Details that often get lost

- One parent can administer both readers without signing in as either. Allow editing an incorrect book match, resolving a missing word band and recording a corrected count. Preview the impact of a merge. Preserve dated completions, stop future duplicated first rewards and retain legitimate historic grants. Maintain a simple change record. Keep any adjustment auditable. Do not add a discretionary point or cash reward facility. Export only the signed-in family’s reading data without credentials or visit secrets.
- The choice of room is separate from its fixed address. A locked preview reveals art but confers no ownership. A purchase cannot open a room. Room ownership cannot be taken away by a purchase or settings change. Once unlocked it includes a complete starter look with no forced purchase. Give free alternatives on day one. Reserve Meadow as the purchasable 25-point rug. Include all 10 shop categories and all 3 price tiers with compatible inventory. Use the 10 collection names from the kit as mixable collection tags with matching items. Every priced product must have an attainable position.
- Follow all eight treasure rules in design/Spec/04. A known word count is different from a valuation band. Keep the display/claim action free. A bookcase reward changes styling without replacing the functional shelf. Allow an earned item to wait until its room is unlocked.
- A visit begins only when enabled and after both pieces of information are verified. Keep decorative spines anonymous by default. When cover sharing is enabled, show completed titles and covers only. No hidden response with private details. Check rotation, closure, loss of access and return to the visitor’s own untouched state. Use synthetic credentials for the illustrated walkthrough. Do not hard-code OWL-27 as a working visitor account.
- Every control needs a working action, explicit state, or a clear reason it is unavailable. Include empty, loading, error, retry, pending, insufficient, stale, locked and completed states. Use plain UK English, short labels and obvious back routes. Use readable text, symbols plus words, visible focus, generous targets around 44 CSS pixels, reduced motion, labelled fields and keyboard equivalents. Screen readers need the shelf, room list and position list without relying on the SVG. The generated drawings are art direction, not an instruction to rasterise forms.
