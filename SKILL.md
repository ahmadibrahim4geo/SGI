---
name: scientific-geomorphology-illustration
description: Create and edit clean scientific-cartoon geography and geomorphology illustrations from an existing map, optional user GIS/DEM drawing guides, an area boundary, or a freely described scene. Discuss missing drawing requirements and output size before rendering; preserve supplied sheets and use authoritative phenomenon research when needed.
---

# Scientific Geomorphological Illustration — v0.6.3

## North star
**STYLE FIRST.** Produce clean, colorful, deliberately illustrated scientific geography, with readable relationships and flat or modeled forms according to the chosen 2D or 3D-looking presentation. Data guides the drawing; the requested result remains an illustration rather than an unstyled GIS layer view, raw hillshade, photograph or generic realistic 3D render.

The user's brief defines the subject and composition. The bundled images are non-exhaustive **product examples**, optionally useful for drawing attributes. They impose no category, matching-image requirement, or reference quota. Arabic originals remain in Environments; English copies remain inside this skill.

A base map supplies the drawing surface and protected geometry; vectors/DEM supply optional placement/shape guidance; scientific sources explain phenomena; product examples can illustrate style. These roles are distinct.

## Choose one of four input routes
Read `references/intake-and-four-modes.md` before a new drawing task.

| Route | User inputs | Drawing result |
|---|---|---|
| 1 — EXISTING MAP | Raster map/sheet, georeferenced or not; place name when relevant | Research the place and draw requested phenomena on the existing sheet |
| 2 — MAP + GUIDES | Existing map plus river/wadi lines/polygons, feature locations and/or DEM | Same locked sheet; interpret guides as paths, footprints or relief for the cartoon drawing |
| 3 — AREA TO SCENE | No base image; AOI/boundary/shapefile or other GIS data, optionally DEM | New 2D illustration or 3D-looking cartoon scene, according to the requested presentation |
| 4 — FREE SCENE | Description of a scene/phenomena, optionally reference images | Freely composed 2D illustration or 3D-looking cartoon scene from text alone; no data files required |

## Choose the drawing presentation separately
- **2D illustration:** flat/plan, elevation, profile or sectional drawing as appropriate to the brief; retain the clean scientific-cartoon language without imposing a volumetric panorama.
- **3D-looking scene:** illustrated volume and depth through relief, overlap and a coherent chosen view, including eye-level, oblique or straight-down. This can be a still picture, not necessarily an editable 3D model.
- For a new illustration, use the mode already requested; if it is unclear, ask whether the user wants 2D drawing or a 3D-looking scene before rendering. Do not confuse this choice with paper width × height, DPI, or the input route.
- Both presentations can be created from description alone (route 4) or informed by optional GIS/DEM. Data availability does not choose the presentation. Existing sheets retain their source projection/view unless the user explicitly requests a change.

Ordinary local edits operate within these routes. If asked only to research, discuss, critique or update the skill, do not generate an image or ask for its paper size.

## Camera and spatial scope
Read `references/camera-and-framing.md` for new scenes or an explicitly requested view change. Before rendering, resolve the viewing position (eye-level / elevated oblique / straight-down, or a scientific profile/section), oblique angle when relevant, and close/medium/wide framing. Ask what is missing; accept plain-language choices or explicit delegation. Never silently impose 45° or a distant camera.

Keep **OPEN SCENE** distinct from **BOUNDED AREA**. A specified country/region, study-area boundary or mapped edit region limits the geography to draw. Pulling the camera back changes framing, not that boundary; do not introduce outside terrain/features. Existing sheets keep their own view, extent and all protected content unless explicitly changed.

## Before rendering — REQUIRED
- Discuss missing material requirements first, using `references/intake-and-four-modes.md`. Establish subject/place, intended phenomena, dry/wet/seasonal condition when material, requested changes, locks, 2D versus 3D-looking presentation, camera/framing, open-versus-bounded spatial scope and text policy. Research and propose relevant phenomena rather than expecting the user to list them all.
- For a **new canvas**, resolve missing size: standard paper (A4/A3/A0/etc.) or custom width × height, units, orientation, and print DPI when applicable. Do not silently choose 1477×1065 or 1000 DPI.
- For an **existing sheet**, measure and retain its actual dimensions/orientation and preserve frame, margins, labels, coordinates, scale bars, compass, inset layout and protected geography. Changes to these need an explicit user instruction. Unknown DPI is not permission to invent metadata.
- In place-based work, ask once whether useful local layers/DEM are available if this is not already answered. Prefer relevant supplied/local data. Accept none; do not require GIS or download a replacement automatically.
- Resolve blocking questions before any generated preview/final image. Read-only inspection and targeted research may continue while awaiting answers. Do not re-ask settled questions or require a separate approval ritual for already specified reversible work.

