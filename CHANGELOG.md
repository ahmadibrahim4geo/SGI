# Changelog

## Bilingual showcase and introduction — 2026-11-14
- Updated the local showcase to introduce the three operations before input routes and explain same-scene camera changes, coherent perspective and natural occlusion.
- Added Arabic-default / English language switching with RTL/LTR layout, translated gallery metadata and controls, bilingual search, and operation-specific starting requests.
- Reworked README as an Arabic-first bilingual introduction without images or command blocks; moved developer commands to DEVELOPMENT.md. Existing image assets remain unchanged. No publication is implied by these local changes.

## 0.6.6 — 2026-11-14
- Added operation selection before input routing: new-scene composition, existing-content editing, or camera-only editing of the same selected scene.
- Required an uploaded or previously generated source to be the actual camera-edit target; a style reference or full-frame generative method does not authorize a new composition.
- Removed the ambiguous redraw fallback for unsupported same-scene camera changes and added scope-specific intake/QA/regression cases. Structural checks remain separate from rendered-image fidelity.

## 0.6.5 — 2026-11-14
- Added required scene-reference → camera → coherent whole-scene view/occlusion planning for directed views and camera changes.
- Preserved entity locations and relationships in the scene while allowing consistent screen-position, perspective, apparent-size and natural visibility changes; removed an old left/right balancing suggestion that could encourage rearrangement.
- Limited mandatory visibility to explicitly required parts; natural hiding behind terrain is valid, and conflicts do not authorize moving features or exposing all content.
- Expanded viewpoint scenarios and review evidence requirements. Existing rendered examples do not establish compliance with the stronger scene-frame criteria; no new image fidelity claim is made.

## 0.6.4 — 2026-11-14
- Added conditional existing-image viewpoint/reframing guidance and acceptance scenarios, reusing the four routes, camera conventions and causal-spatial reasoning.
- Distinguished source identity, camera origin/gaze, relative/target pose, framing/orbit/image rotation, requested/sent settings and observed visibility.
- Preserved measured canvas, geographic domains, map/pixel locks, style and critical educational relationships; added explicit handling of incompatible constraints.
- Kept model/provider/controller integrations optional. Instruction changes and structural validation do not certify image-edit fidelity or measured 3D camera accuracy.

## Showcase and repository package — 2026-11-08
- Adopted the user-approved dark river/terrain logo and the owner's supplied SVG; removed obsolete logo proposals and prompt records from the package.
- Added an Arabic RTL static showcase with all 20 example products, search/filter controls, image previews, usage routes and a copyable starting prompt.
- Added web-sized gallery assets without changing the original PNGs, and Git LFS tracking for the full-resolution world map.
- Documented repository-scoped publication authorization and preserved the distinction between example artwork and independently verified scientific content.

## 0.6.3 — 2026-11-08
- Added required missing-camera/framing intake: eye-level, elevated oblique with resolved tilt, straight-down, or scientific diagram view; numerical distance is optional.
- Separated camera/view from 2D/3D-looking presentation, physical paper orientation and resolution; removed silent 45°/distant-camera fallbacks.
- Distinguished open general scenes from bounded country/region/AOI drawings. Camera changes never expand geographic or pixel-edit authorization; larger data coverage is not a larger drawing scope.
- Added projection/framing guidance, geographic-versus-screen boundary handling and boundary-crossing drainage checks.

## 0.6.2 — 2026-11-08
- Added explicit 2D drawing versus 3D-looking scene selection, separate from the four input routes and paper dimensions.
- Ask before rendering a new illustration when presentation is unclear; retain already specified choices and existing-sheet view.
- Removed automatic oblique/volumetric treatment from new AOI/free-scene guidance, prompt vocabulary and acceptance checks; both modes support description alone or optional GIS/DEM.

## 0.6.1 — 2026-11-08
- Explicitly supported a 3D-looking cartoon environment/landform from verbal description alone in route 4.
- Separated visual depth from input type; an image, AOI, GIS layer or DEM is not required merely because the picture looks three-dimensional.
- Retained missing-size/scene discussion and the distinction from an editable 3D model.

