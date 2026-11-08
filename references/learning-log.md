# Learning log

## v0.6.3 — camera, coverage and bounded geography (2026-11-08)
- **USER REQUIREMENT**: ask eye-level/horizontal versus elevated-oblique angle versus straight-down view; also resolve camera distance or intuitive close/medium/wide coverage before a new drawing.
- **USER CLARIFICATION**: widening a freely described environment may add context, but a specified country/region/map/GIS area remains the hard drawing limit regardless of camera movement.
- **IMPLEMENTED**: separate presentation, camera/view, framing, output size and geographic scope. Ask unknowns, accept delegated choices and intuitive language, preserve existing-sheet view, and never enlarge AOI from DEM/layer extent or zoom-out alone.
- **GEOMETRY**: distinguish ground-footprint AOI from projected image mask, angle from height/distance, and perspective coverage from orthographic extent/scale. A clipped river is not necessarily a natural endpoint.

## v0.6.2 — distinguish 2D drawing from 3D-looking presentation (2026-11-08)
- **USER REQUIREMENT**: distinguish whether the requested drawing is a 2D illustration or a scene with a three-dimensional appearance.
- **IMPLEMENTED**: an explicit presentation choice, independent of the four input routes, data availability and paper dimensions. Ask before rendering when a new image's mode is unclear; retain supplied-map view and already settled choices.
- **ART DIRECTION**: flat/profile/sectional treatment for 2D; coherent volume and depth for 3D-looking. Oblique ~45° is conditional panorama guidance, never a universal camera.

## v0.6.1 — free 3D-looking scene without files (2026-11-08)
- **USER CLARIFICATION**: a 3D-looking cartoon scene can be requested using words alone, without any image or data.
- **IMPLEMENTED**: route 4 explicitly supports this; visual depth is independent of the data-acquisition route. No GIS/DEM demand solely because the user says 3D.
- **INTAKE**: resolve only missing output size and scene details; scientific research remains available when needed.

## v0.6.0 — four illustration routes and pre-render dialogue (2026-11-08)
- **USER REQUIREMENT**: support raster-only illustration, raster plus GIS guides, AOI/GIS to a new 3D-looking picture, and a freely described scene with no GIS.
- **INTAKE**: resolve missing subject/state/output requirements before generation; new-canvas paper/custom size is discussed, existing-sheet size/furniture is locked. Do not re-ask settled details.
- **DATA ROLE**: user/local river/wadi/depression geometry and DEM guide cartoon drawing; prefer existing data and avoid unnecessary downloads. Georeferencing is conditional, not the user's universal goal.
- **SCIENCE**: dry/moist/seasonal wadi logic and an actually browsable directory of scientific glossaries, atlases and observation sources; no claim of permanent connections.
- **LIMITS**: source-page access and guidance validation are separate from actual image generation or native GIS processing.

## v0.5.1 — user correction: products and bilingual copies (2026-11-08)
- **SUPERSEDES 0.5.0 INTERPRETATION**: the user explains that these are products made using the skill, not constraints, compulsory style masters, or a closed list of subjects.
- **USER REQUIREMENT**: keep original Environments filenames Arabic; English-named image copies belong inside the skill. Preserve exact original names, image bytes and dimensions.
- **IMPLEMENTED DIRECTION**: product examples are optional aids; no matching subject or reference-count requirement. The current request defines content and composition.
- **PROVENANCE**: generated using this skill is a user statement, not a metadata-derived or independently audited model history.


## v0.5.0 — user-selected environment image library (2026-11-08)
- **USER-APPROVED STYLE**: replace the initial four candidates with all 20 illustrations supplied in Environments; translate filenames into English.
- **OBSERVED**: crisp modeled ridges/strata, luminous differentiated environment colors, linked surface/subsurface views, readable transitions and human service networks; a separate flat map demonstrates map-scale treatment.
- **IMPLEMENTED LEARNING**: topic-based anchor selection, per-image cues/limits, natural-vs-human focus, preserved reference aspect ratios, and no automatic transfer of labels, arrows, magma or complete multi-biome collections.
- **PROVENANCE**: 19 images inspected directly; the large world map through a scaled full-sheet preview. Source hashes/dimensions are cataloged; scientific content and fine-scale map accuracy were not certified.
- **PRESERVATION**: source image bytes retained through renaming/copying; previous examples archived outside the active library.

## v0.4.0 — reusable uploaded-map workflow (2026-11-08)
- **USER-REQUESTED DIRECTION**: update this skill with reusable cartography and image-editing experience; leave the world-map artwork for a later task.
- **IMPLEMENTED**: distinguish authoritative base map from style anchor; preserve source view/projection, canvas and independent panel scopes; retain existing labels while adding none by default.
- **IMPLEMENTED**: scale-aware environments, internal overlay masks, registration, lossless export/readback and a read-only protected-pixel verification helper.
- **SCOPE**: local historical work was inspected to extract general rules, not copied as a fixed world-map recipe; no historical task approvals or map assets are bundled as new masters.
- **REQUIRES VISUAL FORWARD TESTING**: actual generative map edits with these instructions. Automated helper/package checks do not establish image-model fidelity or scientific correctness.

## v0.1.0 — baseline (2026-11-02)
- Existing image dimensions/locks and no-label preference.
- Clean stylized scientific illustration over photorealism.
- Plausible land/sea, road/wadi, aquifer and geology connections.

## v0.2.0 — rules consolidated from later user feedback (2026-11-07)
- **APPROVED DIRECTION / user requirement**: house cartoon-like stylized scientific panorama is the dominant visual target. GIS data is secondary and must not make outputs photo-realistic.
- **APPROVED DIRECTION / user requirement**: do not require precise elevation for educational panels; local coarse global GEBCO is a suitable optional scaffold for smoother general relief; use user-supplied file/local high-resolution DEM when appropriate.
- **APPROVED DIRECTION / user requirement**: past generated images should be used as practical style and correction references, not literally duplicated subject matter; no names or labels by default.
- **APPROVED DIRECTION / user requirement**: science lookup for unfamiliar phenomena, source/process/shape/adjacency, not just a list of names.
- **REQUIRES TESTING**: candidate style images bundled as references, to be elevated/replaced after user expressly approves exact masters.
- **REQUIRES TESTING**: future actual image editor's ability to preserve unmarked pixels and dimensions; tool quality may vary.

Do not add a hard global rule merely because an exploratory generated example contained a specific volcano, storm, reef, pipeline or mountain.
