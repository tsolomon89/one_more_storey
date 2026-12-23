# One More Storey — Gameplay Specification (Implemented Authority)

This document records the active gameplay rules implemented in **One More Storey** (version 2 default balance configuration in `src/config/balance.ts` and `src/domain/*`).

---

## 1. Accounts & Family Scope

- A family has one **Parent** account (bootstrapped via `npm run parent:create`) and separate **Reader** accounts created and managed by the parent (starting with two independent readers; additional readers can be added privately).
- Each reader owns an independent 5-storey house, reading history, wallet, item collection, room unlocks, treasures, and visit settings.
- Each reader is assigned a random shareable **Player ID** (`AAA-NN`, e.g. `PIP-12`, never the illustration placeholder `OWL-27`), separate from their private login username.
- There is no public sign-up, public directory, chat, leaderboard, seasonal calendar, parent-awarded prize store, or real-money payment system.

---

## 2. Finding, Reading & Finishing Books

- Readers discover books by title, author, or ISBN (Open Library and optional Google Books) or enter books manually (**Add by hand**). Paper and Kindle editions of the same work share one reading history.
- Shelves separate **Reading**, **Finished**, **Want to read**, and **Favourites** (independent flag).
- Optional progress logging supports paper pages (`currentPage / totalPages`) or manual Kindle percentage (`0–100%`). Progress updates never award points, and reaching 100% never auto-finishes a book.
- At most **one active reading attempt** exists per reader and work at a time.
- Finishing requires an explicit confirmation (**I finished it!** -> confirm or cancel) with the exact live point quote displayed up front (or **On your shelf · points pending** if length is unknown). No quizzes or timers are required.

---

## 3. Scoring, Word Bands, Difficulty & Rereads

Default version 2 word bands (inclusive, contiguous, configurable by the parent in `family_settings`):

| Word Band | Base (`×1` At my level) | Familiar (`×0.75`) | Challenging (`×1.5`) | Ambitious (`×2`) |
| --- | ---: | ---: | ---: | ---: |
| 0–50 | 10 | 8 | 15 | 20 |
| 51–100 | 16 | 12 | 24 | 32 |
| 101–250 | 24 | 18 | 36 | 48 |
| 251–500 | 32 | 24 | 48 | 64 |
| 501–1,000 | 40 | 30 | 60 | 80 |
| 1,001–2,500 | 60 | 45 | 90 | 120 |
| 2,501–5,000 | 80 | 60 | 120 | 160 |
| 5,001–10,000 | 120 | 90 | 180 | 240 |
| 10,001–20,000 | 180 | 135 | 270 | 360 |
| 20,001–35,000 | 240 | 180 | 360 | 480 |
| 35,001–50,000 | 320 | 240 | 480 | 640 |
| 50,001–75,000 | 400 | 300 | 600 | 800 |
| 75,001+ | 500 | 375 | 750 | 1,000 |

- **Exact Quarter-Unit Math & Rounding:** Multipliers are stored as integer quarter-units (`3/4`, `4/4`, `6/4`, `8/4`). First-read points round nearest half up (`Math.floor((base * quarters + 2) / 4)` — e.g. `10 × 0.75 = 7.5 -> 8`).
- **Rereads:** Intentional rereads (**Read again**) earn `Math.floor(previousAward / 2)` down to `0`, keeping every dated reading in history and showing a single spine on the Living Room bookshelf. Switching format (paper <-> Kindle) or edition does not reset reread history.
- **Confirmed Wordless vs Unknown Length:**
  - Confirmed wordless books (`isConfirmedWordless = true`, `0` words) qualify immediately for Band 0 (`10` base points).
  - Unknown-length books (`wordCount = null` and `wordBandIndex = null`) finish cleanly as `pending`. When the parent later selects a word band or exact count, pending finishes settle once in chronological completion order (`40`, then `20`, etc.).
- **One Award, Two Figures:** Every settled award adds the same integer to both **Lifetime points** and **Available points**. Shop purchases subtract from **Available points** only and never reduce lifetime points or revoke room keys.

---

## 4. The 15-Room House & Ordinal Room Unlocks

Five storeys × three columns (`Traditional` left, `Magical` centre, `Creative` right):

| Storey | Left (Traditional) | Centre (Magical) | Right (Creative) |
| --- | --- | --- | --- |
| 5 | Conservatory | Observatory | Rooftop Garden |
| 4 | Playroom | Secret Garden | Music Room |
| 3 | Kitchen | Potion Kitchen | Art Studio |
| 2 | Bedroom | Cloud Bedroom | Dream Bedroom |
| 1 | Living Room *(starter)* | Enchanted Library | Reading Room |