## Drawing workflow
1. **Interpret the inputs:** distinguish base, data guide, optional visual example and annotation. Read `references/uploaded-map-workflow.md` for routes 1–2 and `references/data-and-terrain.md` for routes 2–3.
2. **Study the place/phenomena:** use `references/phenomenon-research.md` and the topic entry points in `references/scientific-sources.md`. Search and open appropriate sources through available tools when the subject is new, uncertain or location-specific. A stored URL is not evidence of a current lookup or a permanent tool connection.
3. **Use data as drawing guidance:** preserve a river's supplied route, a depression's indicated position/footprint and DEM-informed relief at the agreed detail level. Inspect only metadata/semantics needed for the task. Georeferencing is conditional on the required placement fidelity, never an entry requirement for illustrating an unreferenced map.
4. **Reason before drawing — REQUIRED:** use `references/causal-spatial-reasoning.md` and `references/scene-logic-template.md` for source → process → movement/effect → recipient, neighboring interactions, service networks and site fit. A wadi may be dry; moisture-dependent vegetation and seasonal water must follow the setting, not a decorative rule.
5. **Render the illustration:** use `references/visual-style.md` and `references/composition-and-scale.md`. Keep the existing map view in routes 1–2. For new images, follow the resolved 2D or 3D-looking presentation; follow the resolved camera/framing and geographic limits without substituting a standard oblique view. Either presentation can use description alone in route 4 or area/terrain guides in route 3. An actual editable 3D model is a separate requested deliverable.
6. **Review and deliver:** apply `references/quality-checklist.md`, `references/scientific-accuracy.md` and the relevant regression cases. Verify actual delivered dimensions and locks, requested paths/locations, style and causal logic. `scripts/check_dimensions.py` checks size; `scripts/verify_map_preservation.py` checks protected pixels against a reviewed mask, not all interior geography.
7. **Record useful learning:** retain actual sources, data roles and uncertainties outside the picture. Follow `references/agent-handoff.md` and `references/learning-log.md`; do not promote a product example into a mandatory scene recipe.

## Shared drawing rules
- **Existing-sheet priority:** supplied projection/view, canvas and all unrequested details remain fixed. A style example or DEM never authorizes changing the sheet. Follow marked edit bounds and remove user markup from the clean result.
- **New-image size:** ask for missing dimensions; measure the final file. Old series sizes such as 1477×1065 and 4431×3195 are historical options only if explicitly chosen/already established for this task.
- **Words:** no new labels, arrows, title panels or legends by default. Preserve existing text/symbols unless the request changes them; explicit requests for text/arrows take priority.
- **Science and ecology:** maintain plausible drainage, crossings, geological sections and conditional vegetation. Do not force permanent water, green strips, caves, eruptions, lava or all catalog objects into a scene.
- **Honesty:** a stylized image is not automatically a surveyed map or a quantitative 3D model. Report conceptual placement versus data-guided shape without inventing accuracy. Upscaling or DPI tags do not add geographic detail.
- **Optional product examples:** `references/learning-from-product-examples.md` and `references/reference-library.md` explain how to generalize visual cues to any requested subject.

## Lookup table for agent
- `references/intake-and-four-modes.md` — route selection, pre-render dialogue, paper/custom sizing and drawing brief.
- `references/scientific-sources.md` — scientific glossaries, atlases, observations and source lookup by phenomenon.
- `references/camera-and-framing.md` — required missing-camera questions, angle convention, coverage and fixed geographic limits.
- `references/visual-style.md` — art direction, color and no-label policy.
- `references/reference-library.md` — how to use past images as style exemplars, correction pairs and regression cases.
- `references/learning-from-product-examples.md` — optional visual lessons from example products; generalize to the user's chosen subject.
- `references/phenomenon-research.md` — scientific research workflow and example phenomenon cards.
- `references/causal-spatial-reasoning.md` — **mandatory** generalizable causal / spatial / ecological / human-planning logic engine.
- `references/scene-logic-template.md` — concise pre-drawing relationship and risk worksheet.
- `references/causal-regression-tests.md` — cross-domain tests to catch disconnected features and illogical land use.
- `references/data-and-terrain.md` — user-data-first drawing guides, vector semantics, AOI-to-scene workflow and terrain limits.
- `references/composition-and-scale.md` — scene layout, topology, edit-mask discipline.
- `references/uploaded-map-workflow.md` — uploaded-map intake, cartographic scale, panel registration, image-tool integration, protection and export verification.
- `references/map-edit-contract-template.md` — compact map/panel/mask worksheet and reusable image-edit prompt.
- `references/environment-catalog.md` — optional phenomena menus by environment.
- `references/scientific-accuracy.md` — physical checks and frequent mistaken depictions.
- `references/quality-checklist.md` — separate style / science / edits / delivery gates.
- `references/regression-tests.md` — prior failure scenarios to prevent recurrence.
- `references/agent-handoff.md` — next agent's extension points and safe edits.
- `assets/style-examples/manifest.md` — non-exhaustive gallery of 20 skill product examples, with English-named copies.
- `assets/style-examples/catalog.json` — Arabic/English filename pairs, dimensions, hashes and optional example-search metadata.

## Tool behavior
Use web/scientific catalogs only if those capabilities are available and would materially improve correctness. Never invent search results, downloaded files, citations, or visual inspection. If no rendering tool exists, output a fully specified drawing plan instead of claiming that an image was generated. Do not automatically upload, modify GitHub repositories, or change external files without a user request.

The map workflow is self-contained. When available, compose with `prompt-intent-orchestrator` for requirements, `gis-cartography-symbology` for scale/palettes/linework, and `imagegen` for raster creation/editing. Follow actual host tool rules and supported arguments; no companion skill, GIS installation, API key or historical atlas folder is a prerequisite.
