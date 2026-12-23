# One More Storey — Vector Asset Batch Review Log

- **Total exported standalone SVGs:** 318 (in `artifacts/oms/svg/`)
- **Required contract IDs (`contracts/art.json`):** 155 / 155 (100%)
- **Additional room-support & shared-shop SVGs:** 163
- **Automated validator (`npm run art:check`):** 0 defects (strict XML, valid viewBox, zero `<image>`/data-URI rasters, zero `<script>`/`<foreignObject>`/external refs, named editable layers).
- **Visual inspection evidence:** All 75 shared/interface/library/award/detail standalone SVGs visually examined on rendered contact sheet (`vectors-shared-sheet.png`); all 241 room shells, contract pairs, and support vectors visually examined across 30 room renders, 15 6-item strips, 2 cutaway house states, and 5 mixed-storey captures.

## Batch A — Architecture & House Shell (12 SVGs; 10 required)

All 12 architecture vectors visually inspected in house-complete, house-new, living-room-a/b, and standalone contact sheet. Clean honey-oak moulding, velvet keyhole curtains, twilight backdrop, garden plinth, and functional bookshelf.

| Asset ID | Contract | Group | ViewBox | Source File | Source Plate |
| --- | --- | --- | --- | --- | --- |
| `architecture-house-shell` | Required | architecture | `0 0 1200 1600` | `src/artwork/shared/architecture.ts` | `design/House/One-More-Storey.png` |
| `architecture-house-roof` | Required | architecture | `0 0 1200 280` | `src/artwork/shared/architecture.ts` | `design/House/One-More-Storey.png` |
| `architecture-house-plinth` | Required | architecture | `0 0 1200 240` | `src/artwork/shared/architecture.ts` | `design/House/One-More-Storey.png` |
| `architecture-house-twilight` | Required | architecture | `0 0 1200 1800` | `src/artwork/shared/architecture.ts` | `design/House/One-More-Storey.png` |
| `architecture-house-shutters` | Required | architecture | `0 0 1000 800` | `src/artwork/shared/architecture.ts` | `design/Views/07-House-on-a-laptop.png` |
| `architecture-curtain-emerald` | Extra | architecture | `0 0 1000 800` | `src/artwork/shared/architecture.ts` | `design/Views/07-House-on-a-laptop.png` |
| `architecture-curtain-claret` | Extra | architecture | `0 0 1000 800` | `src/artwork/shared/architecture.ts` | `design/Views/07-House-on-a-laptop.png` |
| `architecture-room-frame` | Required | architecture | `0 0 1000 800` | `src/artwork/shared/architecture.ts` | `design/Rooms/01-Living-Room.png` |
| `architecture-bookshelf-empty` | Required | architecture | `0 0 320 620` | `src/artwork/shared/architecture.ts` | `design/Rooms/01-Living-Room.png` |
| `architecture-bookshelf-spines` | Required | architecture | `0 0 320 620` | `src/artwork/shared/architecture.ts` | `design/Rooms/01-Living-Room.png` |
| `architecture-door-arch` | Required | architecture | `0 0 600 720` | `src/artwork/shared/architecture.ts` | `design/Views/01-Welcome-Home.png` |
| `architecture-open-book-panel` | Required | architecture | `0 0 800 420` | `src/artwork/shared/architecture.ts` | `design/Views/10-Reading-Log.png` |

## Batch B — Interface Icons & Chrome (15 SVGs; 15 required)

All 15 interface vectors visually inspected in standalone contact sheet and live app screens (sign-in, cutaway, visit-settings, edit-slots, finish-celebrate). Phase 1 ribbon text overlap fixed and verified.

| Asset ID | Contract | Group | ViewBox | Source File | Source Plate |
| --- | --- | --- | --- | --- | --- |
| `interface-app-mark` | Required | interface | `0 0 128 128` | `src/artwork/shared/interface.ts` | `design/Views/01-Welcome-Home.png` |
| `interface-title-ribbon` | Required | interface | `0 0 640 130` | `src/artwork/shared/interface.ts` | `design/House/One-More-Storey.png` |
| `interface-brass-star` | Required | interface | `0 0 100 100` | `src/artwork/shared/interface.ts` | `design/Views/01-Welcome-Home.png` |
| `interface-key-room` | Required | interface | `0 0 140 80` | `src/artwork/shared/interface.ts` | `design/Views/03-Finishing-a-Book.png` |
| `interface-key-visit` | Required | interface | `0 0 160 220` | `src/artwork/shared/interface.ts` | `design/Views/05-House-Visits.png` |
| `interface-nav-house` | Required | interface | `0 0 96 96` | `src/artwork/shared/interface.ts` | `design/Views/07-House-on-a-laptop.png` |
| `interface-nav-books` | Required | interface | `0 0 96 96` | `src/artwork/shared/interface.ts` | `design/Views/01-Welcome-Home.png` |
| `interface-nav-visit` | Required | interface | `0 0 96 96` | `src/artwork/shared/interface.ts` | `design/Views/01-Welcome-Home.png` |
| `interface-lock` | Required | interface | `0 0 96 96` | `src/artwork/shared/interface.ts` | `design/Views/06-Treasures.png` |
| `interface-plus` | Required | interface | `0 0 80 80` | `src/artwork/shared/interface.ts` | `design/Views/04-Decorating.png` |
| `interface-check` | Required | interface | `0 0 80 80` | `src/artwork/shared/interface.ts` | `design/Views/04-Decorating.png` |
| `interface-heart` | Required | interface | `0 0 80 80` | `src/artwork/shared/interface.ts` | `design/Views/02-My-Books.png` |
| `interface-back` | Required | interface | `0 0 80 80` | `src/artwork/shared/interface.ts` | `design/Views/09-Reading-Again.png` |
| `interface-bookmark-progress` | Required | interface | `0 0 80 110` | `src/artwork/shared/interface.ts` | `design/Views/09-Reading-Again.png` |
| `interface-price-star` | Required | interface | `0 0 80 80` | `src/artwork/shared/interface.ts` | `design/Views/08-Decorating-on-a-laptop.png` |

## Batch C — Library Covers & Reading Modes (9 SVGs; 7 required)

All 9 library vectors visually inspected in standalone contact sheet and live app screens (bookshelf, find-book, book-detail, choose-format, finish-celebrate, visit-guest). Paper book and Kindle vectors verified replacing raw emoji.

| Asset ID | Contract | Group | ViewBox | Source File | Source Plate |
| --- | --- | --- | --- | --- | --- |
| `library-book-fallback` | Required | library | `0 0 320 440` | `src/artwork/shared/library.ts` | `design/Views/02-My-Books.png` |
| `library-book-willow-wood` | Required | library | `0 0 320 440` | `src/artwork/shared/library.ts` | `design/Views/02-My-Books.png` |
| `library-book-willow-lake` | Extra | library | `0 0 320 440` | `src/artwork/shared/library.ts` | `design/Views/02-My-Books.png` |
| `library-book-little-willow` | Extra | library | `0 0 320 440` | `src/artwork/shared/library.ts` | `design/Views/02-My-Books.png` |
| `library-reading-paper` | Required | library | `0 0 240 180` | `src/artwork/shared/library.ts` | `design/Views/10-Reading-Log.png` |
| `library-reading-device` | Required | library | `0 0 180 240` | `src/artwork/shared/library.ts` | `design/Views/10-Reading-Log.png` |
| `library-completed-book` | Required | library | `0 0 240 240` | `src/artwork/shared/library.ts` | `design/Views/03-Finishing-a-Book.png` |
| `library-closed-door` | Required | library | `0 0 260 320` | `src/artwork/shared/library.ts` | `design/Views/05-House-Visits.png` |
| `library-guest-badge` | Required | library | `0 0 260 84` | `src/artwork/shared/library.ts` | `design/Views/05-House-Visits.png` |

