# Room and shared art assignments

These are visual corrections to check against the original art and the current checkout. For each room, implement both looks, its entire support set and the mixed states. Open the linked board at full resolution, then use the [lookbook](../reference/Lookbook.md) for descriptive context. Each slot row names the corresponding pair in the order used by the swap tool. Exact runtime IDs, viewBoxes and files are in [inventory.json](../contracts/inventory.json). The supplied landmark suggestions can be replaced with a more visible feature if documented and consistent between compared images.

## 01 · [Living Room](../reference/boards/01-Living-Room.png)

Storey 1 · Left · Traditional · 8 room SVGs · `src/artwork/rooms/living-room.ts`

The front-facing chair has lost the large rolled arms and angled seat. The rug is too narrow. Start with their silhouettes, then bring the window garden, lamp and carving up to the same detail level. Keep the arched window, shelf opening and seat baseline fixed. Include berry and star wallpaper, matching wall art and brass reading light. The pictured shelf is a live reading record.

| Position | Strawberry Sunday | Moonbeam Velvet |
| --- | --- | --- |
| `seat` | Strawberry wing chair | Blueberry star chair |
| `side-light` | Toadstool lamp | Crescent lamp |
| `rug` | Meadow rug | Stardust rug |

**Construction.** Rebuild `living-room-shell` with the supporting layers `frame`. The short IDs use the room prefix.

**Shared layers to recheck** include `detail-wall-strawberries`, `detail-oak-floor`, `detail-frame-botanical`, `detail-wall-stars`, `detail-frame-moon`.

**Visual check.** Measure the window arch and the lamp foot on the tabletop. Check the case recesses and contours with zero, one and eight actual books. Inspect the position of both lamps against the same tabletop.

## 02 · [Enchanted Library](../reference/boards/02-Enchanted-Library.png)

Storey 1 · Centre · Magical · 14 room SVGs · `src/artwork/rooms/enchanted-library.ts`

The library arch is too low and broad. In the second look the floating book is closed. Give it open pages that illuminate the trunk, leaves and surrounding shelves. Protect the circular oak arch. Layer hovering books, shelf contents, light pools, ivy, rug and motes independently. The loose illustrated covers can open on the lectern.

| Position | The Golden Pages | Firefly Hollow |
| --- | --- | --- |
| `lectern` | Mahogany star lectern | Tree root lectern |
| `lantern` | Brass lantern | Firefly jar |
| `book` | Celestial spellbook | Leaf-bound tome |

**Construction.** Rebuild `enchanted-library-shell` with the supporting layers `frame`, `wall-golden`, `wall-hollow`, `arch-stars`, `arch-ivy`, `rug-sun`, `rug-fern`. The short IDs use the room prefix.

**Shared layers to recheck** include `detail-oak-floor`, `detail-plant-woodland-fern`.

**Visual check.** Measure the circular timber arch and the lectern foot on the rug. Look A currently assigns lantern A to both plant and lantern. Compare the two sides while changing just the lantern. Keep physically separate props and intended independent controls.

## 03 · [Reading Room](../reference/boards/03-Reading-Room.png)

Storey 1 · Right · Creative · 16 room SVGs · `src/artwork/rooms/reading-room.ts`

The window seat needs deeper cushions, clearer embroidered fruit and a pronounced sunlit edge. Replace the large, sparse leaves outside the window with a layered garden and shadows on the bench. Keep the arched window and glazing visible. Allow switched bench upholstery, sleeping cat, vines, mat, cushion and side accessories.

| Position | The Orchard Window | Wildflower Window |
| --- | --- | --- |
| `bench` | Sage window chest | Plum window chest |
| `cushion` | Pear cushion | Wildflower cushion |
| `tabletop` | Book basket | Daisy pitcher |

**Construction.** Rebuild `reading-room-shell` with the supporting layers `frame`, `wall-orchard`, `wall-wildflower`, `vines-orchard`, `vines-wisteria`, `rug-woven`, `rug-daisy`, `cat-ginger`, `cat-grey`. The short IDs use the room prefix.

