# Pilot · three independent production routes

The experiment compares two ways to produce editable vectors and one way to preserve painted surfaces. Each route gets the same board pixels, item names, frame, target size, synthetic reading state and opportunity to improve. A human or coding agent can refine every route. Track changes to avoid comparing a polished first option with two raw outputs.

## Scope shared by all methods

Produce both looks and six complete swap assets. Treat shell, frame, wall, floor, pictures, the two bookcase states, local lights and shadows as part of the visual target. Use the supplied catalogue IDs. Improve the whole room in each route, even when some structural elements are shared. Keep the target geometry, scene state and shelf behaviour consistent across experiments. Log every inherited layer. Each chair, lamp and rug needs a distinct attributable source per method.

| Item ID suffix after `living-room-` | A look | B look |
| --- | --- | --- |
| `seat-a` / `seat-b` | Strawberry wing chair | Blueberry star chair |
| `side-light-a` / `side-light-b` | Toadstool lamp | Crescent lamp |
| `rug-a` / `rug-b` | Meadow rug | Stardust rug |

Register files under `drawn`, `layered` and `hybrid`. These method IDs are independent of look names A and B. Keep each method's raw studies, cleaned layers, final assets, capture history and provenance separate. Use code for precise shape registration. Preserve vector book spines, dynamic treasures, interaction labels and all controls.

## A · Authored SVG · `drawn`

Build geometry deliberately in SVG or typed drawing functions. Use the study chair and its generator as an editable starting point. Rework the seat, pillow, braid and room around the board. Build local coordinates for each object, keep contours optically varied and use different material strokes. Aim for convincing folds through shaped highlights and separate shadow bands. Use grain sparingly. Prefer patterns, symbols and deterministic repeated strokes over thousands of unorganised paths. Allowlisted blur may soften a local contact shadow. Check performance before using it on many objects. Preserve a simplified small-scale rendering option derived from the same source.

**Authoring prompt**

> Open the [look crop], [isolated piece] and [control]. List five specific drawing differences and the anchor ordinates. Build [asset ID] from named vector groups for silhouette, structural surfaces, material, ornament, occlusion and light. Place the nearest rolled arm in front of the cushion and the far arm behind it where applicable. Keep the actual reference angle, scallop count, edge weight and negative spaces. Match the light direction and ground contact. Render this SVG over the correct wall and floor, next to its unmodified source crop. Change the shapes that disagree. Recheck at phone scale. Return the editable source, deterministic export and observed remaining deviations.

## B · AI-generated layered SVG · `layered`

