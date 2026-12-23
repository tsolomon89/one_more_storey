# Living Room pilot · what “close to 1:1” means

The player should recognise the very same illustrated room when moving from the original sheet to the app. The focal objects should match in pose, size and interior detail. Their contact shadows should explain how the chair, shelf and lamp sit in space. At normal size the illustration should read as a warm coloured-pencil drawing. At thumbnail size the red chair, lit shade and tall shelf should still be immediately legible.

## Inspect in this order

1. Put the full sheet, close-ups, control and previous study side by side at equal display width. Read the outer frame as your coordinate reference. Keep the heading, labels, paper margin and item strip out of the main image assessment.
2. Trace the largest silhouettes mentally before zooming in. Record the edges, centre, pose and floor contact for chair, case, rug, lamp, table, window and picture. Compare both looks. Reopen the original pixels for all detail decisions.
3. Switch to greyscale as an optional diagnostic. The dark case recesses, sunlit wall, backlit leaves and warm pool under the shade should remain distinct. Compare soft and hard edges. Strong outlines everywhere make everything look equally close to the eye.
4. Check surface variation at 100% and 200%. Look at the direction of wood, folds, tufting, leaf veins, carved recesses, curved glass and braided fibre. Check the same surfaces again at 354 px room width. Remove shimmer, noisy seams and disappearing details.
5. Repeat comparisons without labels. A bright halo, additional objects or a warmer palette can distract from a mismatched silhouette.

## Room construction

| Element | Specific target and correction |
| --- | --- |
| Oak frame | A thin honey-oak crown, layered moulding, warm edge catchlights and leaf carvings that turn around the upper corners. Give the arch an interior shadow. Preserve a clear lower sill. |
| Window | A recessed arched bay behind the chair. Paint sky, several distances of hedges, many small irregular backlit leaves and hints of a garden. Keep glazing and mullions in front of the exterior. Avoid a few evenly spaced green ovals. |
| Wall | Small, varied strawberry marks on ochre in A. Blue-violet with scattered gold stars in B. Both need soft, uneven paper washes, a darker upper wall and a bright centre. A framed botanical pair or moon landscape hangs above the side table. |
| Light | Warm daylight from the upper right as in the shared house style. Keep local light from the brass reading shade and the tabletop lamp independent. Shade recesses, furniture contacts and the wall behind objects. A swapped lamp takes its glow with it. |
| A seat | Three-quarter red wing chair turned slightly towards the centre. Five padded scallops, two rounded rolled arms, visible left side, piping, tilted embroidered strawberry cushion with a frilled border, seat with real thickness and turned feet. |
| B seat | Different blueberry velvet wingback with two raised ears, rolled arms and a plump yellow star. Keep the same ground line. The star casts a small shadow. |
| A lamp | Low spotted red mushroom cap above a fluted cream stem, warm underside, delicate fruit decoration. The base touches the top ellipse of the table. |
| B lamp | Lit golden crescent, open side to the right, small gold leaf decoration and a turned brass foot. Keep the negative space open so the wall shows through. |
| Rugs | Wide, foreshortened oval with a scalloped rim and concentric braiding. A has a muted green centre. B has a periwinkle field and small gold stars. Keep a thin rim shadow and visible floor between rug and sill. |
| Bookcase | Heavy right-hand oak cabinet, deep recesses, distinctive shelf lips, side pilasters, small stack above. Use the same case in both looks. Keep the printed comparison books separate from the live reading record. Give empty bays visual depth without inventing completed books. |
| Floor | Broad planks receding towards a darker join at the wall. Grain changes by plank. Add foot contact, a grounded table and low reflected warm light. Avoid a uniform screen-wide grain effect as the only material treatment. |

## Measure the right geometry

The source is 1536 × 1024. `contracts/lab.json` gives approximate painted bounds on that board. The room artwork in the app uses a 1000 × 800 logical canvas. These aspect ratios differ. Keep the runtime canvas and display each image proportionally. For measurement express an edge as `(x − frameLeft) / frameWidth` or `(y − frameTop) / frameHeight`. Record each residual in percentage points of the relevant frame dimension. Report remaining shape differences separately. Never stretch a whole room to improve an overlay or optimise by cropping away mismatches.

| A landmark | Prior renderer, approximately | Reference, approximately |
| --- | --- | --- |
| Visible armchair width / frame width | 30% | 39–40% |
| Visible rug width / frame width | 40% | 62–63% |
| Cabinet outer width / frame width | 27% | 32% |

Aim for key edges within about 2 percentage points, key widths within 3 points, with a clear note on any larger residual. These are refinement targets. An exact bounding rectangle can still contain the wrong drawing. Inspect the feet, lamp base and shadow placement directly for visible gaps. Favour a correct physical contact over forcing a percentage. Keep bay, window and seat anchors consistent across the two looks.

**The existing rug issue is reproducible.** Its slot is 628 × 162 and its viewBox is 500 × 200. With `xMidYMid meet` the 162-unit height limits the canvas to 405 units of width. The painted width is nearer 386. Draw a shallow rug of the correct aspect and close-fitting viewBox, or use a local perspective-aware mount. Changing only the slot width cannot fix this. Check Meadow, Stardust and the shared Cherry rug after any slot change.

## Layer and interaction checks

Keep the existing order unless you can demonstrate a problem. Background, flooring, shell and hardware sit at z 10, 15 and 20. Picture and curtains sit around 30. Rug is 40, seat 55, case 60, lamp 70, standalone treasures 86 and foreground trim 100. The shelf remains its own component. Use an independent local shadow beneath each object, an emissive layer attached to each lamp and a shared frame shadow. Clip to usable room bounds. Confirm re-use of the same assets in the editor, small cutaway and guest room.

The shelf has a 320 × 620 local coordinate space with five bays. Dynamic spines occupy up to four on each of the top two shelves. Refer to `src/rendering/LivingRoomShelf.tsx` for the baselines. Protect the shelf hit target and all book data. Compare the fully stocked artwork only with a fully stocked reference. The starter layout has no rug. Keep it that way. The 25-point Meadow purchase remains optional.
