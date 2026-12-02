# Signature visual language and selectable illustration profiles

## Profile selection
Use `illustration-style-system.md` and `styles/registry.json` for the selected style. The existing panoramic environments establish the house foundation. The default direction below describes that panoramic family and its selective naturalistic hybrid. Classic Cartoon explicitly permits simplified contours and grouped shadows; Japanese Anime uses its own environmental painting treatment. Those profile choices override the default contour/shadow preferences below while preserving scientific and scene constraints. Adjustable Realism defaults to 60% when no level is given, and honors an explicit 10–100% level. All remain scientific illustration, including 100%, unless photography is explicitly requested.

## Desired style
The target is **semi-realistic stylized scientific geographical illustration**: deliberately crafted, colorful, volumetrically modeled, precise and inviting—feeling **cartoon-clean yet tangible and lifelike rather than flat comic cel-shading**. It is **not** a thick-black-outline comic book, flat vector sticker, photograph, photomontage, screenshot or hyperreal 3D game render.

When using outside references, turn explanatory diagrams into spatial or process constraints and natural observations into shape, scale and setting cues. Choose the palette, strokes and level of detail from the house style, accounting for false-color imagery and vertical exaggeration. Draw an original composition within the request; see [evidence roles and media rights](source-research-rules.md).

**Viewpoint — new scenes**: first resolve the camera and framing in `camera-and-framing.md`. Use the chosen eye-level, elevated-oblique, straight-down or scientific diagram view. A high distant ~45° panorama is one option after the user selects/delegates it, not a starting default. Model depth where requested while retaining crisp contours, coherent scale and the agreed geographic boundary. Couple a geological cutaway to its upper landscape only when requested or justified by the brief.

**Viewpoint — uploaded maps**: retain the base map's projection and planimetric/oblique view. Transfer the clean contours, smooth colors and readable terrain treatment, not a new panoramic camera or horizon. Read `uploaded-map-workflow.md`; source geography and panel layout remain authoritative even when the style anchor is a 45° panorama.

An explicitly requested viewpoint change uses `viewpoint-reframing.md` to resolve the new view and affected locks. The map-preservation rules above apply to ordinary content/style edits; a style reference alone never authorizes changing projection.

**Stroke/edge**: define forms primarily through **volumetric light–dark transitions, fine chiseled strata facets, crisp sunlit highlights and delicate colored edge accents**—avoid heavy uniform black comic ink outlines around clouds, tree crowns, ripples or rocks. Maintain sharp readable ridges, borders, waterlines, clustered foliage canopies and rock layers without noisy photographic grit, film grain, muddy haze or artificial blur. Simple forms should remain legible at atlas scale.

**Linework and tonal modeling:** choose how much contours and shading contribute to reading the terrain. Clear linework can carry a quiet palette and show fine channel boundaries. Stronger tonal modeling uses a coherent light direction, transitions on broad slopes and deeper shadow where forms turn away or meet. Keep the important edges legible in either treatment and check the intended amount of depth separately from color saturation. Both treatments can support the same viewpoint.

**Composition**: a unified illustrated landscape, not tiled photographs, stitched independent scenes or two arbitrarily divided pictures. Keep realistic relative scale for people, vessels, animals, trees, roads, valleys, wind turbines, faults and dunes. Show large forms as large yet proportionate.

**Space**: visible transitions between features; use coherent distance/occlusion and atmospheric depth for a 3D-looking scene, and readable spatial separation in 2D. Put only requested phenomena, avoiding clutter and near-duplicates. Respect user's compositional ratios (e.g. 25% land, 75% ocean).

**Typography**: **NO TEXT by default** for this project. No labels, title, title panel, numbers, speech bubbles, caption boxes, graticules or arrows unless requested. Never put explanations or prompts inside the generated image. On an existing labeled atlas, preserve its original text if LOCKed; do not create new text.

## Choose and tune colors