## Batch D — Reading Treasures (8 Awards) (8 SVGs; 8 required)

All 8 treasure vectors visually inspected in standalone contact sheet, treasures--phone.png, treasure-detail--phone.png, and treasure-equipped--phone.png. Distinct silhouettes, golden highlights, crisp silhouettes in locked and unlocked states.

| Asset ID | Contract | Group | ViewBox | Source File | Source Plate |
| --- | --- | --- | --- | --- | --- |
| `awards-golden-bookmark` | Required | awards | `0 0 240 320` | `src/artwork/shared/awards.ts` | `design/Views/06-Treasures.png` |
| `awards-trophy` | Required | awards | `0 0 260 300` | `src/artwork/shared/awards.ts` | `design/Views/06-Treasures.png` |
| `awards-chair` | Required | awards | `0 0 320 320` | `src/artwork/shared/awards.ts` | `design/Views/06-Treasures.png` |
| `awards-clock` | Required | awards | `0 0 220 340` | `src/artwork/shared/awards.ts` | `design/Views/06-Treasures.png` |
| `awards-writing-desk` | Required | awards | `0 0 300 300` | `src/artwork/shared/awards.ts` | `design/Views/06-Treasures.png` |
| `awards-special-bookcase` | Required | awards | `0 0 300 320` | `src/artwork/shared/awards.ts` | `design/Views/06-Treasures.png` |
| `awards-golden-library` | Required | awards | `0 0 320 300` | `src/artwork/shared/awards.ts` | `design/Views/06-Treasures.png` |
| `awards-luxury-set` | Required | awards | `0 0 340 300` | `src/artwork/shared/awards.ts` | `design/Views/06-Treasures.png` |

## Batch E — Shared Decor & Catalogue Details (31 SVGs; 10 required)

All 31 shared catalog decor vectors (10 required + 21 extra shop styles across Woodland, Fairy, Candy, Dinosaur, Sea, Rainbow, Castle, Cottage, Moon) visually inspected in standalone contact sheet and decorate slot picker previews.

| Asset ID | Contract | Group | ViewBox | Source File | Source Plate |
| --- | --- | --- | --- | --- | --- |
| `detail-cherry-rug` | Required | detail | `0 0 500 200` | `src/artwork/shared/detail.ts` | `design/Views/08-Decorating-on-a-laptop.png` |
| `detail-wall-strawberries` | Required | detail | `0 0 1000 800` | `src/artwork/shared/detail.ts` | `design/Rooms/01-Living-Room.png` |
| `detail-wall-stars` | Required | detail | `0 0 1000 800` | `src/artwork/shared/detail.ts` | `design/Rooms/01-Living-Room.png` |
| `detail-frame-botanical` | Required | detail | `0 0 220 200` | `src/artwork/shared/detail.ts` | `design/Rooms/01-Living-Room.png` |
| `detail-frame-moon` | Required | detail | `0 0 220 200` | `src/artwork/shared/detail.ts` | `design/Rooms/01-Living-Room.png` |
| `detail-oak-floor` | Required | detail | `0 0 1000 260` | `src/artwork/shared/detail.ts` | `design/Rooms/01-Living-Room.png` |
| `detail-pale-floor` | Required | detail | `0 0 1000 260` | `src/artwork/shared/detail.ts` | `design/Rooms/01-Living-Room.png` |
| `detail-lamp-reading` | Required | detail | `0 0 220 420` | `src/artwork/shared/detail.ts` | `design/Rooms/01-Living-Room.png` |
| `detail-side-table` | Required | detail | `0 0 200 210` | `src/artwork/shared/detail.ts` | `design/Rooms/01-Living-Room.png` |
| `detail-window-arch` | Required | detail | `0 0 260 440` | `src/artwork/shared/detail.ts` | `design/Rooms/01-Living-Room.png` |
| `detail-wall-sea-shells` | Extra | detail | `0 0 1000 800` | `src/artwork/shared/detail.ts` | `—` |
| `detail-wall-castle-tapestry` | Extra | detail | `0 0 1000 800` | `src/artwork/shared/detail.ts` | `—` |
| `detail-floor-terracotta-tile` | Extra | detail | `0 0 1000 260` | `src/artwork/shared/detail.ts` | `—` |
| `detail-floor-starlight-parquet` | Extra | detail | `0 0 1000 260` | `src/artwork/shared/detail.ts` | `—` |
| `detail-rug-peppermint` | Extra | detail | `0 0 500 260` | `src/artwork/shared/detail.ts` | `—` |
| `detail-frame-coral-reef` | Extra | detail | `0 0 220 200` | `src/artwork/shared/detail.ts` | `—` |
| `detail-frame-dino-meadow` | Extra | detail | `0 0 220 200` | `src/artwork/shared/detail.ts` | `—` |
| `detail-frame-enchanted-crest` | Extra | detail | `0 0 220 200` | `src/artwork/shared/detail.ts` | `—` |
| `detail-lamp-sugar-lantern` | Extra | detail | `0 0 300 300` | `src/artwork/shared/detail.ts` | `—` |
| `detail-curtain-rainbow-sheer` | Extra | detail | `0 0 320 460` | `src/artwork/shared/detail.ts` | `—` |
| `detail-curtain-floral-linen` | Extra | detail | `0 0 320 460` | `src/artwork/shared/detail.ts` | `—` |
| `detail-curtain-royal-velvet` | Extra | detail | `0 0 320 460` | `src/artwork/shared/detail.ts` | `—` |
| `detail-plant-woodland-fern` | Extra | detail | `0 0 240 280` | `src/artwork/shared/detail.ts` | `—` |
| `detail-plant-fairy-blossom` | Extra | detail | `0 0 240 280` | `src/artwork/shared/detail.ts` | `—` |
| `detail-plant-rose-topiary` | Extra | detail | `0 0 240 280` | `src/artwork/shared/detail.ts` | `—` |
| `detail-small-acorn-tea` | Extra | detail | `0 0 220 200` | `src/artwork/shared/detail.ts` | `—` |
| `detail-small-fairy-globe` | Extra | detail | `0 0 220 200` | `src/artwork/shared/detail.ts` | `—` |
| `detail-small-brass-astrolabe` | Extra | detail | `0 0 220 200` | `src/artwork/shared/detail.ts` | `—` |
| `detail-lamp-crystal-lantern` | Extra | detail | `0 0 300 300` | `src/artwork/shared/detail.ts` | `—` |
| `detail-seat-royal-velvet` | Extra | detail | `0 0 400 400` | `src/artwork/shared/detail.ts` | `—` |
| `detail-feature-starlight-lectern` | Extra | detail | `0 0 400 400` | `src/artwork/shared/detail.ts` | `—` |

## Batch F — Storey 1 Rooms (Living Room, Enchanted Library, Reading Room) (38 SVGs; 21 required)

Inspected across A/B phone & laptop renders, 6-item strips, and mixed-storey extra capture. Phase 1 living-room fixes (arch transparency, lamp glow clipping, Nano Banana strawberry chair) and Phase 5 Round 2 enchanted-library-lantern-a base join fix verified.