Start with the original board and the cleanest relevant crop. Use an image-generation AI capable of native layered SVG output if available. Confirm what the current tool actually returns. Record the tool, model, task or mode, date, settings and whether source image input was accepted. Use the [provider's current image generation documentation](https://ai.google.dev/gemini-api/docs/image-generation#svg-layering) where appropriate. When the available mode only accepts instructions, supply an accurate visual description and measured geometry derived from the source. Record that limitation.

**Layer-generation prompt**

> Produce an editable layered SVG of [item or architectural layer] for One More Storey. The visual target is the attached [exact crop] within [named room look]. Preserve the shallow front-facing cutaway camera and the object’s own perspective, its [specified pose], the golden upper-right edge and the dark recesses. Retain the illustrated pencil marks and subtle material-specific colour variations. Place the object on a transparent local canvas with [viewBox], [anchor] and [safe margin]. Reconstruct complete hidden contours only where needed. Return groups for structure, highlights, surface strokes, shadow, trim and ornament with local IDs. Use path geometry, fills and gradients. Exclude all embedded images, external references, executable content, text, price tags, adjacent objects and paper rectangles. Output actual SVG markup or an editable SVG file. A preview alone is insufficient.

1. Save raw output privately as inert data. Inspect XML before rendering. Flag embedded bitmaps, paths that trace paper noise, scripts, foreign objects, remote links, invisible background rectangles, giant masks, duplicate IDs, corrupted proportions or flattened whole-object shadows.
2. Preserve the original model contribution. Clean paths, group by editable part, rename local references and align contacts. Record any substantial reconstruction. Compare the raw and cleaned render with the reference. Test editability by changing one ornament, then revert the test change.
3. If native layered SVG generation is unavailable, use an independent multimodal generation pass to emit fresh named SVG markup from each crop and its measurement brief. Label this **model-authored SVG fallback** with actual provenance. Keep A's drawings out of B's input. This tests a second production workflow but cannot establish native layer-export quality. Set status `proxy` in that case. If the service returns only raster previews, capture the limitation and try another authorised vector-capable path. Never pass a raster wrapper or relabel A's exports as B.

## C · Transparent painted components with SVG composition · `hybrid`

For a near-identical painting, first preserve usable original pixels from the six loose item illustrations. Isolate each object against true alpha. Compare the loose and furnished versions and adapt the angle where needed, particularly for rugs. Use image generation, segmentation, masking, clean-up and inpainting tools to reconstruct occluded parts, improve missing detail and replace paper-contaminated edges. Keep a source master per object. Generate higher detail at the target camera angle where the source resolution is too low. The comparison always uses the original furnished board as authority.

**Object isolation and repair prompt**

> Isolate only [object] from the supplied artwork. Keep the exact contour, pose, coloured-pencil weave, embroidered motifs, highlights and wear. Keep exposed holes transparent, including the open crescent and gaps beneath the seat. Restore any missing edges. Remove the surrounding paper and unrelated objects. Remove the floor shadow and save a separate soft contact-shadow layer if supported. Keep the material shading and highlights on the object. Return one complete, clean RGBA asset with a small transparent margin, no lettering, no paper rectangle and no checkerboard painted into the pixels. Use the in-room reference for the angle. Preserve the supplied registration marks as measurements only.

**Room-layer prompt**

> Using the [room crop] as the exact style and composition guide, create only [wall finish / oak trim / outside garden / floor / empty cabinet]. Remove all independently swappable items, their shadows and their glows. Reconstruct only the surfaces that would be behind them. Match the supplied registration rectangle. Keep the window opening and cabinet recesses correct for the requested layer. Produce transparency wherever the other components must show through. No UI, labels, furniture silhouettes, fake completed books or copied whole-board scene.

- Keep wall, floor, trim, window, picture, table, each movable object and its local effects independently controllable. An empty shelf cannot contain painted completion spines. Use live vector spines for the actual reading state. Small fixed architectural details can share a source. Retain their editable masks and originals.
- Export lossless alpha PNG masters or equivalent source. For browser delivery compare a correctly sized WebP with the master at 1× and 2×. Keep the lighter file only when the visual difference is negligible. Record source resolution, delivered bytes and decoded footprint. Check edges on light cream, dark blue and a checkerboard. Remove white fringes, dark mattes and false holes. Preserve a slot's ratio in its transparent padding.
- The lab uses local raster assets composited in a disposable test DOM. Keep all authored SVG files pure. Retain separate alpha files and their layout metadata. Do not weaken production validation or write raster-bearing game SVGs to the export registry. A future production hybrid would need an explicit decision and a separate typed asset path.
- If no image generator is available, isolate the provided artwork with masks, repair local edges and reconstruct backgrounds using permitted local tools. Record what was actually done. A genuine painted-layer candidate still qualifies. A whole-board cutout does not.

## Refinement prompt for every route

> Open the actual [method, look, device, round] image, its original concept crop, the control and the previous round together. Name the three most visible differences. Point to their positions. Which silhouette, contact, lighting relationship or material gives each away? Trace each back to a specific layer or mount. Make a targeted change, regenerate and reopen the result. Compare before and after at equal width, then in the opposite look, empty room, mixed arrangement and house thumbnail. Keep the improvement only if it survives those checks. Record what still looks wrong. Treat the file validator and your own earlier judgement as fallible.
