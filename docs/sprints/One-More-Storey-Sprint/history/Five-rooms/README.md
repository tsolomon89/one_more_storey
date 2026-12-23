# Reading Dream House
## Family game specification · draft 0.1

*Reading Dream House* is a working title. The girls can name the game later.

Each reader starts in her own sitting room. She picks a book, finishes it on paper or Kindle and taps **I finished it!**. The book appears on her shelf. She earns points to spend on decorations, and her lifetime total opens more rooms. When all five rooms are open she can keep reading, collecting books and redecorating.

### Decisions from the family

- Each child has her own login, books, rewards and five-room house. The main room has a working bookshelf.
- A completed read earns one award. Tracking progress is optional. There is no partial award or extra completion bonus.
- The word-count band sets the base value. Difficulty is relative to the reader. The four multipliers are 0.75, 1, 1.5 and 2.
- Each successive reread pays less. Lifetime earnings open rooms automatically. Furniture purchases use the available balance without reducing lifetime earnings.
- Each room has fixed positions. Children choose which compatible items to display.
- The repo agent creates the game artwork. Use scalable, reusable SVG as the default. The family wants an app that works on a phone and laptop, with Vercel hosting.

### Proposals to test

Room names, order, thresholds, shop prices, word-count bands, rounding, the exact reread curve and the visual treatment are adjustable. The starting recommendation is a web app that can open from the iPhone Home Screen. This pack contains specifications and prompts only. No artwork is approved by this draft.

### Contents

| File | Purpose |
| --- | --- |
| [01 · Reading and rewards](01-Reading-and-rewards.md) | Book search, reading states, earnings, repeat reading and pacing |
| [02 · The house](02-The-house.md) | Five rooms, fixed positions, bookshelf behaviour and shopping |
| [03 · SVG production](03-SVG-production.md) | Rules for an interchangeable art library and a reusable production prompt |
| [04 · Technical design and checks](04-Technical-design-and-checks.md) | Family accounts, saves, mobile behaviour and release scenarios |
| [05 · Concept art](05-Concept-art.md) | Three visual questions and the briefs for the next creative pass |
| [Balance data](balance.json) | Proposed numbers in one machine-readable file, including the agreed multipliers |

### Brief for the coding agent when implementation begins

Read the repository instructions and these files together. Preserve established project conventions. Use the family decisions above as requirements and keep the balance settings editable in one place. Reuse established services and avoid adding a dependency on image generation during play.

Prove the complete journey in the sitting room first. A reader finishes a book, sees it on the shelf, buys one decoration, swaps it at a fixed position and finds the change on a second device. Then extend the same system to all five rooms and check the scenarios in file 04. Use image-generation AI for design references and produce the validated vector library described in file 03 inside the repository. Report what ran locally, what ran on actual devices, and any external services still needing configuration.

The next design discussion can use file 05 independently. The working name, exact palette and individual pieces of furniture can wait for that discussion.
