# House visits and reading treasures

## The front door

The player who owns a house decides when it is open. A signed-in visitor enters that player’s shareable ID and a separate secret that the owner can set or change. This applies to any registered player on the same service, including a sibling. There is no public directory or friend search.

1. **My house key.** Visits start closed. Show the owner a stable, randomly assigned player ID, such as the fictional OWL-27 in the artwork. Keep the login username private. Offer **Allow visits**, **Change secret** and **Close visits**. Let the owner enter a memorable private phrase or choose a suggested phrase of unrelated words. Reject blank, common or easily guessed choices and reuse of the login password. A player can replace a forgotten secret without learning the previous one.
2. **Visit a house.** Ask for the player ID and visit secret. Use a masked field and a momentary reveal control. Explain that the login password stays private. Send only on explicit submission. On failure show one friendly message for an unknown ID, closed door or incorrect secret. Offer another try and **Go home**.
3. **Inside a visit.** Show the owner’s saved arrangement of available rooms and installed decorations. A persistent guest badge and **Go home** distinguish the visit. Visitors can inspect rooms, never redecorate, spend, log reading, buy items or collect rewards. Return the guest to their own previous room without changes.
4. **Bookshelf.** By default visitors see decorative spines only. An independent switch marked **Show my finished books to visitors** allows the owner to share finished titles and covers. Keep dates, notes, challenges, rewards, reading lists, progress, login details and balances private. Turning the switch off removes that view.
5. **Closing.** Changing the secret or closing the door invalidates existing visitor access. A visitor must enter the current pair again after leaving. No visit history, messages, likes, trading or public profiles.

### Access boundary for the repo agent

Use one visit record per owner. Keep a server-side secret hash using the same established secure password storage library as login. Never include the secret in a link, logs, local storage, a public response or analytics. Limit attempts by signed-in visitor, target and request source. Keep general login and visit-secret verification separate. No secret resets by email or sharing service are needed.

On success issue a short-lived server-side visitor grant for this visitor, this house and the current access version. Check owner settings and access version for every guest request. Keep each visit read-only and separate from the owner routes. On close, rotation or expiry, reject the next request and clear the guest view. While it is visible, periodically recheck access and always recheck on foregrounding. Avoid caching private responses. A display that has already been seen cannot be recalled.

Return only the owner-approved data. Do not send the full owner object to the browser and hide fields with CSS. Hiding a shelf after a change in permission must also clear previously displayed guest covers. A parent can reset a child’s login or close visits but does not need the secret.

[OWASP authorisation](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) · [Authentication](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) · [Logging](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)

## Reading treasures

Celebrate these once per reader. They are permanent decorations, independent of the wallet. Display them on a trophy ledge or in compatible room positions. If the target room is still locked, the treasure remains safe in **My treasures**.

| Achievement | Treasure |
| --- | --- |
| First finished book | Golden Bookmark |
| 10 distinct finished works | Reading Trophy |
| 10,000 known words read | Reading Chair |
| 100,000 known words read | Grandfather Clock |
| 5 distinct books by one author | Author’s Writing Desk |
| Complete one defined series | Special Bookcase |
| 100 distinct finished works | Golden Library Collection |
| 1,000,000 known words read | Luxury Furniture Collection |

Count each completed read, including deliberate rereads, toward words only if a reliable exact count exists. A selected band gives points immediately, but never invent a word total from it. Label the display **Known words** and allow the parent to fill gaps. Backfill the counted amount once for each reading. Track author and series by known identities. A parent can specify which volumes belong to a series if the catalogue is incomplete. No alternative bookcase can remove or obstruct the functional reading record.

There are no seasonal decorations, holiday calendars, parent-awarded prizes, real-world reward shop or redemption workflow. Parent tools are for accounts, reading metadata, tuning, privacy and data correction.