**Shared layers to recheck** include `detail-oak-floor`, `detail-side-table`.

**Visual check.** Measure the bench front and the bench against the floor. Test whether the cushion, book and tabletop remain grounded when a different bench or side table is equipped. Keep the cat visible.

## 04 · [Bedroom](../reference/boards/04-Bedroom.png)

Storey 2 · Left · Traditional · 23 room SVGs · `src/artwork/rooms/bedroom.ts`

The bed is seen straight on. The reference shows its side and the quilt hanging over the edge. Turn the bed slightly, then refit both quilts and bring the bedside objects into the same perspective. Layer the selected quilt on the selected frame. Include curtains, side tables, picture and rug. Never double-render bedding.

| Position | Rose Quilt | Bluebell Cottage |
| --- | --- | --- |
| `bed` | Brass bed | Blue spindle bed |
| `bedside` | Pleated lamp | Bluebell lamp |
| `linen` | Rose quilt | Blue striped quilt |

**Construction.** Rebuild `bedroom-shell` with the supporting layers `frame-overlay`, `wall-rose`, `wall-bluebell`, `floor-oak`, `floor-pale`, `curtain-rose`, `curtain-bluebell`, `picture-landscape`, `picture-bluebells`, `nightstand-cherry`, `nightstand-blue`, `right-stand`, `roses-vase`, `tabletop-doily`, `rug-rose`, `rug-bluebell`. The short IDs use the room prefix.

**Visual check.** Measure the headboard or rear wall picture and the quilt edge on the visible bed rail. Verify both quilts follow both mattresses with no straight cut edge or doubled corners. Keep the lamp or vase off the bedding.

## 05 · [Cloud Bedroom](../reference/boards/05-Cloud-Bedroom.png)

Storey 2 · Centre · Magical · 18 room SVGs · `src/artwork/rooms/cloud-bedroom.ts`

The cloud bed hides most of the rug. Frame it with layered folds in the canopy and bring light from the moon or sun onto the pillows. Keep the rug visible in both layouts. Align soft clouds with the same floor. Match canopy, curtains and ceiling support across both sky palettes. Separate the glow from the mobile.

| Position | Moon Milk | Peach Sunrise |
| --- | --- | --- |
| `bed` | Lilac cloud bed | Peach shell cloud bed |
| `mobile` | Moon mobile | Sun mobile |
| `cushion` | Star pillow | Rainbow pillow |

**Construction.** Rebuild `cloud-bedroom-shell` with the supporting layers `frame-overlay`, `wall-moon-milk`, `wall-sunrise`, `floor-moon-milk`, `floor-sunrise`, `canopy-moon-milk`, `canopy-sunrise`, `glow-moon`, `glow-sun`, `rug-moon`, `rug-pompom`. The short IDs use the room prefix.

**Visual check.** Measure the canopy opening and the top pillow or cushion against the bed. Swap the sky, canopy and hanging mobile. Remove all ghost tails, detached suspension lines and mismatched colour spills.

## 06 · [Dream Bedroom](../reference/boards/06-Dream-Bedroom.png)

Storey 2 · Right · Creative · 16 room SVGs · `src/artwork/rooms/dream-bedroom.ts`

The treehouse and boat have the right silhouettes. Deepen the sleeping alcoves, light their inner walls and ground the boat slide on the floor. Add woven texture to the footstool. Build both lofts as silhouettes with integrated slide bounds. Preserve floor space for the mat. Include shelf books, windows, bunting and trim.

| Position | Treehouse Hideaway | The Sail Loft |
| --- | --- | --- |
| `loft` | Treehouse with slide | Sailboat with slide |
| `lamp` | Star light | Lighthouse light |
| `rug` | Coral braid | Wave rug |

