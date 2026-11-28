---
name: scientific-geomorphology-illustration
description: Create, edit and change the viewpoint of clean scientific-cartoon geography and geomorphology illustrations from an existing map, optional GIS/DEM guides, an area boundary, or a freely described scene. Resolve missing drawing requirements and size before rendering; preserve scene relationships, geographic limits and supplied-sheet locks.
---

# Scientific Geomorphology Illustration — v0.14.0

## North star
**STYLE FIRST.** Produce clean, colorful, deliberately illustrated scientific geography, with readable relationships and flat or modeled forms according to the chosen 2D or 3D-looking presentation. Data guides the drawing; the requested result remains an illustration rather than an unstyled GIS layer view, raw hillshade, photograph or generic realistic 3D render.

The user's brief defines the subject and composition. The existing panoramic environment illustrations are the foundation of SGI's drawing identity: learn their material colors, drawn volume, fine edges and readable detail. They impose no scene-object list, camera, matching-image requirement or reference quota. Read `references/illustration-style-system.md` for panoramic, hybrid, classic cartoon, Japanese anime and adjustable realism profiles. Arabic originals remain in Environments; English copies remain inside this skill.

Read [agents/drawing-dialogue.md](agents/drawing-dialogue.md) for drawing, conversion and revision requests. Gather choices, handle the actual files and return the drawing through the conversation. The optional visual guide illustrates camera, style and representation choices. The island demonstration explains camera settings for the user's actual subject.

For an incomplete request, use the user's settled requirements and ask only about choices that materially affect the result. Inspect the role and locks of any supplied map, sheet or image before proposing controls. Existing-view edits retain source projection, framing, placement and protected areas. The coastal example is available for exploring controls separately from the user's scene.

When the user needs help choosing a view, show direction, horizontal distance from the feature, height above the ground under the camera, tilt and forward coverage as separate controls. Let them aim automatically at the selected point where elevations exist or set tilt manually. Use `derived_camera.effective_pitch_down_deg` for the selected view and `view_range_m` for the desired forward coverage. Accept intuitive choices in conversation when numeric values are unnecessary.

Use `scripts/import_scene_gis.py` with GDAL for the user's GIS attachment or authorized project folder. Local projects may use a GeoPackage or File Geodatabase directly. Confirm the input role, CRS and elevation units before measuring. Use the [illustrated guide](references/interactive-workflow.md) to help choose a representation separately from the art style.

## Understand the requested image and style
Use `references/adaptive-drawing-dialogue.md` with the intake guide to resolve missing subject/phenomena, scope, final dimensions, presentation/view, palette and detail priorities. Reuse settled choices and accept delegation. **SGI Hybrid Illustration** is the default, built on the SGI Panoramic Atlas tradition. An unqualified realistic request selects **Adjustable Realism 60%** unless a level is given. An image-conversion request with an open style is an opportunity to offer the style choices. Style and representation are separate. The bilingual profiles are in `references/styles/registry.json`.

When the user requests a whole environment or additional neighboring phenomena, research the relevant natural setting and interactions using available tools, then select compatible features and inspect their cause/path/receiver relationships. Do not interpret “everything” as all catalog items coexisting. Maps retain their separate GIS, projection, extent and preservation contracts.

A base map supplies the drawing surface and protected geometry; vectors/DEM supply optional placement/shape guidance; scientific sources explain phenomena; product examples can illustrate style. These roles are distinct.

## Choose the operation before the input route

| Operation | What the request authorizes |
|---|---|
| **NEW SCENE** | Compose a new illustration from the user's brief and any binding data/constraints. Images may be references; they do not automatically become an edit target. |
| **CONTENT EDIT** | Change specified content of a selected existing image; inherit its camera/view unless the request also changes it. |
| **CAMERA ONLY** | Show the same selected scene from the requested camera location/height/angle/framing. Use the existing image as the edit target; preserve scene content, locations, relationships, state and style, allowing coherent perspective and natural occlusion changes. |

An uploaded image or a scene generated earlier in the chat can be the same edit target. Determine its role and the requested operation from the brief; ask only if materially unclear. CAMERA ONLY is the focus of the viewpoint extension: do not substitute a newly composed scene, use the source merely as a style reference, or reopen content design. Explicitly requested content-plus-camera changes combine their stated scopes. The four routes below describe inputs, not interchangeable permissions to redesign the scene.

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
Read `references/camera-and-framing.md` for new scenes or an explicitly requested view change. NEW SCENE resolves missing view/framing alongside its composition. CAMERA ONLY inherits the selected scene and changes only the requested camera parameters; do not reopen settled content, presentation, size or other camera choices. Resolve material unknowns, accept plain-language choices or explicit delegation, and never silently impose 45° or a distant camera.