| Asset ID | Contract | Group | ViewBox | Source File | Source Plate |
| --- | --- | --- | --- | --- | --- |
| `living-room-shell` | Required | room-shell | `0 0 1000 800` | `src/artwork/rooms/living-room.ts` | `design/Rooms/01-Living-Room.png` |
| `living-room-frame` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/living-room.ts` | `design/Rooms/01-Living-Room.png` |
| `living-room-seat-a` | Required | room-pair | `0 0 400 400` | `src/artwork/rooms/living-room.ts` | `design/Rooms/01-Living-Room.png` |
| `living-room-seat-b` | Required | room-pair | `0 0 400 400` | `src/artwork/rooms/living-room.ts` | `design/Rooms/01-Living-Room.png` |
| `living-room-side-light-a` | Required | room-pair | `0 0 300 300` | `src/artwork/rooms/living-room.ts` | `design/Rooms/01-Living-Room.png` |
| `living-room-side-light-b` | Required | room-pair | `0 0 300 300` | `src/artwork/rooms/living-room.ts` | `design/Rooms/01-Living-Room.png` |
| `living-room-rug-a` | Required | room-pair | `0 0 500 200` | `src/artwork/rooms/living-room.ts` | `design/Rooms/01-Living-Room.png` |
| `living-room-rug-b` | Required | room-pair | `0 0 500 200` | `src/artwork/rooms/living-room.ts` | `design/Rooms/01-Living-Room.png` |
| `enchanted-library-shell` | Required | room-shell | `0 0 1000 800` | `src/artwork/rooms/enchanted-library.ts` | `design/Rooms/02-Enchanted-Library.png` |
| `enchanted-library-frame` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/enchanted-library.ts` | `design/Rooms/02-Enchanted-Library.png` |
| `enchanted-library-lectern-a` | Required | room-pair | `0 0 400 400` | `src/artwork/rooms/enchanted-library.ts` | `design/Rooms/02-Enchanted-Library.png` |
| `enchanted-library-lectern-b` | Required | room-pair | `0 0 400 400` | `src/artwork/rooms/enchanted-library.ts` | `design/Rooms/02-Enchanted-Library.png` |
| `enchanted-library-lantern-a` | Required | room-pair | `0 0 300 300` | `src/artwork/rooms/enchanted-library.ts` | `design/Rooms/02-Enchanted-Library.png` |
| `enchanted-library-lantern-b` | Required | room-pair | `0 0 300 300` | `src/artwork/rooms/enchanted-library.ts` | `design/Rooms/02-Enchanted-Library.png` |
| `enchanted-library-book-a` | Required | room-pair | `0 0 360 260` | `src/artwork/rooms/enchanted-library.ts` | `design/Rooms/02-Enchanted-Library.png` |
| `enchanted-library-book-b` | Required | room-pair | `0 0 360 260` | `src/artwork/rooms/enchanted-library.ts` | `design/Rooms/02-Enchanted-Library.png` |
| `enchanted-library-wall-golden` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/enchanted-library.ts` | `design/Rooms/02-Enchanted-Library.png` |
| `enchanted-library-wall-hollow` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/enchanted-library.ts` | `design/Rooms/02-Enchanted-Library.png` |
| `enchanted-library-arch-stars` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/enchanted-library.ts` | `design/Rooms/02-Enchanted-Library.png` |
| `enchanted-library-arch-ivy` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/enchanted-library.ts` | `design/Rooms/02-Enchanted-Library.png` |
| `enchanted-library-rug-sun` | Extra | room-support | `0 0 500 200` | `src/artwork/rooms/enchanted-library.ts` | `design/Rooms/02-Enchanted-Library.png` |
| `enchanted-library-rug-fern` | Extra | room-support | `0 0 500 200` | `src/artwork/rooms/enchanted-library.ts` | `design/Rooms/02-Enchanted-Library.png` |
| `reading-room-shell` | Required | room-shell | `0 0 1000 800` | `src/artwork/rooms/reading-room.ts` | `design/Rooms/03-Reading-Room.png` |
| `reading-room-frame` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/reading-room.ts` | `design/Rooms/03-Reading-Room.png` |
| `reading-room-bench-a` | Required | room-pair | `0 0 760 280` | `src/artwork/rooms/reading-room.ts` | `design/Rooms/03-Reading-Room.png` |
| `reading-room-bench-b` | Required | room-pair | `0 0 760 280` | `src/artwork/rooms/reading-room.ts` | `design/Rooms/03-Reading-Room.png` |
| `reading-room-cushion-a` | Required | room-pair | `0 0 240 240` | `src/artwork/rooms/reading-room.ts` | `design/Rooms/03-Reading-Room.png` |
| `reading-room-cushion-b` | Required | room-pair | `0 0 240 240` | `src/artwork/rooms/reading-room.ts` | `design/Rooms/03-Reading-Room.png` |
| `reading-room-tabletop-a` | Required | room-pair | `0 0 260 260` | `src/artwork/rooms/reading-room.ts` | `design/Rooms/03-Reading-Room.png` |
| `reading-room-tabletop-b` | Required | room-pair | `0 0 260 260` | `src/artwork/rooms/reading-room.ts` | `design/Rooms/03-Reading-Room.png` |
| `reading-room-wall-orchard` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/reading-room.ts` | `design/Rooms/03-Reading-Room.png` |
| `reading-room-wall-wildflower` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/reading-room.ts` | `design/Rooms/03-Reading-Room.png` |
| `reading-room-vines-orchard` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/reading-room.ts` | `design/Rooms/03-Reading-Room.png` |
| `reading-room-vines-wisteria` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/reading-room.ts` | `design/Rooms/03-Reading-Room.png` |
| `reading-room-rug-woven` | Extra | room-support | `0 0 500 200` | `src/artwork/rooms/reading-room.ts` | `design/Rooms/03-Reading-Room.png` |
| `reading-room-rug-daisy` | Extra | room-support | `0 0 500 200` | `src/artwork/rooms/reading-room.ts` | `design/Rooms/03-Reading-Room.png` |
| `reading-room-cat-ginger` | Extra | room-support | `0 0 240 140` | `src/artwork/rooms/reading-room.ts` | `design/Rooms/03-Reading-Room.png` |
| `reading-room-cat-grey` | Extra | room-support | `0 0 240 140` | `src/artwork/rooms/reading-room.ts` | `design/Rooms/03-Reading-Room.png` |

## Batch G — Storey 2 Rooms (Bedroom, Cloud Bedroom, Dream Bedroom) (57 SVGs; 21 required)

Inspected across A/B phone & laptop renders, 6-item strips, and mixed-storey extra capture. Cloud Bedroom and Dream Bedroom clean. Phase 5 Round 2 bedroom-b behind-lamp vase removal and bedroom-a right bedside anchor clearance verified.

| Asset ID | Contract | Group | ViewBox | Source File | Source Plate |
| --- | --- | --- | --- | --- | --- |
| `bedroom-shell` | Required | room-shell | `0 0 1000 800` | `src/artwork/rooms/bedroom.ts` | `design/Rooms/04-Bedroom.png` |
| `bedroom-frame-overlay` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/bedroom.ts` | `design/Rooms/04-Bedroom.png` |
| `bedroom-bed-a` | Required | room-pair | `0 0 580 424` | `src/artwork/rooms/bedroom.ts` | `design/Rooms/04-Bedroom.png` |
| `bedroom-bed-b` | Required | room-pair | `0 0 580 424` | `src/artwork/rooms/bedroom.ts` | `design/Rooms/04-Bedroom.png` |
| `bedroom-bedside-a` | Required | room-pair | `0 0 260 300` | `src/artwork/rooms/bedroom.ts` | `design/Rooms/04-Bedroom.png` |
| `bedroom-bedside-b` | Required | room-pair | `0 0 260 300` | `src/artwork/rooms/bedroom.ts` | `design/Rooms/04-Bedroom.png` |
| `bedroom-linen-a` | Required | room-pair | `0 0 492 248` | `src/artwork/rooms/bedroom.ts` | `design/Rooms/04-Bedroom.png` |
| `bedroom-linen-b` | Required | room-pair | `0 0 492 248` | `src/artwork/rooms/bedroom.ts` | `design/Rooms/04-Bedroom.png` |
| `bedroom-wall-rose` | Extra | room-support | `0 0 872 560` | `src/artwork/rooms/bedroom.ts` | `design/Rooms/04-Bedroom.png` |
| `bedroom-wall-bluebell` | Extra | room-support | `0 0 872 560` | `src/artwork/rooms/bedroom.ts` | `design/Rooms/04-Bedroom.png` |
| `bedroom-floor-oak` | Extra | room-support | `0 0 872 150` | `src/artwork/rooms/bedroom.ts` | `design/Rooms/04-Bedroom.png` |
| `bedroom-floor-pale` | Extra | room-support | `0 0 872 150` | `src/artwork/rooms/bedroom.ts` | `design/Rooms/04-Bedroom.png` |
| `bedroom-curtain-rose` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/bedroom.ts` | `design/Rooms/04-Bedroom.png` |
| `bedroom-curtain-bluebell` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/bedroom.ts` | `design/Rooms/04-Bedroom.png` |
| `bedroom-picture-landscape` | Extra | room-support | `0 0 280 180` | `src/artwork/rooms/bedroom.ts` | `design/Rooms/04-Bedroom.png` |
| `bedroom-picture-bluebells` | Extra | room-support | `0 0 280 180` | `src/artwork/rooms/bedroom.ts` | `design/Rooms/04-Bedroom.png` |
| `bedroom-nightstand-cherry` | Extra | room-support | `0 0 210 210` | `src/artwork/rooms/bedroom.ts` | `design/Rooms/04-Bedroom.png` |
| `bedroom-nightstand-blue` | Extra | room-support | `0 0 210 210` | `src/artwork/rooms/bedroom.ts` | `design/Rooms/04-Bedroom.png` |
| `bedroom-right-stand` | Extra | room-support | `0 0 136 146` | `src/artwork/rooms/bedroom.ts` | `design/Rooms/04-Bedroom.png` |
| `bedroom-roses-vase` | Extra | room-support | `0 0 180 200` | `src/artwork/rooms/bedroom.ts` | `design/Rooms/04-Bedroom.png` |
| `bedroom-tabletop-doily` | Extra | room-support | `0 0 180 200` | `src/artwork/rooms/bedroom.ts` | `design/Rooms/04-Bedroom.png` |
| `bedroom-rug-rose` | Extra | room-support | `0 0 680 140` | `src/artwork/rooms/bedroom.ts` | `design/Rooms/04-Bedroom.png` |
| `bedroom-rug-bluebell` | Extra | room-support | `0 0 680 160` | `src/artwork/rooms/bedroom.ts` | `design/Rooms/04-Bedroom.png` |
| `cloud-bedroom-shell` | Required | room-shell | `0 0 1000 800` | `src/artwork/rooms/cloud-bedroom.ts` | `design/Rooms/05-Cloud-Bedroom.png` |
| `cloud-bedroom-frame-overlay` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/cloud-bedroom.ts` | `design/Rooms/05-Cloud-Bedroom.png` |
| `cloud-bedroom-bed-a` | Required | room-pair | `0 0 680 390` | `src/artwork/rooms/cloud-bedroom.ts` | `design/Rooms/05-Cloud-Bedroom.png` |
| `cloud-bedroom-bed-b` | Required | room-pair | `0 0 680 390` | `src/artwork/rooms/cloud-bedroom.ts` | `design/Rooms/05-Cloud-Bedroom.png` |
| `cloud-bedroom-mobile-a` | Required | room-pair | `0 0 300 280` | `src/artwork/rooms/cloud-bedroom.ts` | `design/Rooms/05-Cloud-Bedroom.png` |
| `cloud-bedroom-mobile-b` | Required | room-pair | `0 0 300 280` | `src/artwork/rooms/cloud-bedroom.ts` | `design/Rooms/05-Cloud-Bedroom.png` |
| `cloud-bedroom-cushion-a` | Required | room-pair | `0 0 220 200` | `src/artwork/rooms/cloud-bedroom.ts` | `design/Rooms/05-Cloud-Bedroom.png` |
| `cloud-bedroom-cushion-b` | Required | room-pair | `0 0 240 170` | `src/artwork/rooms/cloud-bedroom.ts` | `design/Rooms/05-Cloud-Bedroom.png` |
| `cloud-bedroom-wall-moon-milk` | Extra | room-support | `0 0 872 560` | `src/artwork/rooms/cloud-bedroom.ts` | `design/Rooms/05-Cloud-Bedroom.png` |
| `cloud-bedroom-wall-sunrise` | Extra | room-support | `0 0 872 560` | `src/artwork/rooms/cloud-bedroom.ts` | `design/Rooms/05-Cloud-Bedroom.png` |
| `cloud-bedroom-floor-moon-milk` | Extra | room-support | `0 0 872 150` | `src/artwork/rooms/cloud-bedroom.ts` | `design/Rooms/05-Cloud-Bedroom.png` |
| `cloud-bedroom-floor-sunrise` | Extra | room-support | `0 0 872 150` | `src/artwork/rooms/cloud-bedroom.ts` | `design/Rooms/05-Cloud-Bedroom.png` |
| `cloud-bedroom-canopy-moon-milk` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/cloud-bedroom.ts` | `design/Rooms/05-Cloud-Bedroom.png` |
| `cloud-bedroom-canopy-sunrise` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/cloud-bedroom.ts` | `design/Rooms/05-Cloud-Bedroom.png` |
| `cloud-bedroom-glow-moon` | Extra | room-support | `0 0 420 340` | `src/artwork/rooms/cloud-bedroom.ts` | `design/Rooms/05-Cloud-Bedroom.png` |
| `cloud-bedroom-glow-sun` | Extra | room-support | `0 0 420 340` | `src/artwork/rooms/cloud-bedroom.ts` | `design/Rooms/05-Cloud-Bedroom.png` |
| `cloud-bedroom-rug-moon` | Extra | room-support | `0 0 540 140` | `src/artwork/rooms/cloud-bedroom.ts` | `design/Rooms/05-Cloud-Bedroom.png` |
| `cloud-bedroom-rug-pompom` | Extra | room-support | `0 0 540 150` | `src/artwork/rooms/cloud-bedroom.ts` | `design/Rooms/05-Cloud-Bedroom.png` |
| `dream-bedroom-shell` | Required | room-shell | `0 0 1000 800` | `src/artwork/rooms/dream-bedroom.ts` | `design/Rooms/06-Dream-Bedroom.png` |
| `dream-bedroom-frame-overlay` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/dream-bedroom.ts` | `design/Rooms/06-Dream-Bedroom.png` |
| `dream-bedroom-loft-a` | Required | room-pair | `0 0 700 540` | `src/artwork/rooms/dream-bedroom.ts` | `design/Rooms/06-Dream-Bedroom.png` |
| `dream-bedroom-loft-b` | Required | room-pair | `0 0 700 540` | `src/artwork/rooms/dream-bedroom.ts` | `design/Rooms/06-Dream-Bedroom.png` |
| `dream-bedroom-lamp-a` | Required | room-pair | `0 0 200 220` | `src/artwork/rooms/dream-bedroom.ts` | `design/Rooms/06-Dream-Bedroom.png` |
| `dream-bedroom-lamp-b` | Required | room-pair | `0 0 180 240` | `src/artwork/rooms/dream-bedroom.ts` | `design/Rooms/06-Dream-Bedroom.png` |
| `dream-bedroom-rug-a` | Required | room-pair | `0 0 560 150` | `src/artwork/rooms/dream-bedroom.ts` | `design/Rooms/06-Dream-Bedroom.png` |
| `dream-bedroom-rug-b` | Required | room-pair | `0 0 580 150` | `src/artwork/rooms/dream-bedroom.ts` | `design/Rooms/06-Dream-Bedroom.png` |
| `dream-bedroom-wall-coral` | Extra | room-support | `0 0 872 560` | `src/artwork/rooms/dream-bedroom.ts` | `design/Rooms/06-Dream-Bedroom.png` |
| `dream-bedroom-wall-nautical` | Extra | room-support | `0 0 872 560` | `src/artwork/rooms/dream-bedroom.ts` | `design/Rooms/06-Dream-Bedroom.png` |
| `dream-bedroom-floor-oak` | Extra | room-support | `0 0 872 150` | `src/artwork/rooms/dream-bedroom.ts` | `design/Rooms/06-Dream-Bedroom.png` |
| `dream-bedroom-floor-pale` | Extra | room-support | `0 0 872 150` | `src/artwork/rooms/dream-bedroom.ts` | `design/Rooms/06-Dream-Bedroom.png` |
| `dream-bedroom-bunting-pennants` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/dream-bedroom.ts` | `design/Rooms/06-Dream-Bedroom.png` |
| `dream-bedroom-bunting-signal` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/dream-bedroom.ts` | `design/Rooms/06-Dream-Bedroom.png` |
| `dream-bedroom-side-treehouse` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/dream-bedroom.ts` | `design/Rooms/06-Dream-Bedroom.png` |
| `dream-bedroom-side-sail` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/dream-bedroom.ts` | `design/Rooms/06-Dream-Bedroom.png` |