**Construction.** Rebuild `dream-bedroom-shell` with the supporting layers `frame-overlay`, `wall-coral`, `wall-nautical`, `floor-oak`, `floor-pale`, `bunting-pennants`, `bunting-signal`, `side-treehouse`, `side-sail`. The short IDs use the room prefix.

**Visual check.** Measure the alcove opening and the bed support meeting the floor. Recheck the rug under each structure. Make sure the little light or ladder stays clear of the slide.

## 07 · [Kitchen](../reference/boards/07-Kitchen.png)

Storey 3 · Left · Traditional · 17 room SVGs · `src/artwork/rooms/kitchen.ts`

The kitchen has lost much of the depth between the table and cooker. Move the bowls and flower jug onto distinct support surfaces, model the hammered pans and cast shadows across the tiled walls. Keep the hob and island tops aligned. Include tile, cabinetry, window, pans, island, tea towel and compatible independent countertop decor.

| Position | Lemon Drizzle | Cherry Pie |
| --- | --- | --- |
| `cooker` | Cream range | Cherry range |
| `hob` | Copper kettle | Cherry teapot |
| `island` | Lemon bowl | Lattice pie |

**Construction.** Rebuild `kitchen-shell` with the supporting layers `frame-overlay`, `wall-blue`, `wall-pink-tile`, `floor-oak`, `floor-pale`, `cabinets-sage`, `cabinets-cream`, `island-table`, `towel-blue`, `towel-gingham`. The short IDs use the room prefix.

**Visual check.** Measure the back counter and the pot or kettle on the hob. All four hob and cooker combinations need a visible point of support. Keep hanging utensils behind selectable art.

## 08 · [Potion Kitchen](../reference/boards/08-Potion-Kitchen.png)

Storey 3 · Centre · Magical · 20 room SVGs · `src/artwork/rooms/potion-kitchen.ts`

The table and bottles read clearly. The cauldron needs warm reflections from its own liquid. Let the steam cast local light and soften the transition between the alcove and the stone arch. Keep a fixed shelf and stone opening. Tint steam and crystals to suit each vessel. Bottles, overhead pendant, vessel, steam and glow need distinct layers.

| Position | Moonwater | Sunbeam Cordials |
| --- | --- | --- |
| `vessel` | Midnight cauldron | Copper sun cauldron |
| `bottle` | Green crystal flask | Amber flask |
| `pendant` | Star pendant | Bee lantern |

**Construction.** Rebuild `potion-kitchen-shell` with the supporting layers `frame-overlay`, `wall-moonwater`, `wall-sunbeam`, `floor-moonwater`, `floor-sunbeam`, `crystals-lavender`, `crystals-sunlight`, `bottles-pastel`, `bottles-honey`, `steam-mint`, `steam-apricot`, `glow-moonwater`, `glow-sunbeam`. The short IDs use the room prefix.

**Visual check.** Measure the alcove opening and the bottom of vessel on its support. Align the plume to the liquid in each vessel. Keep transparent bottle rims independent of wall colour.

## 09 · [Art Studio](../reference/boards/09-Art-Studio.png)

Storey 3 · Right · Creative · 16 room SVGs · `src/artwork/rooms/art-studio.ts`

The easel and print table are recognisable. Restore the pot of brushes on the right stool, the layered landscape, the hanging prints and the dappled plant shadows. Reserve the whole easel or press footprint. Include hanging artwork, window and pot ledge. A palette can rest on a low support if the easel has no table.

| Position | Sunny Landscapes | The Printmaker |
| --- | --- | --- |
| `workstation` | Landscape easel | Printing press table |
| `tools` | Oval palette | Roller and tray |
| `pot` | Sunflower jug | Brush pot |

**Construction.** Rebuild `art-studio-shell` with the supporting layers `frame-overlay`, `wall-sunflower`, `wall-teal`, `floor-oak`, `floor-walnut`, `side-sunny`, `side-printmaker`, `rug-braided`, `rug-checked`. The short IDs use the room prefix.