- Every reader starts with the **Living Room** unlocked (milestone ordinal 1, threshold `0`), its permanent protected **working bookshelf**, and free starter decorations including at least two free starter choices.
- Default lifetime-point thresholds for rooms 1–15: `0, 40, 100, 160, 220, 300, 380, 480, 600, 750, 900, 1050, 1200, 1350, 1500`.
- Crossing thresholds automatically grants **durable ordinal keys** (up to 15 total; no 16th room or stray key beyond 1,500 lifetime points). Keys unlock any remaining room in any order chosen by the reader, and unclaimed keys wait safely across sessions.
- Parent threshold edits never revoke already-earned keys or open rooms; lowering thresholds grants newly crossed ordinals once.

---

## 5. Shop, Permanent Ownership & Decorating

- Every room uses fixed semantic positions (slots) accepting compatible items. The Living Room working bookshelf is permanently protected and cannot be removed or covered.
- Previewing items in a room and cancelling cost nothing. Swapping between already-owned items costs nothing.
- Purchasing an item charges Available points and equips atomically in one transaction. Owned items belong permanently to the reader and can be reused simultaneously across all compatible rooms.
- Default shop pricing covers 10 categories × 3 tiers (`Standard / Special / Luxury`):
  - Small decorations (`5 / 10 / 20`), Pictures (`8 / 16 / 32`), Plants (`10 / 20 / 40`), Lamps (`15 / 30 / 60`), Curtains (`20 / 40 / 80`), Rugs (`25 / 50 / 100`), Flooring (`30 / 60 / 120`), Wallpaper (`40 / 80 / 160`), Furniture (`60 / 120 / 240`), Special room features (`100 / 200 / 400`).
- Items are tagged across 10 mixable collections (*Strawberry Garden*, *Woodland Friends*, *Moon and Stars*, *Under the Sea*, *Rainbow Dreams*, *English Country Cottage*, *Fairy Garden*, *Candy Kingdom*, *Dinosaur Adventure*, *Enchanted Castle*). Both illustrated looks for every room are attainable through normal play.

---

## 6. Eight Reading Treasures

Earned once per reader (free permanent decorative honours, independent of the wallet):

1. **Golden Bookmark** — First finished book (`>= 1` distinct finished work)
2. **Reading Trophy** — `10` distinct finished works
3. **Reading Chair** — `10,000` **Known words** read
4. **Grandfather Clock** — `100,000` **Known words** read
5. **Author's Writing Desk** — `5` distinct finished works by one known author
6. **Special Bookcase** — Complete all volumes of one defined series
7. **Golden Library Collection** — `100` distinct finished works
8. **Luxury Furniture Collection** — `1,000,000` **Known words** read

Only confirmed exact word counts contribute to **Known words** (across completed reads including rereads); approximate bands award points immediately without inventing word counts. If a parent adds an exact word count later, each completed attempt's contribution is backfilled once without altering settled points.

---

## 7. House Visits & Privacy

- Visits are **closed by default**. The owner toggles **Allow visits** and sets a visit secret distinct from their login password (rejecting blank, weak, or login-reused phrases).
- A signed-in visitor enters the owner's **Player ID** and **Visit secret** to receive a short-lived, read-only server grant bound to the policy's current `access_version`.
- Unknown Player ID, closed house, and wrong secret return one identical friendly error message.
- Visitors see the owner's decorated rooms with a persistent **Guest** badge and **Go home** button, and cannot edit, buy, finish books, or view private records.
- Bookshelves show decorative spines only unless the owner enables **Show my finished books to visitors** (sharing covers and titles only — never dates, scores, progress, or difficulty). Turning sharing off, closing visits, or changing the visit secret immediately invalidates active guest access.

---

## 8. Parent Administration

Parents (scoped strictly to their own family) manage:
- **Readers (`/parent/readers`):** Create reader logins, reset passwords (revoking active reader sessions), set per-reader default difficulty, and close a reader's visits without seeing their visit secret.
- **Pending Queue & Catalogue (`/parent/queue`):** Resolve unknown word lengths by band or exact count (with impact preview), confirm exact word counts, edit series metadata, override per-reader book difficulty, and merge duplicate works (preserving all reading histories with impact preview).
- **Balance & Export (`/parent/balance`):** Preview and edit word bands, multipliers, item prices, and room thresholds for future play, inspect family audit logs, and export the family reading history as JSON (with all password hashes and visit secrets stripped).