## Batch H — Storey 3 Rooms (Kitchen, Potion Kitchen, Art Studio) (53 SVGs; 21 required)

Inspected across A/B phone & laptop renders, 6-item strips, and mixed-storey extra capture. Kitchen clean. Phase 5 Round 2 potion-kitchen-shell right stone pedestal opacity and art-studio-pot-b blue botanical flower motif verified.

| Asset ID | Contract | Group | ViewBox | Source File | Source Plate |
| --- | --- | --- | --- | --- | --- |
| `kitchen-shell` | Required | room-shell | `0 0 1000 800` | `src/artwork/rooms/kitchen.ts` | `design/Rooms/07-Kitchen.png` |
| `kitchen-frame-overlay` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/kitchen.ts` | `design/Rooms/07-Kitchen.png` |
| `kitchen-cooker-a` | Required | room-pair | `0 0 316 224` | `src/artwork/rooms/kitchen.ts` | `design/Rooms/07-Kitchen.png` |
| `kitchen-cooker-b` | Required | room-pair | `0 0 316 224` | `src/artwork/rooms/kitchen.ts` | `design/Rooms/07-Kitchen.png` |
| `kitchen-hob-a` | Required | room-pair | `0 0 220 190` | `src/artwork/rooms/kitchen.ts` | `design/Rooms/07-Kitchen.png` |
| `kitchen-hob-b` | Required | room-pair | `0 0 220 190` | `src/artwork/rooms/kitchen.ts` | `design/Rooms/07-Kitchen.png` |
| `kitchen-island-a` | Required | room-pair | `0 0 220 160` | `src/artwork/rooms/kitchen.ts` | `design/Rooms/07-Kitchen.png` |
| `kitchen-island-b` | Required | room-pair | `0 0 220 160` | `src/artwork/rooms/kitchen.ts` | `design/Rooms/07-Kitchen.png` |
| `kitchen-wall-blue` | Extra | room-support | `0 0 872 560` | `src/artwork/rooms/kitchen.ts` | `design/Rooms/07-Kitchen.png` |
| `kitchen-wall-pink-tile` | Extra | room-support | `0 0 872 560` | `src/artwork/rooms/kitchen.ts` | `design/Rooms/07-Kitchen.png` |
| `kitchen-floor-oak` | Extra | room-support | `0 0 872 150` | `src/artwork/rooms/kitchen.ts` | `design/Rooms/07-Kitchen.png` |
| `kitchen-floor-pale` | Extra | room-support | `0 0 872 150` | `src/artwork/rooms/kitchen.ts` | `design/Rooms/07-Kitchen.png` |
| `kitchen-cabinets-sage` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/kitchen.ts` | `design/Rooms/07-Kitchen.png` |
| `kitchen-cabinets-cream` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/kitchen.ts` | `design/Rooms/07-Kitchen.png` |
| `kitchen-island-table` | Extra | room-support | `0 0 560 210` | `src/artwork/rooms/kitchen.ts` | `design/Rooms/07-Kitchen.png` |
| `kitchen-towel-blue` | Extra | room-support | `0 0 180 200` | `src/artwork/rooms/kitchen.ts` | `design/Rooms/07-Kitchen.png` |
| `kitchen-towel-gingham` | Extra | room-support | `0 0 180 200` | `src/artwork/rooms/kitchen.ts` | `design/Rooms/07-Kitchen.png` |
| `potion-kitchen-shell` | Required | room-shell | `0 0 1000 800` | `src/artwork/rooms/potion-kitchen.ts` | `design/Rooms/08-Potion-Kitchen.png` |
| `potion-kitchen-frame-overlay` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/potion-kitchen.ts` | `design/Rooms/08-Potion-Kitchen.png` |
| `potion-kitchen-vessel-a` | Required | room-pair | `0 0 376 300` | `src/artwork/rooms/potion-kitchen.ts` | `design/Rooms/08-Potion-Kitchen.png` |
| `potion-kitchen-vessel-b` | Required | room-pair | `0 0 376 300` | `src/artwork/rooms/potion-kitchen.ts` | `design/Rooms/08-Potion-Kitchen.png` |
| `potion-kitchen-bottle-a` | Required | room-pair | `0 0 180 260` | `src/artwork/rooms/potion-kitchen.ts` | `design/Rooms/08-Potion-Kitchen.png` |
| `potion-kitchen-bottle-b` | Required | room-pair | `0 0 180 260` | `src/artwork/rooms/potion-kitchen.ts` | `design/Rooms/08-Potion-Kitchen.png` |
| `potion-kitchen-pendant-a` | Required | room-pair | `0 0 200 260` | `src/artwork/rooms/potion-kitchen.ts` | `design/Rooms/08-Potion-Kitchen.png` |
| `potion-kitchen-pendant-b` | Required | room-pair | `0 0 200 260` | `src/artwork/rooms/potion-kitchen.ts` | `design/Rooms/08-Potion-Kitchen.png` |
| `potion-kitchen-wall-moonwater` | Extra | room-support | `0 0 872 560` | `src/artwork/rooms/potion-kitchen.ts` | `design/Rooms/08-Potion-Kitchen.png` |
| `potion-kitchen-wall-sunbeam` | Extra | room-support | `0 0 872 560` | `src/artwork/rooms/potion-kitchen.ts` | `design/Rooms/08-Potion-Kitchen.png` |
| `potion-kitchen-floor-moonwater` | Extra | room-support | `0 0 872 150` | `src/artwork/rooms/potion-kitchen.ts` | `design/Rooms/08-Potion-Kitchen.png` |
| `potion-kitchen-floor-sunbeam` | Extra | room-support | `0 0 872 150` | `src/artwork/rooms/potion-kitchen.ts` | `design/Rooms/08-Potion-Kitchen.png` |
| `potion-kitchen-crystals-lavender` | Extra | room-support | `0 0 214 210` | `src/artwork/rooms/potion-kitchen.ts` | `design/Rooms/08-Potion-Kitchen.png` |
| `potion-kitchen-crystals-sunlight` | Extra | room-support | `0 0 214 210` | `src/artwork/rooms/potion-kitchen.ts` | `design/Rooms/08-Potion-Kitchen.png` |
| `potion-kitchen-bottles-pastel` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/potion-kitchen.ts` | `design/Rooms/08-Potion-Kitchen.png` |
| `potion-kitchen-bottles-honey` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/potion-kitchen.ts` | `design/Rooms/08-Potion-Kitchen.png` |
| `potion-kitchen-steam-mint` | Extra | room-support | `0 0 336 316` | `src/artwork/rooms/potion-kitchen.ts` | `design/Rooms/08-Potion-Kitchen.png` |
| `potion-kitchen-steam-apricot` | Extra | room-support | `0 0 336 316` | `src/artwork/rooms/potion-kitchen.ts` | `design/Rooms/08-Potion-Kitchen.png` |
| `potion-kitchen-glow-moonwater` | Extra | room-support | `0 0 600 440` | `src/artwork/rooms/potion-kitchen.ts` | `design/Rooms/08-Potion-Kitchen.png` |
| `potion-kitchen-glow-sunbeam` | Extra | room-support | `0 0 600 440` | `src/artwork/rooms/potion-kitchen.ts` | `design/Rooms/08-Potion-Kitchen.png` |
| `art-studio-shell` | Required | room-shell | `0 0 1000 800` | `src/artwork/rooms/art-studio.ts` | `design/Rooms/09-Art-Studio.png` |
| `art-studio-frame-overlay` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/art-studio.ts` | `design/Rooms/09-Art-Studio.png` |
| `art-studio-workstation-a` | Required | room-pair | `0 0 472 508` | `src/artwork/rooms/art-studio.ts` | `design/Rooms/09-Art-Studio.png` |
| `art-studio-workstation-b` | Required | room-pair | `0 0 472 508` | `src/artwork/rooms/art-studio.ts` | `design/Rooms/09-Art-Studio.png` |
| `art-studio-tools-a` | Required | room-pair | `0 0 220 150` | `src/artwork/rooms/art-studio.ts` | `design/Rooms/09-Art-Studio.png` |
| `art-studio-tools-b` | Required | room-pair | `0 0 220 150` | `src/artwork/rooms/art-studio.ts` | `design/Rooms/09-Art-Studio.png` |
| `art-studio-pot-a` | Required | room-pair | `0 0 200 240` | `src/artwork/rooms/art-studio.ts` | `design/Rooms/09-Art-Studio.png` |
| `art-studio-pot-b` | Required | room-pair | `0 0 200 240` | `src/artwork/rooms/art-studio.ts` | `design/Rooms/09-Art-Studio.png` |
| `art-studio-wall-sunflower` | Extra | room-support | `0 0 872 560` | `src/artwork/rooms/art-studio.ts` | `design/Rooms/09-Art-Studio.png` |
| `art-studio-wall-teal` | Extra | room-support | `0 0 872 560` | `src/artwork/rooms/art-studio.ts` | `design/Rooms/09-Art-Studio.png` |
| `art-studio-floor-oak` | Extra | room-support | `0 0 872 150` | `src/artwork/rooms/art-studio.ts` | `design/Rooms/09-Art-Studio.png` |
| `art-studio-floor-walnut` | Extra | room-support | `0 0 872 150` | `src/artwork/rooms/art-studio.ts` | `design/Rooms/09-Art-Studio.png` |
| `art-studio-side-sunny` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/art-studio.ts` | `design/Rooms/09-Art-Studio.png` |
| `art-studio-side-printmaker` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/art-studio.ts` | `design/Rooms/09-Art-Studio.png` |
| `art-studio-rug-braided` | Extra | room-support | `0 0 560 140` | `src/artwork/rooms/art-studio.ts` | `design/Rooms/09-Art-Studio.png` |
| `art-studio-rug-checked` | Extra | room-support | `0 0 640 140` | `src/artwork/rooms/art-studio.ts` | `design/Rooms/09-Art-Studio.png` |

## Batch I — Storey 4 Rooms (Playroom, Secret Garden, Music Room) (50 SVGs; 21 required)

Inspected across A/B phone & laptop renders, 6-item strips, and mixed-storey extra capture. All 3 rooms, 18 contract pairs, and 29 support vectors verified clean with cohesive warm storybook shading and grounded shadows.

| Asset ID | Contract | Group | ViewBox | Source File | Source Plate |
| --- | --- | --- | --- | --- | --- |
| `playroom-shell` | Required | room-shell | `0 0 1000 800` | `src/artwork/rooms/playroom.ts` | `design/Rooms/10-Playroom.png` |
| `playroom-shell-overlay` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/playroom.ts` | `design/Rooms/10-Playroom.png` |
| `playroom-toy-a` | Required | room-pair | `0 0 520 440` | `src/artwork/rooms/playroom.ts` | `design/Rooms/10-Playroom.png` |
| `playroom-toy-b` | Required | room-pair | `0 0 520 440` | `src/artwork/rooms/playroom.ts` | `design/Rooms/10-Playroom.png` |
| `playroom-floor-toy-a` | Required | room-pair | `0 0 420 200` | `src/artwork/rooms/playroom.ts` | `design/Rooms/10-Playroom.png` |
| `playroom-floor-toy-b` | Required | room-pair | `0 0 260 240` | `src/artwork/rooms/playroom.ts` | `design/Rooms/10-Playroom.png` |
| `playroom-shelf-a` | Required | room-pair | `0 0 240 240` | `src/artwork/rooms/playroom.ts` | `design/Rooms/10-Playroom.png` |
| `playroom-shelf-b` | Required | room-pair | `0 0 240 240` | `src/artwork/rooms/playroom.ts` | `design/Rooms/10-Playroom.png` |
| `playroom-wall-mustard` | Extra | room-support | `0 0 872 560` | `src/artwork/rooms/playroom.ts` | `design/Rooms/10-Playroom.png` |
| `playroom-wall-butter` | Extra | room-support | `0 0 872 560` | `src/artwork/rooms/playroom.ts` | `design/Rooms/10-Playroom.png` |
| `playroom-floor-oak` | Extra | room-support | `0 0 872 150` | `src/artwork/rooms/playroom.ts` | `design/Rooms/10-Playroom.png` |
| `playroom-bunting-primary` | Extra | room-support | `0 0 460 130` | `src/artwork/rooms/playroom.ts` | `design/Rooms/10-Playroom.png` |
| `playroom-rug-striped` | Extra | room-support | `0 0 840 130` | `src/artwork/rooms/playroom.ts` | `design/Rooms/10-Playroom.png` |
| `playroom-rug-checker` | Extra | room-support | `0 0 840 130` | `src/artwork/rooms/playroom.ts` | `design/Rooms/10-Playroom.png` |
| `playroom-blocks-tower` | Extra | room-support | `0 0 260 280` | `src/artwork/rooms/playroom.ts` | `design/Rooms/10-Playroom.png` |
| `playroom-corner-clear` | Extra | room-support | `0 0 260 280` | `src/artwork/rooms/playroom.ts` | `design/Rooms/10-Playroom.png` |
| `secret-garden-shell` | Required | room-shell | `0 0 1000 800` | `src/artwork/rooms/secret-garden.ts` | `design/Rooms/11-Secret-Garden.png` |
| `secret-garden-shell-overlay` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/secret-garden.ts` | `design/Rooms/11-Secret-Garden.png` |
| `secret-garden-door-a` | Required | room-pair | `0 0 500 480` | `src/artwork/rooms/secret-garden.ts` | `design/Rooms/11-Secret-Garden.png` |
| `secret-garden-door-b` | Required | room-pair | `0 0 500 480` | `src/artwork/rooms/secret-garden.ts` | `design/Rooms/11-Secret-Garden.png` |
| `secret-garden-water-a` | Required | room-pair | `0 0 320 320` | `src/artwork/rooms/secret-garden.ts` | `design/Rooms/11-Secret-Garden.png` |
| `secret-garden-water-b` | Required | room-pair | `0 0 320 320` | `src/artwork/rooms/secret-garden.ts` | `design/Rooms/11-Secret-Garden.png` |
| `secret-garden-accent-a` | Required | room-pair | `0 0 240 220` | `src/artwork/rooms/secret-garden.ts` | `design/Rooms/11-Secret-Garden.png` |
| `secret-garden-accent-b` | Required | room-pair | `0 0 240 220` | `src/artwork/rooms/secret-garden.ts` | `design/Rooms/11-Secret-Garden.png` |
| `secret-garden-wall-ivy` | Extra | room-support | `0 0 872 560` | `src/artwork/rooms/secret-garden.ts` | `design/Rooms/11-Secret-Garden.png` |
| `secret-garden-wall-wisteria` | Extra | room-support | `0 0 872 560` | `src/artwork/rooms/secret-garden.ts` | `design/Rooms/11-Secret-Garden.png` |
| `secret-garden-path-moss` | Extra | room-support | `0 0 872 148` | `src/artwork/rooms/secret-garden.ts` | `design/Rooms/11-Secret-Garden.png` |
| `secret-garden-path-blossom` | Extra | room-support | `0 0 872 148` | `src/artwork/rooms/secret-garden.ts` | `design/Rooms/11-Secret-Garden.png` |
| `secret-garden-foliage-foxgloves` | Extra | room-support | `0 0 872 465` | `src/artwork/rooms/secret-garden.ts` | `design/Rooms/11-Secret-Garden.png` |
| `secret-garden-foliage-hydrangea` | Extra | room-support | `0 0 872 465` | `src/artwork/rooms/secret-garden.ts` | `design/Rooms/11-Secret-Garden.png` |
| `secret-garden-glow-fireflies` | Extra | room-support | `0 0 872 480` | `src/artwork/rooms/secret-garden.ts` | `design/Rooms/11-Secret-Garden.png` |
| `secret-garden-glow-dragonflies` | Extra | room-support | `0 0 872 480` | `src/artwork/rooms/secret-garden.ts` | `design/Rooms/11-Secret-Garden.png` |
| `music-room-shell` | Required | room-shell | `0 0 1000 800` | `src/artwork/rooms/music-room.ts` | `design/Rooms/12-Music-Room.png` |
| `music-room-shell-overlay` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/music-room.ts` | `design/Rooms/12-Music-Room.png` |
| `music-room-instrument-a` | Required | room-pair | `0 0 540 455` | `src/artwork/rooms/music-room.ts` | `design/Rooms/12-Music-Room.png` |
| `music-room-instrument-b` | Required | room-pair | `0 0 540 455` | `src/artwork/rooms/music-room.ts` | `design/Rooms/12-Music-Room.png` |
| `music-room-stool-a` | Required | room-pair | `0 0 220 162` | `src/artwork/rooms/music-room.ts` | `design/Rooms/12-Music-Room.png` |
| `music-room-stool-b` | Required | room-pair | `0 0 220 162` | `src/artwork/rooms/music-room.ts` | `design/Rooms/12-Music-Room.png` |
| `music-room-side-a` | Required | room-pair | `0 0 180 340` | `src/artwork/rooms/music-room.ts` | `design/Rooms/12-Music-Room.png` |
| `music-room-side-b` | Required | room-pair | `0 0 220 260` | `src/artwork/rooms/music-room.ts` | `design/Rooms/12-Music-Room.png` |
| `music-room-wall-claret` | Extra | room-support | `0 0 872 560` | `src/artwork/rooms/music-room.ts` | `design/Rooms/12-Music-Room.png` |
| `music-room-wall-peacock` | Extra | room-support | `0 0 872 560` | `src/artwork/rooms/music-room.ts` | `design/Rooms/12-Music-Room.png` |
| `music-room-floor-oak` | Extra | room-support | `0 0 872 150` | `src/artwork/rooms/music-room.ts` | `design/Rooms/12-Music-Room.png` |
| `music-room-painting-landscape` | Extra | room-support | `0 0 222 140` | `src/artwork/rooms/music-room.ts` | `design/Rooms/12-Music-Room.png` |
| `music-room-curtain-velvet` | Extra | room-support | `0 0 242 572` | `src/artwork/rooms/music-room.ts` | `design/Rooms/12-Music-Room.png` |
| `music-room-curtain-open` | Extra | room-support | `0 0 242 572` | `src/artwork/rooms/music-room.ts` | `design/Rooms/12-Music-Room.png` |
| `music-room-rug-persian` | Extra | room-support | `0 0 832 112` | `src/artwork/rooms/music-room.ts` | `design/Rooms/12-Music-Room.png` |
| `music-room-rug-scalloped` | Extra | room-support | `0 0 832 112` | `src/artwork/rooms/music-room.ts` | `design/Rooms/12-Music-Room.png` |
| `music-room-stand-lamp` | Extra | room-support | `0 0 294 530` | `src/artwork/rooms/music-room.ts` | `design/Rooms/12-Music-Room.png` |
| `music-room-stand-cabinet` | Extra | room-support | `0 0 294 530` | `src/artwork/rooms/music-room.ts` | `design/Rooms/12-Music-Room.png` |