**Visual check.** Measure the studio window or wall opening and the tools or pot on the work surface. Look for a floating brush pot, missing stool, or tool drawn twice when the workstation changes.

## 10 · [Playroom](../reference/boards/10-Playroom.png)

Storey 4 · Left · Traditional · 16 room SVGs · `src/artwork/rooms/playroom.ts`

The puppet stage is empty in the second look. Place the rabbit and fox in the opening, return the bear to the shelf and give the curtains gathered folds. Preserve the independent toy swaps. Keep wood-panel walls and pennants. Allow different rug, toys, curtain and stage details without blocking selectable pieces.

| Position | The Toybox | The Puppet Show |
| --- | --- | --- |
| `toy` | Rocking horse | Puppet stage |
| `floor-toy` | Wooden train | Striped drum |
| `shelf` | Teddy bear | Fox puppet |

**Construction.** Rebuild `playroom-shell` with the supporting layers `shell-overlay`, `wall-mustard`, `wall-butter`, `floor-oak`, `bunting-primary`, `rug-striped`, `rug-checker`, `blocks-tower`, `corner-clear`. The short IDs use the room prefix.

**Visual check.** Measure the top edge of the shelf and the floor toy against floor or rug. The show should read as a puppet theatre on a phone. Verify swaps keep the toy, stage actors and shelf contents independent.

## 11 · [Secret Garden](../reference/boards/11-Secret-Garden.png)

Storey 4 · Centre · Magical · 16 room SVGs · `src/artwork/rooms/secret-garden.ts`

Flat empty spaces on either side of the door replace the thick canopy and undergrowth. Rebuild the garden in depth, with foreground foxgloves, midground ferns and highlights from the lanterns. Keep path, door, foliage arch and pool distinct. Use fitted ground surfaces in place of indoor rugs. Anchor light around the frame rather than in front of the door.

| Position | The Hidden Door | Waterlily Wishes |
| --- | --- | --- |
| `door` | Ivy garden door | Wisteria door |
| `water` | Bird bath | Lily fountain |
| `accent` | Watering can | Garden lantern |

**Construction.** Rebuild `secret-garden-shell` with the supporting layers `shell-overlay`, `wall-ivy`, `wall-wisteria`, `path-moss`, `path-blossom`, `foliage-foxgloves`, `foliage-hydrangea`, `glow-fireflies`, `glow-dragonflies`. The short IDs use the room prefix.

**Visual check.** Measure the stone arch around the door and the water feature against paving. Keep the path entrance clear. Swap the door and water feature without concealing the focal handles or lighting the old position.

## 12 · [Music Room](../reference/boards/12-Music-Room.png)

Storey 4 · Right · Creative · 18 room SVGs · `src/artwork/rooms/music-room.ts`

The piano is the right focal point. Bring back the open sheet music, reflected highlights on the lid, the glow of the standing lamp and the fabric pattern on the rug. Reserve enough space for the grand piano with lid up. Include curtain, wall pattern, rug and stool. Check seating for both keyboard heights.

| Position | Velvet Recital | The Record Club |
| --- | --- | --- |
| `instrument` | Black grand piano | Painted upright piano |
| `stool` | Burgundy stool | Plaid stool |
| `side` | Violin and bow | Gramophone |

**Construction.** Rebuild `music-room-shell` with the supporting layers `shell-overlay`, `wall-claret`, `wall-peacock`, `floor-oak`, `painting-landscape`, `curtain-velvet`, `curtain-open`, `rug-persian`, `rug-scalloped`, `stand-lamp`, `stand-cabinet`. The short IDs use the room prefix.

**Visual check.** Measure the picture or back wall opening and the stool feet against the rug. Ensure sight lines to the keys, bow or music stand still work after swapping instruments. Keep the stool at a credible height.

## 13 · [Conservatory](../reference/boards/13-Conservatory.png)