For new artwork or a requested recolor, decide what the viewer should read first and which adjacent features need to be distinguishable. Pick colors for the actual scene, then specify what should be lighter, darker, more saturated or quieter. Give the renderer relative directions such as “light ochre fan deposits against darker muted bedrock, with a dry channel readable as a shallow incision.”

1. **Choose hues from the materials and scene state.** Use representative color families for rock, sediment, water, vegetation and ice. Lighting, season, moisture, water clarity and geology can change their appearance. Warm desert ochres, cool whites and cyans in ice, blue-green shallows and blue-gray submerged rock are useful possibilities. Reserve lava colors for depicted molten material. Depict a dry channel through tone, edges and relief. Use assigned map colors or locked colors where the brief binds them.
2. **Make the shape readable in light and dark.** Give important neighbors enough tonal separation to read their boundaries. In a flat drawing, use clear differences between fills, with lines where useful. In a modeled view, keep a coherent light direction and distinguish facing slopes, shaded slopes and recessed forms. Retain detail in the brightest and darkest areas. Use local contrast to separate similar materials and a lighter, quieter distance where atmosphere and view call for it.
3. **Tune saturation within the palette.** Use a lively or subdued overall mood as the brief calls for. Give stronger colors to features that carry the explanation or need emphasis. Let broad supporting areas and distant planes recede where appropriate. Control hue, tonal contrast and saturation independently. When evaluating a change in terrain rendering, compare the tonal treatment first, then check any additional saturation on specific materials. Carry recognizable material colors from light into shade.
4. **Review the actual image at its intended viewing size.** Check that the focal process and nearby forms read clearly, the same materials read consistently, and saturated accents support the focal hierarchy. If a boundary is hard to read, a grayscale preview can help diagnose whether it needs tonal separation. Adjust the specific surface, boundary or accent within the allowed scope.

Study optional product examples for how they use color, edges, shadow and depth. A new drawing of the same environment can choose a different palette, lighting and composition within the brief. Natural observations inform material and state. Check captions when using false-color imagery. Keep the finished image in the house style with clean illustrated lines, shapes and shading.

For relief colors, use the scene's material and environment as the base and apply tonal shading to show slope and form. A broad gentle surface can retain a readable base color while steeper forms carry stronger light–dark separation. [Patterson and Jenny, terrain color and shaded relief](https://cartographicperspectives.org/index.php/journal/article/download/cp69-patterson-jenny/pdf)

For a scoped edit, match the surrounding palette and protected areas. For camera-only framing or viewpoint changes, keep the established palette, materials and lighting direction. Visible tones can vary coherently as different surfaces come into view.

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
- New canvas: compose for the screen, print or custom format the user chose through `canvas-formats.md`. An existing map retains its measured source dimensions. Measure the delivered file and maintain legibility at the agreed size.
- Report measured pixel dimensions alongside resolution labels such as `4K UHD` or a model tier where relevant.
- If edit area is tiny, mask or local edit with comparable texture/palette and gentle edge continuity. Do not regenerate the entire scene unnecessarily.

## Prompt vocabulary — useful
Shared: clean hand-crafted stylized scientific illustration; coherent natural landforms; crisp clean contours; simplified-but-correct morphology; controlled color; appropriate relative scale; no labels, no photorealism.

For 2D: flat/plan, elevation, profile or sectional drawing as agreed; clear shapes and diagrammatic relationships.

For 3D-looking: modeled volume; coherent depth and overlap; the agreed perspective/axonometric view. Use the agreed camera and framing; foreground/midground/background apply when composing a suitable panorama, not to every 3D-looking scene.

For a matched plan and section or a process sequence, consult the [drawing atlas](atlas/README.md). At delivery size, check that line and tone reveal the diagnostic shape or change in connectivity.

## Explicit negative constraints
photo; photographic realism; photomontage; separate merged stock pictures; gritty rough textures; random giant volcano; oversize animals/humans; neon contour outlines; unexplained glowing energy; overly glossy 3D; muddy or completely black seawater; green underwater mountains; fake coordinates; invented signs; labels; arrows unless requested; excessive fog hiding the subject.
