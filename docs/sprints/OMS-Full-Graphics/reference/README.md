# What to use for each comparison

The 26 source images in `boards/` came directly from the original design kit at Git revision `6595fd6`. The Living Room sheet controls the artwork. Supporting UI boards show different cameras, states and decorative treatments. When a UI board conflicts with a room drawing, keep the named room drawing for illustration and the running app for behaviour.

| Source | Use |
| --- | --- |
| [Living Room](boards/01-Living-Room.png) | Primary reference for both looks, the six item silhouettes and the shared oak shell |
| [Welcome Home](boards/01-Welcome-Home.png) | Phone framing and entrance to the shelf |
| [Decorating](boards/04-Decorating.png) | Empty floor to preview to saved rug, in three panels |
| [House Visits](boards/05-House-Visits.png) | Guest framing, read-only display and distinct identity |
| [House on a laptop](boards/07-House-on-a-laptop.png) | Living Room at small size, bottom left |
| [Decorating on a laptop](boards/08-Decorating-on-a-laptop.png) | Red chair with moon lamp, Meadow rug and fruit wallpaper |
| [House](boards/One-More-Storey.png) | Cutaway, neighbouring rooms, common timber and daylight |

`details/` contains two room close-ups, the entire item row and six ID-labelled rectangular crops. These are lossless selections of actual source pixels. The paper is still present. Reconstruct any clipped edges, remove background paper and separate the ground shadow before proposing a hybrid part. The position and crop registry is in [regions.json](../contracts/regions.json). Use the assembled room for the rug's shallow perspective. The loose pieces are drawn from a higher angle.

`baseline/` contains five historical Chromium renders of the actual React artwork at 1000 × 800, collected before this sprint. `living-room-full-shelf.png` shows the real maximum of eight recent spines. `living-room-a.png` and `living-room-b.png` use the decorative fully stocked comparison shelf. Regenerate the control from the checked-out code.

All 15 room sheets, 10 UI boards and the entire house are in this folder’s boards directory. See [the illustrated room descriptions](Lookbook.md). The seven board links above are the pilot subset. For the whole app, use the full inventory, the room-by-room brief and the original visual contract.

## Earlier Living Room benchmark

- [Three-way comparison](study/One-More-Storey-Comparison.png) shows the older study beside the prior app and design. Keep it separate from the new experiment.
- [Standalone SVG study](study/Strawberry-Sunday.svg) illustrates how the previous shell can carry more texture and shadow. It is a static composition with decorative books. Use individual ideas from it. A single imported room would remove gameplay.
- [Editable chair](study/Strawberry-Chair.svg) is the new red chair from the study. [Its generator](study/draw-chair.cjs) is deterministic. Run `node <sprint>/reference/study/draw-chair.cjs <new-file.svg>` to regenerate it. Choose a fresh path. The tool does not overwrite an existing design.

The prior experiment changed the chair, the rug perspective, the frame, wallpaper pattern and contact shading. It still has overly straight shelving, simplified glazing, small repetitive leaves, uniform books, a plain table and exaggerated patterned texture. Treat it as a starting point for A. Never submit the study as the freshly rendered output.