Storey 5 · Left · Traditional · 14 room SVGs · `src/artwork/rooms/conservatory.ts`

The glasshouse has a readable frame. Foliage beyond the glass is missing, the fern is sparse and the wicker needs an interlocking weave. Restore these layers before adding more pots. Keep glass ribs and wall geometry readable. The hanging basket needs a ceiling anchor and the stand a ground anchor. Use two subanchors for one display choice.

| Position | Orange Blossom | Fern House |
| --- | --- | --- |
| `seat` | Wicker chair | Cane loveseat |
| `planter` | Orange tree | Potted fern |
| `garden-display` | Plant stand | Hanging basket |

**Construction.** Rebuild `conservatory-shell` with the supporting layers `shell-overlay`, `glazing-jade`, `glazing-emerald`, `floor-checked`, `floor-mosaic`, `accent-sunbeams`, `accent-fernhouse`. The short IDs use the room prefix.

**Visual check.** Measure the glass roof rib and the planter foot on tiles. Check glazing transparency and chair leg contacts across both tile patterns. Keep the foreground distinct from the garden outside.

## 14 · [Observatory](../reference/boards/14-Observatory.png)

Storey 5 · Centre · Magical · 15 room SVGs · `src/artwork/rooms/observatory.ts`

The telescope is a good match in silhouette. The observatory needs a curved wooden gallery, deeper star fields and brass highlights. Replace the hard ribbons in the aurora with overlapping translucent washes. The open dome must show sky. Provide star and aurora skies, telescope stand, charts and rug. Lock curtains must conceal the instrument in the cutaway.

| Position | The Stargazer | Aurora Workshop |
| --- | --- | --- |
| `scope` | Brass telescope | Verdigris telescope |
| `desk` | Celestial globe | Brass orrery |
| `light` | Gold lantern | Moon crystal |

**Construction.** Rebuild `observatory-shell` with the supporting layers `shell-overlay`, `sky-stars`, `sky-aurora`, `floor-walnut`, `charts-celestial`, `charts-aurora`, `rug-stargazer`, `rug-moon`. The short IDs use the room prefix.

**Visual check.** Measure the dome opening and the scope mount or tripod against the floor. Keep the optical tube and lens aligned. Prevent the desk or charts from occluding the eyepiece.

## 15 · [Rooftop Garden](../reference/boards/15-Rooftop-Garden.png)

Storey 5 · Right · Creative · 16 room SVGs · `src/artwork/rooms/rooftop-garden.ts`

The skyline lacks the little village rooftops. Build a distant valley, middle-distance chimneys and a pergola with clusters of overlapping flowers. Give the cast-iron chairs shadows on the paving. Preserve the parapet and skyline. The swing attaches at the pergola beam. Keep a small table with the swing so the tea set and basket always land on a surface.

| Position | Rose Terrace | The Sky Picnic |
| --- | --- | --- |
| `seating` | Bistro set | Striped swing |
| `accessory` | Tea set | Picnic basket |
| `pot` | Rose pot | Lavender tub |

**Construction.** Rebuild `rooftop-garden-shell` with the supporting layers `shell-overlay`, `sky-day`, `sky-sunset`, `floor-flagstone`, `floor-sunset`, `pergola-roses`, `pergola-wisteria`, `corner-boxwood`, `corner-hydrangea`. The short IDs use the room prefix.

**Visual check.** Measure the pergola beam and the seating feet against paving. The daylight or evening silhouettes must read above the cutaway roof. Recheck shadows and tabletop supports after changing accessories.
## The other 75 registered illustrations

The inventory contains the full list. Check every ID even if it never appears on a room plate. The defaults in [rooms.json](../contracts/rooms.json) help trace dependencies. Search the registry and catalogue too. A prop may appear only as a purchasable swap.