For a directed view or camera change, establish the scene's spatial reference, then place/aim the camera in that reference, then assess visibility using `references/camera-and-framing.md`. The whole scene follows one coherent view: keep entities in their scene locations while their screen positions, apparent sizes and natural occlusion change. A mountain may hide an entity behind it; require visibility only for parts explicitly required by the brief, and resolve any conflict without rearranging terrain to expose them.

Keep **OPEN SCENE** distinct from **BOUNDED AREA**. A specified country/region, study-area boundary or mapped edit region limits the geography to draw. Pulling the camera back changes framing, not that boundary; do not introduce outside terrain/features. Existing sheets keep their own view, extent and all protected content unless explicitly changed.

For an explicit **existing-image viewpoint or framing change**, read `references/viewpoint-reframing.md`. Resolve the observer's side, gaze and how the scene's principal axis projects in the new view. For a major move, guide the new composition with the same scene's projected geometry or a block-in. Check visible evidence of the move before accepting the image. Retain the selected source, measured size and causal relationships. Report approximate geometry as such.

## Before rendering — REQUIRED
- Discuss missing material requirements first, using `references/intake-and-four-modes.md`. Establish subject/place, intended phenomena, dry/wet/seasonal condition when material, requested changes, locks, 2D versus 3D-looking presentation, camera/framing, open-versus-bounded spatial scope and text policy. Inherit settled choices for existing-scene work. Research/propose phenomena for new scenes or requested content additions, not as a mandatory redesign step for camera-only edits.
- For a **new canvas**, use `references/canvas-formats.md`. For general screen work use 2K QHD (2560 × 1440) or 4K UHD (3840 × 2160), swapping width and height for portrait. Use DCI or a renderer tier when specified and ask only when the intended standard or orientation would materially change the drawing. Resolve print orientation and density where needed. Carry exact pixel dimensions into the renderer preflight.
- For an **existing sheet**, measure and retain its actual dimensions/orientation and preserve frame, margins, labels, coordinates, scale bars, compass, inset layout and protected geography. Changes to these need an explicit user instruction. Unknown DPI is not permission to invent metadata.
- **Check the active image tool's native size support** using `references/image-models-and-sizing.md`. Identify the actual renderer and interface where visible, then check the requested pixels against the controls for that operation. If unsupported or unverified, explain the active tool's limits and supported sizes before rendering. Resolve the size or method with the user before substituting anything. Measure the saved result against the agreed dimensions.
- In place-based work, ask once whether useful local layers/DEM are available if this is not already answered. Prefer relevant supplied/local data. Accept none; do not require GIS or download a replacement automatically.
- Resolve blocking questions before any generated preview/final image. Read-only inspection and targeted research may continue while awaiting answers. Do not re-ask settled questions or require a separate approval ritual for already specified reversible work.

## Execution and acceptance
Before rendering, name the applicable observable success criteria and how to check them. Scale the record to the task: a small edit needs a short checklist; multi-step work, camera changes and protected maps use `references/execution-protocol.md` and the relevant fields in `references/session-capture-template.md`. Execution effort is independent of operation, input route and presentation. Reuse settled requirements; do not add approval rounds or mandatory tools.

Check the actual candidate against the five quality gates, repair a diagnosed failure within scope, and recheck affected criteria on the final artifact. Record evidence and VERIFIED / PARTIAL / FAILED / BLOCKED / NOT RUN outcomes; file/helper checks cannot certify visual or scientific fidelity. Report material gaps before claiming acceptance.

## Drawing workflow
1. **Interpret the inputs:** distinguish base, data guide, optional visual example and annotation. Read `references/uploaded-map-workflow.md` for routes 1–2 and `references/data-and-terrain.md` for routes 2–3.
2. **Study the place/phenomena:** use `references/phenomenon-research.md` and `references/scientific-sources.md`. Open a relevant phenomenon card or source when evidence would change the geometry, state, relationships or placement. For new, uncertain or site-specific claims, check the applicable sources through available tools and record what each supports. Camera-only and simple content edits need research only for a material open question.
3. **Use data as drawing guidance:** preserve a river's supplied route, a depression's indicated position/footprint and DEM-informed relief at the agreed detail level. Inspect only metadata/semantics needed for the task. Georeferencing is conditional on the required placement fidelity, never an entry requirement for illustrating an unreferenced map.
4. **Reason before drawing — REQUIRED:** use `references/causal-spatial-reasoning.md` and `references/scene-logic-template.md` for source → process → movement/effect → recipient, neighboring interactions, service networks and site fit. A wadi may be dry; moisture-dependent vegetation and seasonal water must follow the setting, not a decorative rule.
5. **Render the illustration:** use `references/visual-style.md` and `references/composition-and-scale.md`. Keep the existing map view in routes 1–2 unless the task explicitly changes it and affected locks have been resolved. Apply `references/viewpoint-reframing.md` for existing-image camera changes. For new images, follow the resolved 2D or 3D-looking presentation; follow the resolved camera/framing and geographic limits without substituting a standard oblique view. Either presentation can use description alone in route 4 or area/terrain guides in route 3. An actual editable 3D model is a separate requested deliverable.
6. **Review and deliver:** apply `references/quality-checklist.md`, `references/scientific-accuracy.md` and the relevant regression cases. Verify actual delivered dimensions and locks, requested paths/locations, style and causal logic. `scripts/check_dimensions.py` checks size; `scripts/verify_map_preservation.py` checks protected pixels against a reviewed mask, not all interior geography.
7. **Record useful learning:** retain actual sources, data roles and uncertainties outside the picture. Follow `references/agent-handoff.md` and `references/learning-log.md`; do not promote a product example into a mandatory scene recipe.

