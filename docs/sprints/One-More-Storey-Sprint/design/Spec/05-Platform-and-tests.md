# Technical design and acceptance checks

## Delivery

Use a responsive web app hosted on Vercel. Support Safari on iPhone, the iPhone Home Screen web app and a laptop browser from one codebase. Include a suitable icon, manifest and standalone layout. Test the safe areas around phone controls, the on-screen keyboard and the return from the background. App Store distribution can be decided later.

On a phone, focus on one room at a time. Keep a clear route to **House**, **My books** and **Decorate**. Show the item picker below the room and keep the item being previewed visible. On wider screens, the picker can sit beside the room. Provide clear text labels, large tap areas, keyboard access, visible focus, a reduced-motion option and short animations that can be skipped. Never require dragging, precise taps on individual book spines, or colour recognition alone.

## Private family use

- Start with two separate child logins and one parent account. Additional readers can be provisioned privately. Each reader has an ID independent of their login and an individual house. The parent creates or resets credentials. Child email addresses, public sign-up and birth dates are unnecessary. The parent can switch between both libraries, adjust book matches and bands, and set challenge separately per child.
- Use established authentication and server-managed sessions. Keep credentials, service keys and access checks on the server. Enforce the signed-in reader's scope on every read and write. A child cannot claim another reader's award or alter the catalogue price. Sign-out clears the previous reader's local data.
- Send book search terms or identifiers to catalogue services without account details or reading history. Keep provider keys out of the client. Use a fallback cover and a manual entry route. A missing cover must never block a completion.
- Kindle is a reading format. Optional manual percentage entry works without an Amazon connection. No Amazon credentials, unofficial sync dependency or background completion triggers. A future supported integration could suggest a position or completion for the reader to confirm.

## What persists

| Record | Purpose |
| --- | --- |
| Family catalogue | Stable work ID, linked editions and ISBNs, title, author, cover reference, word count or band, source and verification state |
| Reader and work | Status, personal difficulty, current reading attempt, progress, favourite and read history |
| Completion | Unique attempt ID, date, reader, work, reading number, saved terms, award or pending status |
| Rewards and shop | Award and purchase records, lifetime total, available balance, owned item IDs and opened rooms |
| Room | Reader, room ID, equipped item per fixed position and version for conflict checks |
| Unlock | Reader, milestone, date earned and selected room if claimed. Enforce unique grant and unique room per reader. |
| Visit | Shareable player ID, owner controls, secret hash, access version and short-lived read-only guest permissions |
| Treasure | Reader, achievement, date earned and optional display position |

Use a persistent transactional database shared across devices. A completion, its award and all eligible room openings commit together. A pending completion receives its award once when priced. A purchase and its item ownership change commit together. Derive totals from the records or reconcile stored totals against them. Retried requests use the same operation ID. A unique reader and attempt constraint protects against two devices sending the same finish with different request IDs. Allow only one active attempt per child and work.

Refreshing a stale screen must not silently replace a newer saved layout. Require a connection to confirm rewards, purchases and room changes in the first version. On error show **Still to save**, preserve the attempted action for retry and query the server before replaying it. Never show a successful award twice. An accidental double tap cannot start a reread. Keep a parent-accessible way to correct metadata and export the family reading history. Back up the database before destructive migrations.

## Checks before release

| Scenario | Expected result |
| --- | --- |
| First login | Only the Living Room is open. Its empty bookcase and free starter choices work. Other rooms have previews. |
| 50 and 51 words at level | 10 and 16 points. A familiar 50-word book earns 8. A real wordless story and an unknown length follow distinct paths. |
| Physical page 24 of 40 or Kindle 60% | Both show 60%. Neither earns anything. A 100% progress update still needs explicit confirmation to finish. |
| Repeated finish or purchase requests from two devices | One reading event, one correct award or one debit. No double charges or negative wallet balance. |
| Alternating print and Kindle for the same story | Successive rewards of 40, 20, 10, 5, 2, 1, 0. One spine stays visible. A different reader earns their own first reward. |
| Unknown length, unavailable cover and a subsequent reread | Show a fallback cover. Keep dates in order. A parent setting a 40-point base at level resolves 40 and 20 exactly once. |
| Earn 40, spend 25 | Lifetime 40, wallet 15, one new room available even after spending. The rug remains owned after a room swap. |
| First award of 320 | Living Room plus five choices. Let the player open the Observatory first, defer other choices and later resume. |
| Simultaneous claims | The same earned choice cannot open two rooms. A player cannot consume two choices on one room. |
| 1,499 then 1,500 lifetime points | Fourteen then fifteen rooms available. More reading still earns points. No sixteenth room or stray key. |
| Tuning changes | Previously earned rooms and saved items survive. Lowering thresholds grants missing choices only once. |
| Furniture catalogue | Validate all 15 room configurations. Preview and cancel cost nothing. Items appear only where compatible. Prices match across views. |
| Shelf grows to 100 titles | All works are reachable, long titles wrap, favourites filter works and decorative books never count. |
| First finish and repeated milestone processing | One Golden Bookmark. A reader with only approximate bands sees a qualified known-word count. |
| Guest checks | Unknown ID, wrong key and closed house give the same failure. Correct credentials give read-only access. No private owner data is sent. Rotate, disable or expire and confirm existing access ends. |
| Visibility switches | With cover sharing off, decorative spines only. Turn on then off. The visitor can no longer retrieve those titles. |
| Phone and laptop | Test narrow portrait, landscape, standalone iPhone mode, keyboard and touch. The same reader finds the same items, titles, scores and room choices after signing back in. |
| Failed saves | Connection loss never produces a false confirmation. Reconcile before retry. Stale updates cannot silently overwrite another device’s newer save. |

Technical references include [Apple's Home Screen guide](https://support.apple.com/en-gb/guide/iphone/iphea86e5236/ios), [Vercel storage](https://vercel.com/docs/storage), [Amazon Parent Dashboard](https://parents.amazon.co.uk/intro), [Amazon login profile scopes](https://developer.amazon.com/docs/login-with-amazon/customer-profile.html) and the [OWASP session management guide](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html).