## Batch J — Storey 5 Rooms (Conservatory, Observatory, Rooftop Garden) (45 SVGs; 21 required)

Inspected across A/B phone & laptop renders, 6-item strips, and mixed-storey extra capture. Conservatory ground vs ceiling subAnchors, Nano Banana brass telescope, and Rooftop sunset pergola all verified clean.

| Asset ID | Contract | Group | ViewBox | Source File | Source Plate |
| --- | --- | --- | --- | --- | --- |
| `conservatory-shell` | Required | room-shell | `0 0 1000 800` | `src/artwork/rooms/conservatory.ts` | `design/Rooms/13-Conservatory.png` |
| `conservatory-shell-overlay` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/conservatory.ts` | `design/Rooms/13-Conservatory.png` |
| `conservatory-seat-a` | Required | room-pair | `0 0 420 380` | `src/artwork/rooms/conservatory.ts` | `design/Rooms/13-Conservatory.png` |
| `conservatory-seat-b` | Required | room-pair | `0 0 420 380` | `src/artwork/rooms/conservatory.ts` | `design/Rooms/13-Conservatory.png` |
| `conservatory-planter-a` | Required | room-pair | `0 0 320 420` | `src/artwork/rooms/conservatory.ts` | `design/Rooms/13-Conservatory.png` |
| `conservatory-planter-b` | Required | room-pair | `0 0 320 420` | `src/artwork/rooms/conservatory.ts` | `design/Rooms/13-Conservatory.png` |
| `conservatory-garden-display-a` | Required | room-pair | `0 0 230 430` | `src/artwork/rooms/conservatory.ts` | `design/Rooms/13-Conservatory.png` |
| `conservatory-garden-display-b` | Required | room-pair | `0 0 240 290` | `src/artwork/rooms/conservatory.ts` | `design/Rooms/13-Conservatory.png` |
| `conservatory-glazing-jade` | Extra | room-support | `0 0 872 580` | `src/artwork/rooms/conservatory.ts` | `design/Rooms/13-Conservatory.png` |
| `conservatory-glazing-emerald` | Extra | room-support | `0 0 872 580` | `src/artwork/rooms/conservatory.ts` | `design/Rooms/13-Conservatory.png` |
| `conservatory-floor-checked` | Extra | room-support | `0 0 872 144` | `src/artwork/rooms/conservatory.ts` | `design/Rooms/13-Conservatory.png` |
| `conservatory-floor-mosaic` | Extra | room-support | `0 0 872 144` | `src/artwork/rooms/conservatory.ts` | `design/Rooms/13-Conservatory.png` |
| `conservatory-accent-sunbeams` | Extra | room-support | `0 0 872 610` | `src/artwork/rooms/conservatory.ts` | `design/Rooms/13-Conservatory.png` |
| `conservatory-accent-fernhouse` | Extra | room-support | `0 0 872 610` | `src/artwork/rooms/conservatory.ts` | `design/Rooms/13-Conservatory.png` |
| `observatory-shell` | Required | room-shell | `0 0 1000 800` | `src/artwork/rooms/observatory.ts` | `design/Rooms/14-Observatory.png` |
| `observatory-shell-overlay` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/observatory.ts` | `design/Rooms/14-Observatory.png` |
| `observatory-scope-a` | Required | room-pair | `0 0 420 460` | `src/artwork/rooms/observatory.ts` | `design/Rooms/14-Observatory.png` |
| `observatory-scope-b` | Required | room-pair | `0 0 420 460` | `src/artwork/rooms/observatory.ts` | `design/Rooms/14-Observatory.png` |
| `observatory-desk-a` | Required | room-pair | `0 0 210 230` | `src/artwork/rooms/observatory.ts` | `design/Rooms/14-Observatory.png` |
| `observatory-desk-b` | Required | room-pair | `0 0 210 230` | `src/artwork/rooms/observatory.ts` | `design/Rooms/14-Observatory.png` |
| `observatory-light-a` | Required | room-pair | `0 0 180 220` | `src/artwork/rooms/observatory.ts` | `design/Rooms/14-Observatory.png` |
| `observatory-light-b` | Required | room-pair | `0 0 180 220` | `src/artwork/rooms/observatory.ts` | `design/Rooms/14-Observatory.png` |
| `observatory-sky-stars` | Extra | room-support | `0 0 872 570` | `src/artwork/rooms/observatory.ts` | `design/Rooms/14-Observatory.png` |
| `observatory-sky-aurora` | Extra | room-support | `0 0 872 570` | `src/artwork/rooms/observatory.ts` | `design/Rooms/14-Observatory.png` |
| `observatory-floor-walnut` | Extra | room-support | `0 0 872 150` | `src/artwork/rooms/observatory.ts` | `design/Rooms/14-Observatory.png` |
| `observatory-charts-celestial` | Extra | room-support | `0 0 768 215` | `src/artwork/rooms/observatory.ts` | `design/Rooms/14-Observatory.png` |
| `observatory-charts-aurora` | Extra | room-support | `0 0 768 215` | `src/artwork/rooms/observatory.ts` | `design/Rooms/14-Observatory.png` |
| `observatory-rug-stargazer` | Extra | room-support | `0 0 584 112` | `src/artwork/rooms/observatory.ts` | `design/Rooms/14-Observatory.png` |
| `observatory-rug-moon` | Extra | room-support | `0 0 584 112` | `src/artwork/rooms/observatory.ts` | `design/Rooms/14-Observatory.png` |
| `rooftop-garden-shell` | Required | room-shell | `0 0 1000 800` | `src/artwork/rooms/rooftop-garden.ts` | `design/Rooms/15-Rooftop-Garden.png` |
| `rooftop-garden-shell-overlay` | Extra | room-support | `0 0 1000 800` | `src/artwork/rooms/rooftop-garden.ts` | `design/Rooms/15-Rooftop-Garden.png` |
| `rooftop-garden-seating-a` | Required | room-pair | `0 0 620 450` | `src/artwork/rooms/rooftop-garden.ts` | `design/Rooms/15-Rooftop-Garden.png` |
| `rooftop-garden-seating-b` | Required | room-pair | `0 0 620 450` | `src/artwork/rooms/rooftop-garden.ts` | `design/Rooms/15-Rooftop-Garden.png` |
| `rooftop-garden-accessory-a` | Required | room-pair | `0 0 180 145` | `src/artwork/rooms/rooftop-garden.ts` | `design/Rooms/15-Rooftop-Garden.png` |
| `rooftop-garden-accessory-b` | Required | room-pair | `0 0 180 145` | `src/artwork/rooms/rooftop-garden.ts` | `design/Rooms/15-Rooftop-Garden.png` |
| `rooftop-garden-pot-a` | Required | room-pair | `0 0 190 250` | `src/artwork/rooms/rooftop-garden.ts` | `design/Rooms/15-Rooftop-Garden.png` |
| `rooftop-garden-pot-b` | Required | room-pair | `0 0 190 250` | `src/artwork/rooms/rooftop-garden.ts` | `design/Rooms/15-Rooftop-Garden.png` |
| `rooftop-garden-sky-day` | Extra | room-support | `0 0 872 570` | `src/artwork/rooms/rooftop-garden.ts` | `design/Rooms/15-Rooftop-Garden.png` |
| `rooftop-garden-sky-sunset` | Extra | room-support | `0 0 872 570` | `src/artwork/rooms/rooftop-garden.ts` | `design/Rooms/15-Rooftop-Garden.png` |
| `rooftop-garden-floor-flagstone` | Extra | room-support | `0 0 872 144` | `src/artwork/rooms/rooftop-garden.ts` | `design/Rooms/15-Rooftop-Garden.png` |
| `rooftop-garden-floor-sunset` | Extra | room-support | `0 0 872 144` | `src/artwork/rooms/rooftop-garden.ts` | `design/Rooms/15-Rooftop-Garden.png` |
| `rooftop-garden-pergola-roses` | Extra | room-support | `0 0 872 400` | `src/artwork/rooms/rooftop-garden.ts` | `design/Rooms/15-Rooftop-Garden.png` |
| `rooftop-garden-pergola-wisteria` | Extra | room-support | `0 0 872 400` | `src/artwork/rooms/rooftop-garden.ts` | `design/Rooms/15-Rooftop-Garden.png` |
| `rooftop-garden-corner-boxwood` | Extra | room-support | `0 0 170 254` | `src/artwork/rooms/rooftop-garden.ts` | `design/Rooms/15-Rooftop-Garden.png` |
| `rooftop-garden-corner-hydrangea` | Extra | room-support | `0 0 170 254` | `src/artwork/rooms/rooftop-garden.ts` | `design/Rooms/15-Rooftop-Garden.png` |