## Shared drawing rules
- For similar-looking landforms, matched plan/section views or a process through time, consult `references/atlas/README.md`. Choose the visible feature that distinguishes the requested case. Locate it in the scene, project it into the requested view, then inspect it on the finished image. For time sequences keep the same landmarks and check which physical connections change at each stage.
- On a barchan/parabolic comparison, place the two free tips of each dune relative to its joined body in the actual wind frame. Check both silhouettes after rendering. The north-wind trial reversed the parabolic arms even with correct vegetation. See the corrected and transferred examples in the atlas.
- **Line, light and color:** use the scene's materials and state to choose a palette. Choose how much contour and tonal modeling carry the forms, then tune saturation by material and focal priority. Follow `references/visual-style.md` when creating or recoloring a scene. Inherit established colors for camera-only and protected areas.
- **Existing-sheet priority:** supplied projection/view, canvas and all unrequested details remain fixed. A style example or DEM never authorizes changing the sheet. Follow marked edit bounds and remove user markup from the clean result.
- **Words:** no new labels, arrows, title panels or legends by default. Preserve existing text/symbols unless the request changes them; explicit requests for text/arrows take priority.
- **Science and ecology:** maintain plausible drainage, crossings, geological sections and conditional vegetation. Do not force permanent water, green strips, caves, eruptions, lava or all catalog objects into a scene.
- **Honesty:** a stylized image is not automatically a surveyed map or a quantitative 3D model. Report conceptual placement versus data-guided shape without inventing accuracy. Upscaling or DPI tags do not add geographic detail.
- **Optional product examples:** `references/learning-from-product-examples.md` and `references/reference-library.md` explain how to generalize visual cues to any requested subject.

## Lookup table for agent
- `references/adaptive-drawing-dialogue.md` — adaptive subject, dimensions, style, palette and detail intake; whole-environment selection and neighbor effects.
- `references/interactive-workflow.md` — visual guide, camera examples and conversational GIS workflow.
- `references/illustration-style-system.md` and `references/styles/registry.json` — bilingual style profiles, realism default 60%, examples and calibration limits.
- `references/intake-and-four-modes.md` — route selection, pre-render dialogue, paper/custom sizing and drawing brief.
- `references/canvas-formats.md` — user-selected screen, print and custom canvas formats with exact pixel conversions.
- `references/image-models-and-sizing.md` — renderer selection, native size preflight, unsupported-size dialogue and measured output.
- `references/scientific-sources.md` — scientific glossaries, atlases, observations and source lookup by phenomenon.
- `references/phenomena/README.md` — optional evidence-based drawing cards for specific landforms.
- `references/camera-and-framing.md` — required missing-camera questions, angle convention, coverage and fixed geographic limits.
- `references/viewpoint-reframing.md` — explicit existing-image camera/framing changes, source identity, scene preservation, visibility and tool feasibility.
- `references/viewpoint-regression-tests.md` — viewpoint decision scenarios and bounded image-evaluation protocol; unexecuted cases remain NOT RUN.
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
- `references/execution-protocol.md` — task-sized acceptance criteria, evidence, bounded repair and delivery.
- `references/session-capture-template.md` — optional expanded execution record and reusable learning capture.
- `references/regression-tests.md` — prior failure scenarios to prevent recurrence.
- `references/agent-handoff.md` — next agent's extension points and safe edits.
- `assets/style-examples/manifest.md` and `assets/style-examples/catalog.json` — optional full-package gallery and product metadata. With the lightweight package, use the written style reference.

## Tool behavior
Use web/scientific catalogs only if those capabilities are available and would materially improve correctness. Never invent search results, downloaded files, citations, or visual inspection. If no rendering tool exists, output a fully specified drawing plan instead of claiming that an image was generated. Do not automatically upload, modify GitHub repositories, or change external files without a user request.

The map workflow is self-contained. When available, compose with `prompt-intent-orchestrator` for requirements, `gis-cartography-symbology` for scale/palettes/linework, and `imagegen` for raster creation/editing. Follow actual host tool rules and supported arguments; no companion skill, GIS installation, API key or historical atlas folder is a prerequisite.

For a named area with a suitable elevation model, use the optional `terrain-hydrology-lidar` handoff in `references/data-and-terrain.md` when a divide, outlet, flow path or measured surface profile materially affects the drawing.
