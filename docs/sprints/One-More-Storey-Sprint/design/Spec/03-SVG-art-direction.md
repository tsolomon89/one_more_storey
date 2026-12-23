# Producing a reusable SVG library in the repository

## What makes two items interchangeable?

They must share a position, viewing angle, apparent scale, point of contact and light direction. A file extension alone cannot guarantee a chair sits on the floor or that a lamp stays on its ledge. The room defines those relationships. Each item fits them.

Use image-generation AI during development to explore original designs and generate matching assets. Prefer editable SVG geometry for room architecture, wallpaper, floor finishes, furniture, rugs, book spines, fittings and controls. The repo agent owns the files, their validation and any changes. Keep generation out of the live app. Children select approved items instantly without sending personal data to an image service.

## One house, three design languages

Blend illustrated storybook and magical storybook in every room. Preserve a front-facing, shallow cutaway, a carved honey-oak frame, fine coloured-pencil edges, paper-like colour washes, brass stars, rounded profiles, and warm highlights from the upper right. Where the light source is a book, lantern or cauldron, keep its glow local so it can be swapped without repainting the room.

| Family | Local palette and character | Recurring shapes |
| --- | --- | --- |
| Traditional | Warm cream, red berries, muted greens, pale tile blue. Sunlit wood, quilts and pottery. | Scallops, leaves, turned feet, stitched edges |
| Magical | Night blue, plum, honey gold, pale mint. A single luminous focal object sits inside the same timber shell. | Moons, arches, stars and small glints |
| Creative | Apricot, teal, bright paint, burgundy. Spaces feel made and used by hand. | Pennants, stripes, checks and art tools |

The family affects architecture, accents and the initial furnishing. It never restricts what a player can own. A shared object keeps the same apparent size and colour identity when moved between families. Give objects a clear silhouette, a small number of editable shade shapes and consistent edge weights. Use patterns and accents sparingly. A tiny wood handle or stitched seam should still read at phone size. Keep cast shadows separate from the object when a surface or position determines their shape.

## Production rules

1. Establish a reference sheet for the camera, palette, contour weight, light and a common furniture scale. Reuse the same sheet and position template with every generation. For a generator that supports layered SVG, inspect the returned groups and paths. Where it only returns pixels, use the output as a reference and have the coding agent draw or rebuild the object as editable SVG.
2. Define the geometry once per position type. A proposed room uses a 1000 × 800 logical viewBox. Render the cutaway and room close-up from the same item IDs. Offer a simplified thumbnail at small sizes. The room specifies a rectangle, anchor, contact line, safe area and drawing order for each position. Scale the whole room uniformly across devices. A chair stays the same size relative to the bookcase on every screen.
3. Give all alternatives at a position the same local viewBox and anchor. For example, seat designs can use a 400 × 400 frame, with the feet at y=380 and the baseline centred at x=200. Keep the top and side margins clear. Do not automatically recrop each drawing to its tightest bounds. A low beanbag should look shorter than a tall chair.
4. Use named groups for structure, colourable areas, details and shading. Share repeated shapes and style variables. Prefix internal IDs per instance so gradients, clips and patterns never leak between items in room and shop previews. Keep labels and prices in the app interface.
5. Give each item a stable ID, name, category, allowed position type, source file, viewBox, anchor, price or starter status, accessible label and optional colour tokens. Keep prices and ownership outside the drawing. Derive the shop thumbnail from the same source as the room object. Store equipped item IDs so art can improve without losing a saved room.
6. Keep the vector library self-contained. Reject scripts, event handlers, foreign content, external references and hidden raster data. An SVG that embeds an entire PNG is a raster asset for review purposes. Book-cover images and concept paintings stay separate from the vector library. If a specific material genuinely requires a transparent raster, keep it explicitly labelled and test it in the same position. Avoid making raster output the default.
7. Use the room drawing order consistently. Draw wall and floor finishes, architectural trim, wall decorations, rug, furniture shadows, furniture, then foreground details. Keep controls and interactive regions above the artwork. In the Living Room the shelf and its books occupy a protected area.

## Template for the repo agent

> Use image-generation AI and the supplied style reference to design one original [item] for the [position] in this front-facing dollhouse. Match the reference angle, proportions, lighting and contour weight. Use the supplied local frame [viewBox], anchor [x,y] and safe area. Keep the entire object visible against transparency, with its support touching the reference line. Keep other furniture, room backgrounds, text, prices, logos, cast shadows and interface controls out of the design. Preserve a readable silhouette at thumbnail size. Provide editable, named SVG groups for the main form, colour areas, detail and shading. If the generator supplies raster artwork, reconstruct its essential shapes in clean SVG and compare the result with the reference before adding it to the catalogue.

## Acceptance test

For each position, compare all alternatives side by side over the same template. Then swap them in the actual room on light and dark finishes, at a small shop size, at phone size and at laptop size. Reject clipping, floating feet, displaced shadows, stretched patterns, inconsistent scale, obvious style changes, blocked controls or a change in the room outline. Check two copies of the same item in one screen. Recheck the Living Room with both an empty and a full bookshelf.

Reference material includes [SVG viewBox](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/viewBox), [reusable symbols](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/symbol) and the [image generation documentation](https://ai.google.dev/gemini-api/docs/image-generation#svg-layering). Confirm availability of layered output in the chosen environment before relying on it.


## Motion

Optional small touches include the lamp warming when a room opens, a page turning after a finish, a single mote drifting from the library book or a curtain stirring. Keep them in their own layers. No flicker, forced parallax or long celebration that delays the next action. Pause hidden rooms and honour reduced motion. Use flat still frames when needed.

## Reading these boards

The PNG illustrations give a visual target for the repo agent. Keep original source vectors and catalogue entries in the repository. Rebuild layout, lettering, prices, dynamic covers and controls in the app. The screenshots of sample states and loose objects in a board are not production sprites. When a painted option suggests several pieces moving together, separate their positions or group them deliberately as one item. Use the written room map and item compatibility rules whenever the pictured arrangement varies slightly.
