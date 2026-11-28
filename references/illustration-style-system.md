# Illustration Style & Realism Control System

## Select a profile

Read `styles/registry.json` for canonical IDs, Arabic/English aliases, level descriptions and actual examples. `scripts/resolve_illustration_style.py` resolves a style name and optional level to a reviewable profile; it does not call an image service.

| Profile | Visual direction | Selection |
|---|---|---|
| SGI Panoramic Atlas | Rich material colors, drawn volumetric planes, readable small forms, luminous water and selective highlights learned from the existing panoramic environments | Foundation of the SGI style system |
| SGI Hybrid Illustration | Panoramic identity enriched with selective rock weathering, believable water depth and varied foliage; quieter supporting ground and fine colored edges | Default for a new SGI drawing |
| Classic Cartoon | Simplified correct silhouettes, intentional contours, broad fills and economical shadows | Explicit classic cartoon choice |
| Japanese Anime | Clean environmental background painting, grouped colors, controlled cel-like shadow boundaries and atmospheric depth | Explicit Japanese anime choice; the first trial's separation was modest |
| Adjustable Realism | Ten descriptive profiles from 10% through 100%, changing line, material detail, shading and naturalistic depth | Offer the levels when the user has not chosen. When delegated, use **60%** |
| Flat Vector | Clean silhouettes and discrete fills | Atlas and process diagrams |
| Low Poly | Large planar facets with simple light | Educational relief and basins |
| Watercolor | Transparent washes with readable diagnostic edges | Natural environments and illustrated atlases |
| Pen and Ink | Fine strokes, hatching and limited tone | Scientific plates and print |
| Colored Pencil | Layered hues with directional pencil texture | Landform and rock surface plates |
| Clay Render | Matte volumes and broad shadows | Simple three-dimensional process explanations |
| Paper Cut | Discrete sheets and cut edges | Elevation bands and conceptual sections |
| Physiographic | Diagnostic landform silhouettes and relief markings | Landform maps and drainage relationships |
| 3D Cartoon | Rounded geometry cues, smooth materials and depth | Volumetric educational scenes |

The panoramic examples are the foundation for rendering technique, not mandatory scene objects or camera positions. Transfer colors, edges, volume and selective detail. A glacier, volcano, building or cutaway in a reference is never an instruction to add it. Existing-scene edits inherit the established style unless the user changes it.

The nine added styles have separate IDs, use cases, reusable rendering prompts and reference valley artwork. All cards show the same valley with a fixed camera for direct comparison. The island illustrates changes to camera position, height and framing. A flat vector look can be delivered as raster. An editable vector file or actual 3D scene requires an appropriate export and verification.

## Realism defaults and limits

60% is an editorial starting choice for readable naturalistic materials, supported by the valley trial and its use as the hybrid's material reference. It is not a measured optimum or a user-study result. Explain the selected default briefly when it matters. Honor a specified level rather than replacing it with the default.

Each ten-point level is defined in the registry across terrain, rock texture, light, color, depth, water/soil/plants, contour and simplification. Use the requested profile as a whole. Detail density and palette are independent controls: a wide, richly colored panorama can use moderate realism, and a small section can use detailed material treatment.

100% still means a deliberately authored scientific illustration. Photographic output requires an explicit request. The tool may not expose a numeric realism control, exact model ID, fixed seed or requested pixel size. Record the actual available controls and measured outputs. Do not claim the model was trained or fine-tuned on these examples.

The twelve original trial models plus the panoramic and hybrid samples are documented in the main `index.html#styles`. The upper realism levels are visually close, the anime separation is modest, and exact geometry retention is partial. Availability of these profiles does not certify a uniformly spaced or monotonic visual scale. When producing a comparison, inspect actual neighboring results, retain failed attempts and report uncertainty. The hybrid has been demonstrated on one valley, not every environment.

## Keep science and presentation independent

The style profile may change contours, shading, palette treatment and surface detail. Keep the phenomenon identity, causal links, stratigraphy, relative scale, flow direction, feature positions, camera and scene state fixed during a style-only comparison. Allow deliberate simplification of small details while keeping diagnostic shapes legible. Inspect the result; prompt constraints alone cannot establish preservation.

`presentation` (plan, section, eye-level or panoramic scene), `detail_density`, `palette` and `style_id` are separate fields. Existing maps additionally follow `uploaded-map-workflow.md`: source geometry, GIS guides, projection, extent, panels and protected content remain authoritative. The world-map example is not the foundation of the general style taxonomy.

## Build the image instruction

Carry forward the settled scene contract first. Identify the geometry source, visual-style reference and optional material reference separately. Append `generation_prompt` from the selected profile where supplied, plus its visual traits, requested level, palette/detail choices and scoped exclusions. For annotated panorama include only labels and leaders supported by the brief. Ordinary artwork retains the project's no-new-text default.

Arabic example: «بنفس تكوين المشهد، استخدم الهجين المستند إلى بانوراماتنا، بتفاصيل نبات وصخر واضحة وأرضية هادئة، وثبّت مسار النهر والطبقات والكاميرا.»

English example: “Use Adjustable Realism at 60%, with readable naturalistic materials and deliberate painted edges. Preserve the scene contract, scientific relationships and camera.”

See [the environment style audit](styles/environment-style-audit.md) for observations on the original panoramas and the separate world-map case.

## Extend the system

Add a new profile with a unique ID, aliases, traits, optional level support and honest example/review metadata in the registry. Do not change existing IDs or reinterpret an explicit percentage. Produce and inspect an actual example before describing the new style as visually tested. Use the same scientific gates for every style.

The chosen profile guides visual treatment within the user contract and scientific requirements. Keep representation, camera, palette, detail density and realism independent. Compare profiles with the scene, camera, content, conditions and output held fixed. Record visible differences and any unmeasured differences.
