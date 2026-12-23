# Technical design and acceptance checks

## Delivery

Use a responsive web app hosted on Vercel. Support Safari on iPhone, the iPhone Home Screen web app and a laptop browser from one codebase. Include a suitable icon, manifest and standalone layout. Test the safe areas around phone controls, the on-screen keyboard and the return from the background. App Store distribution can be decided later.

On a phone, focus on one room at a time. Keep a clear route to **House**, **My books** and **Decorate**. Show the item picker below the room and keep the item being previewed visible. On wider screens, the picker can sit beside the room. Provide clear text labels, large tap areas, keyboard access, visible focus, a reduced-motion option and short animations that can be skipped. Never require dragging, precise taps on individual book spines, or colour recognition alone.

## Private family use

- Two separate child logins and one parent account. The parent creates or resets credentials. Child email addresses, public sign-up and birth dates are unnecessary. The parent can switch between both libraries, adjust book matches and bands, and set challenge separately per child.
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

Use a persistent transactional database shared across devices. A completion, its award and all eligible room openings commit together. A pending completion receives its award once when priced. A purchase and its item ownership change commit together. Derive totals from the records or reconcile stored totals against them. Retried requests use the same operation ID. A unique reader and attempt constraint protects against two devices sending the same finish with different request IDs. Allow only one active attempt per child and work.

Refreshing a stale screen must not silently replace a newer saved layout. Require a connection to confirm rewards, purchases and room changes in the first version. On error show **Still to save**, preserve the attempted action for retry and query the server before replaying it. Never show a successful award twice. An accidental double tap cannot start a reread. Keep a parent-accessible way to correct metadata and export the family reading history. Back up the database before destructive migrations.

## Checks before calling the game ready

| Scenario | Expected result |
| --- | --- |
| First visit | Only the sitting room is open. Free choices and the empty bookshelf work without any reading points. |
| 50 and 51 words at level | The books earn 10 and 16 respectively. A familiar 50-word book earns 8 after rounding. |
| 99% and 100% progress | Neither grants points. A confirmed completion grants the displayed amount once. |
| Reread a 40-point book on another device or format | Awards follow 40, 20, 10, 5, 2, 1, 0. One work stays visible with the correct reading count. A sibling's first award is independent. |
| Unknown word count and no cover | A placeholder book appears as pending. Assigning its band once resolves the award. Repeating the save cannot duplicate it. |
| 40 earned, 32 spent, another 40 earned | Lifetime 80, balance 48, bedroom open, purchased rug available in both rooms. |
| First award of 320 | Three rooms are accessible, including the starting room. The next target is 480. |
| 959 and 960 lifetime points | Four rooms, then five. Later purchases cannot lock a room. New reading still earns rewards. |
| Two devices finish or buy the same item at once | One award or purchase. No duplicate debit and no negative balance. Refresh agrees on both devices. |
| Replace, cancel, restore, sign out and reopen | Previews cost nothing. The saved choices return for the correct reader after login. |
| More than eight finished works | The small shelf stays readable. The full library includes every work. The shelf opens with every furniture combination. |
| Phone and laptop | Test narrow portrait, landscape, standalone iPhone mode and desktop. Check touch, keyboard and a long title. List any unavailable device separately. |
| Service failure and access boundaries | A failed save is recoverable. A child cannot access a sibling's private records or a parent action by changing an ID. |

Technical references include [Apple's Home Screen guide](https://support.apple.com/en-gb/guide/iphone/iphea86e5236/ios), [Vercel storage](https://vercel.com/docs/storage), [Amazon Parent Dashboard](https://parents.amazon.co.uk/intro), [Amazon login profile scopes](https://developer.amazon.com/docs/login-with-amazon/customer-profile.html) and the OWASP guides to [authorisation](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) and [sessions](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html).
