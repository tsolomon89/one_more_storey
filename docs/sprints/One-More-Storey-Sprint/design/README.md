# One More Storey

## Game specification and illustrated design kit · 02

A book finished in the real world adds a spine to a shelf, earns points and helps light up another room. Every reader has one house, with 15 rooms across five storeys. Everyone starts in the Living Room with an armchair and a working bookshelf. The last might be a rooftop garden, a kitchen or an observatory. Each reader decides which room comes next.

Start with the [complete house](House/One-More-Storey.png). All concept boards are included as full-resolution PNGs. **Rooms** contains two coordinated looks per room and a row of interchangeable pieces on every sheet. **Views** contains eight mobile studies, each with three screens, and two wide layouts.

## What governs the game

| Reference | What it defines |
| --- | --- |
| [Reading and rewards](Spec/01-Reading-and-rewards.md) | Completion, difficulty, length bands, rereads and fallback pricing |
| [House and shop](Spec/02-House-and-shop.md) | Permanent rooms, thresholds, placement, ownership and prices |
| [Art direction](Spec/03-SVG-art-direction.md) | Shared style, room families, vector production and validation |
| [Visits and treasures](Spec/04-Visits-and-treasures.md) | Owner control, guest privacy and reading achievements |
| [Platform and tests](Spec/05-Platform-and-tests.md) | State, cross-device saves, accessibility, delivery and acceptance scenarios |
| [Room lookbook](Spec/06-Room-lookbook.md) | Each look and the pieces illustrated on its sheet |
| [Balance settings](Spec/balance.json) | Numeric rules and room IDs and artwork paths for this edition |

This edition supersedes the five-room draft. Its house layout is fixed. Room selection order is flexible. Costs and room thresholds are editable. Retain the 1,500-point final milestone with the intermediate milestones redistributed across 15 rooms. No seasonal content or parent reward system is in scope. The parent account remains for administration.

## Screens in reading order

The screen art explores the intended interaction. Use the written rules and balance data for behaviour. The book Willow Wood and the player ID in the drawings are illustrative. Screen labels, available choices, book records, point values and locks come from live state.

### [Welcome home](Views/01-Welcome-Home.png)

Sign in, see the cutaway and enter the Living Room. A new player begins with this room alone. The complete illustration shows a later save.

### [My books](Views/02-My-Books.png)

Open the working bookcase, find a title, add it or save it for later. Cover, title, author and score belong to the actual book.

### [Reading log](Views/10-Reading-Log.png)

Choose physical page or Kindle percentage. Optional progress can be updated, skipped or corrected without changing the score.

### [Finishing a book](Views/03-Finishing-a-Book.png)

Confirm one finish, celebrate, then let the player choose a room if a threshold has been reached. When no room is earned, show the shelf or return home.

### [Reading again](Views/09-Reading-Again.png)

Start a new attempt from a completed book. Explain the lower award before starting. Show zero if the book’s points are exhausted.

### [Decorating](Views/04-Decorating.png)

Tap a compatible position. Try items over the current room, confirm once, wait for a saved result. The shelf icon may change the frame but cannot remove the reading record.

### [Treasures](Views/06-Treasures.png)

Open the collection, inspect a one-off reading achievement and display it. The Golden Bookmark becomes available at the first completion.

### [House visits](Views/05-House-Visits.png)

The owner sets sharing on their own screen. The visitor enters the ID and visit secret separately on theirs. Show a Guest badge and Go home in the read-only view.

### [Choosing a room on a laptop](Views/07-House-on-a-laptop.png)

Display the house and available rooms side by side. Only unclaimed room IDs are selectable. Defer a choice without losing it. Show all candidates in a scrollable list.

### [Decorating on a laptop](Views/08-Decorating-on-a-laptop.png)

Keep the live room visible beside the item picker. Keep ownership, compatibility and costs identical to mobile.

## Brief for the repository agent

Read project instructions and the six specifications. Inspect the existing code before selecting libraries. Ship a single responsive family app targeting Vercel. Use the first full journey to verify integration, then carry the same behaviour through the house.

1. Prove account isolation, catalogue discovery and a single awarded completion reaching the functional Living Room shelf.
2. Prove a saved decoration, a new room choice and a second-device refresh. Expand to all 15 individually selectable rooms with a shared placement system.
3. Implement the owner's visit controls, restricted guest representation and achievement collection. Test duplicate submissions, role changes and a lost connection.
4. Use image-generation AI and the supplied reference boards to create original, reusable SVG assets in the repository. Preserve named groups, scale, colour controls, slot anchors and mobile readability. Build the user interface with real controls. Never make the game depend on live image generation or ship screenshots as the interface.
5. Run the checks in file 05 and capture phone and laptop results. Describe live integrations, configuration requirements, simulated data and any untested devices separately.

The pages in the accompanying concept book are for choosing a look with the girls. The individual PNGs here are the working references for the art and implementation teams.
