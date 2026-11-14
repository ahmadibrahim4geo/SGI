# Signature visual language — prioritize this over GIS realism

## Desired style
The target is **stylized scientific geographical illustration / clean cartoon drawing**: deliberately drawn, colorful, precise and inviting to a general reader while respecting natural processes. It is **not** a photo, photomontage, cinematic screenshot, game environment, hyperreal render or a literal DEM hillshade.

**Viewpoint — new scenes**: first resolve the camera and framing in `camera-and-framing.md`. Use the chosen eye-level, elevated-oblique, straight-down or scientific diagram view. A high distant ~45° panorama is one option after the user selects/delegates it, not a starting default. Model depth where requested while retaining crisp contours, coherent scale and the agreed geographic boundary. Couple a geological cutaway to its upper landscape only when requested or justified by the brief.

**Viewpoint — uploaded maps**: retain the base map's projection and planimetric/oblique view. Transfer the clean contours, smooth colors and readable terrain treatment, not a new panoramic camera or horizon. Read `uploaded-map-workflow.md`; source geography and panel layout remain authoritative even when the style anchor is a 45° panorama.

An explicitly requested viewpoint change uses `viewpoint-reframing.md` to resolve the new view and affected locks. The map-preservation rules above apply to ordinary content/style edits; a style reference alone never authorizes changing projection.

**Stroke/edge**: sharp yet elegant illustrated ridges, borders, waterlines, plant masses and rock layers. No noisy grit, photographic pores, film grain, muddy haze or artificial blur. Simple forms should remain legible at atlas scale.

**Color**: luminous, rich but controlled and naturally differentiated. Keep smooth gradations within forms, stable sky and water palettes, crisp highlights. Snow/ice white–cyan, sea-water depth gradients blue/turquoise, submerged rock blue/blue-gray, desert sand ochre–warm tan, rock color geology-specific, forest green; avoid default grassy green on seamounts. No unnecessary lava-orange in ordinary underwater bedrock. Do not let saturation overwhelm shape.

**Composition**: a unified illustrated landscape, not tiled photographs, stitched independent scenes or two arbitrarily divided pictures. Keep realistic relative scale for people, vessels, animals, trees, roads, valleys, wind turbines, faults and dunes. Show large forms as large yet proportionate.

**Space**: visible transitions between features; use coherent distance/occlusion and atmospheric depth for a 3D-looking scene, and readable spatial separation in 2D. Put only requested phenomena, avoiding clutter and near-duplicates. Respect user's compositional ratios (e.g. 25% land, 75% ocean).

**Typography**: **NO TEXT by default** for this project. No labels, title, title panel, numbers, speech bubbles, caption boxes, graticules or arrows unless requested. Never put explanations or prompts inside the generated image. On an existing labeled atlas, preserve its original text if LOCKed; do not create new text.

## Master-reference hierarchy
1. Most recent user-supplied image and explicit requirements.
2. An explicitly approved scene-specific master reference, if actually accessible.
3. Optional product examples in `assets/style-examples/`, when useful for a visual attribute; these do not define required subjects or compositions (see `learning-from-product-examples.md`).
4. This written guide.

The library illustrates products made with the skill, as stated by the user. Learn useful drawing methods when needed while following the new brief. Neither the pictured subjects nor their viewpoints, signs, eruptions or cutaways are compulsory. New subjects without examples are valid; depiction in an example does not establish scientific truth.

## 2D drawing versus 3D-looking scene
Select the presentation from the brief before applying camera guidance. If a new illustration's mode is not clear, ask; do not default every environment to a 3D-looking panorama.
- **2D drawing:** use a flat/plan view, elevation, profile or section as agreed. Keep crisp contours and clean color; organize relationships diagrammatically without adding volumetric perspective, foreshortening or a panorama horizon by default.
- **3D-looking scene:** show volumes with coherent relief, overlap, lighting and perspective or an axonometric view. A cartoon scene with depth remains in the house style; it need not be photorealistic.
- Both can be drawn from a verbal description alone (route 4), with no image, GIS or DEM. Optional data informs geometry, not the choice of presentation.
- Both may be delivered as ordinary still images. A true editable 3D model is a separate deliverable. Existing sheets keep their supplied projection/view.

Ask unresolved presentation, camera/framing, size and material scene details; do not re-ask explicit choices. A top view can depict modeled relief, and a flat scientific profile need not use perspective. Neither camera position nor 3D-looking treatment enlarges an agreed AOI.

## Format
Read `intake-and-four-modes.md` before rendering. Discuss missing new-canvas dimensions; a supplied sheet keeps its measured dimensions and unrequested details.
- Edit: match original exact pixel width AND height; keep all LOCKed regions and perspective.
- New canvas: resolve standard paper or custom width × height, units, orientation, and print DPI/pixel dimensions with the user when missing. The legacy 1477×1065 / 4431×3195 sizes apply only when explicitly selected or already established for this task. An existing map retains its actual source dimensions. Measure the delivered file; do not silently stretch/crop.
- Artifacts must remain sharp within their actual resolution; no false “4K” claim for 1477 px width.
- If edit area is tiny, mask or local edit with comparable texture/palette and gentle edge continuity. Do not regenerate the entire scene unnecessarily.

## Prompt vocabulary — useful
Shared: clean hand-crafted stylized scientific illustration; coherent natural landforms; crisp clean contours; simplified-but-correct morphology; controlled color; appropriate relative scale; no labels, no photorealism.

For 2D: flat/plan, elevation, profile or sectional drawing as agreed; clear shapes and diagrammatic relationships.

For 3D-looking: modeled volume; coherent depth and overlap; the agreed perspective/axonometric view. Use the agreed camera and framing; foreground/midground/background apply when composing a suitable panorama, not to every 3D-looking scene.

## Explicit negative constraints
photo; photographic realism; photomontage; separate merged stock pictures; gritty rough textures; random giant volcano; oversize animals/humans; neon contour outlines; unexplained glowing energy; overly glossy 3D; muddy or completely black seawater; green underwater mountains; fake coordinates; invented signs; labels; arrows unless requested; excessive fog hiding the subject.