| Family | Primary reference | Work and stress checks |
| --- | --- | --- |
| Architecture · 12 | [House](../reference/boards/One-More-Storey.png) and [desktop](../reference/boards/07-House-on-a-laptop.png) | Recover the roof profile, dome, masonry, shingles, lit openings, layered base, dusk sky and silhouettes. Bring back turned posts, warm recesses, edge carvings, shutters and curtain folds. Register each bay. Test all five storeys, active, dark and locked states. Check the complete cutaway with no duplicate frame or moiré. Keep working bookcase and decorative spines distinct. |
| Detail · 31 | [Living Room](../reference/boards/01-Living-Room.png), [editor](../reference/boards/04-Decorating.png) and each native room | Treat floors, wallpapers, lamps, pictures, alternate seats, tables and rugs as art. Add plank-specific grain, perspective and coherent scale. Model metal, textile, curtain, plant, ceramic and glass separately. Verify patterns tile across compatible rooms. Check alternate premium and ordinary assets at one thumbnail size without price tags. |
| Interface · 15 | [Welcome](../reference/boards/01-Welcome-Home.png), [finish](../reference/boards/03-Finishing-a-Book.png), [visits](../reference/boards/05-House-Visits.png) | Match the painted mark, brass star, bone-coloured highlights, key teeth, ribbon curls, folds and button insets. Give room and visitor keys unambiguous silhouettes. Preserve focus, selected, disabled, active and error states. Check transparent edges at real icon sizes. |
| Library · 9 | [Books](../reference/boards/02-My-Books.png), [reading again](../reference/boards/09-Reading-Again.png), [log](../reference/boards/10-Reading-Log.png) | Design a matching series of spines and framed illustrated cover vignettes. Carry paper, gilding and page edges to fallback covers, print and device icons. Keep title and author dynamic and escaped. Verify missing cover, long title, small and large covers, privacy and anonymous states. |
| Awards · 8 | [Treasures](../reference/boards/06-Treasures.png) and [editor on laptop](../reference/boards/08-Decorating-on-a-laptop.png) | Bring the same material finish to furniture and gilded rewards. Compare detail card, collection tile, equipped object, unearned state and real shelf upgrades. Do not draw a reward a second time inside the shell. Test owned and unowned versions with existing fixtures. |

### Outside the registered exports

Inspect all surfaces in [inventory.json](../contracts/inventory.json) and all additional discoveries. Use shared vector primitives where true duplicates permit. Carry the geometry, contour and finish into the actual JSX or string generator. Avoid two versions of the same motif drifting apart.

- `AppShell.tsx` and `StorybookChrome.tsx` draw navigation, star, key, sprig, page frame, ribbons and badges. Review home, books, visit, sign out and treasures on small phones and desktop. Compare the DOM surrounding the art with the framing sketches. Restrict accompanying CSS to what is needed to render the illustrations and their intended spacing.
- `BookCoverView.tsx` and `src/server/catalogue/covers.ts` need consistent illustrated fallback art. Use synthetic cover strings including quotes, ampersands, accents, long words and empty authors. Inspect a rendered image and the actual bytes served. Preserve safe handling of labels and colour seeds.
- `LivingRoomShelf.tsx`, `RoomScene.tsx` and `HouseCutaway.tsx` control occupancy, masks, lighting, fixed trim, highlights, progress markers, curtains, closure and placements. Check `SvgAssetView.tsx` for scoping and duplicated IDs across repeated mounts. Keep each room visible when the whole house is viewed. Give the current selection enough contrast and retain touch regions.
- Rework `public/icons/icon.svg` against the app mark. Export `apple-touch-icon.png`, `icon-192.png` and `icon-512.png` at the existing sizes. Check manifest paths, maskable safe area and legibility at small sizes. Keep the master and its generation step reproducible.

The three parent views lack dedicated plates. Keep their structure and functional clarity. Apply shared illustration, header, icon and frame improvements and judge them against the corresponding app motifs. Treat them as consistency checks. Document any artwork without a literal reference.