## 0.6.0 — 2026-11-08
- Added four explicit input routes and a required missing-information discussion before rendering.
- Replaced silent new-canvas dimensions with paper/custom size intake; retained existing-sheet locks and dimensions.
- Made user/local GIS and DEM optional drawing guides, with vector semantics and an AOI-to-oblique-illustration path; no raw-GIS output substitution or compulsory georeferencing.
- Added a checked scientific-source directory and actual lookup workflow for landforms, weather/climate, seafloor and Earth layers.
- Expanded wadi/vegetation/time-state checks, drawing contracts and behavioral regression cases.

## 0.5.1 — 2026-11-08
- Restored all 20 Environments originals to their exact Arabic filenames; retained English-named copies only inside the skill and moved the name-pair ledger into its assets.
- Recorded the user's provenance clarification: these images are products generated using the skill, not compulsory masters or an exhaustive subject menu.
- Made example consultation optional, removed matching-topic/reference-count requirements, and kept the user's new subject/composition authoritative.
- Reclassified catalog records as PRODUCT_EXAMPLE and retained byte/dimension integrity checks independently of style approval.

## 0.5.0 — 2026-11-08
- Replaced four candidate anchors with 20 user-selected full-resolution illustrations; preserved source bytes and recorded Arabic-to-English filename mappings.
- Added a provenance/topic/integrity catalog and a viewing preview for the large world-map original.
- Added per-image lessons and a guide for style, topic selection, composition, transitions, human networks and map-scale transfer.
- Separated APPROVED_STYLE from scientific verification; retained no-new-text/arrow defaults and per-source aspect ratios.
- Changed asset validation from four fixed-size files to catalog-driven original/preview integrity checks.

## 0.4.0 — 2026-11-08
- Added a self-contained uploaded-map workflow and edit-contract/prompt template, generalized from prior atlas work rather than tied to one map.
- Integrated requirements parsing, cartographic hierarchy/scale/palette decisions and supported image-tool routing without requiring companion skills.
- Made source map projection/view/canvas authoritative; limited 45° and 1477×1065 defaults to new panoramas.
- Added independent panel scopes, protected internal overlays, binary authorization masks, registration and lossless/metadata readback guidance.
- Added a read-only map-preservation checker, synthetic invariant tests and 10 future visual regression cases.
- Preserved existing causal reasoning, style anchors and no-new-label policy; existing map labels remain protected by default.

## 0.3.0 — 2026-11-07
- Added mandatory causal-spatial reasoning engine for **all major natural and human phenomena**, not a fixed checklist of examples.
- Added lightweight Scene Logic Brief, conditional adjacency rules and explicit source→process→transport→effect→recipient checks.
- Added hazard-aware human land-use planning and infrastructure continuity with user-requested disaster exceptions.
- Expanded phenomenon research to interactions, time states, ecology and functional dependencies.
- Added 12 causal/functional regression scenarios and upgraded quality checks to five gates.
- Preserved style-first artistic identity, optional DEM/GEBCO, original 4 image anchors and unchanged-edit-area policies.


## 0.2.0 — 2026-11-07
- Promoted the user's existing clean cartoon-like scientific illustration style to first visual priority.
- Added 4 actual example images as **candidate** style anchors; image content is not verified scientific ground truth.
- Added research workflow for unfamiliar landforms and processes, optional rather than heavy research for all scenes.
- Added GEBCO/local DEM selection guidelines emphasizing smooth conceptual relief and style-first rendering.
- Added panorama composition, connected networks and process topology checks.
- Expanded sea/ocean, human, desert, polar and atmosphere entries.
- Added regression scenarios from common illustration/edit failure cases.
- Added second-agent handoff and validated-package script.

## 0.1.0 — 2026-11-02
- Initial style, science, catalog, basic edit and dimension preservation instructions.
