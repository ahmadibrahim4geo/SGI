# Learning log

## 0.8.0 · English entry point and artwork provenance

The author confirmed that the original environment examples and dry-wadi passes were made with ChatGPT. The three cataloged meander milestones were made with Gemini. Record the platform in the catalog and use the same attribution in the gallery and preview dialog. The [artwork registry](artwork-provenance.json) covers the atlas plates and their computed construction guides.

The English HTML source provides the default view, including when JavaScript is disabled. Arabic is selected through the language toggle or an explicit Arabic URL. The plugin builder copies the current skill, references, atlas, scripts and brand assets into one self-contained payload. The [build plan](../plugin-system/README.md) records its native entry points and remaining host-installation checks.

## 0.7.1 · Dune orientation and finished atlas plates

The user selected the dune and wadi results as teaching examples. With north at the top and wind from the north, the initial barchan opened south correctly. The parabolic dune opened south as well. Vegetation on its arms made that error easy to miss. Specifying a southern nose and two northern arm tips corrected it. A new south-wind drawing with the panel order reversed retained the opposite openings. Compare the [failed detail](atlas/dune-error.webp), [corrected pair](atlas/dunes-north.webp) and [south-wind transfer](atlas/dunes-south.webp).

For the wadi example, trace the dry channel on both sides of the road opening. For a plan and section, compare the channel footprint on the cut with the profile low. For a cutoff sequence, inspect the neck in each frame and both plugs in the final frame. The [atlas](atlas/README.md) pairs the finished drawings with the construction evidence.

## v0.7.1-draft — SGI-SCI-02 causal & semi-realistic style trial (2026-11-25)
- **USER-OBSERVED VISUAL BENCHMARK**: Compared `reports/visual-evidence/meander-cutoff/meander-cutoff-candidate-01.jpg` through `candidate-04.jpg` against bundled Environments examples (`mountain-environment.webp`, `forest-environment.webp`, `savanna-grasslands-lakes-and-wetlands.webp`).
- **STYLE DISTINCTION LEARNED**: Calling the house style merely "clean cartoon" without explicit anti-comic constraints led initial renders (`01`–`03`) toward flat muted fills or heavy black cel-shaded ink borders. Directly studying and anchoring to the gallery's painted, volumetrically shaded style (`04`: sunlit rock strata, multi-toned foliage canopies, translucent depth gradients in water, soft volumetric clouds without thick black ink outlines, atmospheric distance haze) achieved the intended **semi-realistic yet stylized** Environments standard. Updated `references/visual-style.md` to record this distinction without promoting unapproved trial images into `assets/style-examples/`.
- **CAUSAL GEOMORPHOLOGY APPLIED**: Consulting `USGS_MEANDER`, `LIBRETEXTS_ALLUVIAL`, and `meander-cutoff.yaml` prior to `candidate-04` resolved helical outer-bank erosion (`cutbank` cliff + deep cobalt outer thalweg), concentric inner `point bar` scroll ridges with vegetation succession by deposit age, subtle natural levees + backswamp pockets, and dual-plugged still `oxbow lake` isolation inside curved meander-scroll scars. All `candidate-01`–`04` files measured `1264x848` (`1K` `3:2` preset) via `scripts/check_dimensions.py`.
- **TOOL LIMITATION RECORDED**: Probing `gemini-nano-banana-2.1`, `gemini-3.1-flash-lite-image`, and `gemini-3-pro-image` via `google-genai` Interactions API returned `HTTP 429` (`limit: 0 on Free Tier`). Built-in `image-generator` produced verified `1264x848` candidates with explicit model version undisclosed.

## v0.6.7 — execution evidence and scoped repair (2026-11-15)
- **USER-AUTHORIZED IMPLEMENTATION**: apply the reviewed proposal to adapt selected AEO v2.0 ideas to this skill's illustration workflow.
- **INSTRUCTION CHANGE**: scale execution records to task needs; define observable acceptance criteria, identify actual artifacts and evidence, diagnose scoped failures, recheck replacements, and bound repeated attempts.
- **INTEGRATION**: reuse the five quality gates and expand the existing session template rather than require a parallel planning-file system. No mandatory GitHub search, Blender, GIS data, additional approval ritual or scene redesign is introduced.
- **VERIFIED PACKAGE/HELPERS**: `scripts/validate_skill.py` passed for 20 product examples and one preview; `python -B -m unittest discover -s tests -v` passed all 27 tests; Skill Creator's `quick_validate.py` passed. Checks ran with the existing Python 3.13.7 interpreter (Pillow 11.3.0, PyYAML 6.0.2) after the default WindowsApps launcher proved unavailable. These results cover structure and helpers only.
- **EVIDENCE LIMIT**: this records an instruction change, not a user-approved image or an observed rendering improvement. Package/helper results and actual image acceptance remain separate; new visual trials are NOT RUN.

## v0.6.6 — operation is separate from input route (2026-11-14)
- **USER CLARIFICATION**: new-scene composition has design freedom within the brief; the viewpoint extension concerns changing the camera of an already existing scene, whether uploaded or generated earlier.
- **INSTRUCTION CHANGE**: identify NEW SCENE / CONTENT EDIT / CAMERA ONLY and image roles before choosing among the four input routes. Camera-only work uses the source as the actual edit target, preserves the same scene, and inherits settled choices instead of reopening content design.
- **LIMIT**: resynthesizing pixels is not permission to redesign the scene. If preservation cannot be achieved, report it; a fresh composition is a different task. No new image generation or visual acceptance is claimed by this instruction update.

## v0.6.5 — whole-scene viewpoint and natural occlusion (2026-11-14)
- **USER CLARIFICATION / APPROVED CORRECTION**: changing camera location/height/angle should change the view of the whole scene consistently while entities retain their scene locations. An element may naturally disappear behind a foreground mountain; forcing everything visible is wrong.
- **INSTRUCTION CHANGE**: establish the scene reference and spatial layout, locate/aim the camera in it, and assess coherent depth/occlusion. Scene positions and screen positions are distinct. Sea foreground alone cannot prove the requested viewpoint.
- **VISIBILITY**: only the specific parts explicitly required by the brief have mandatory visibility; assess their facing, blockers and readable scale. Resolve conflicts without silently rearranging terrain or inventing transparency.
- **EVIDENCE LIMIT**: source review confirms that the example editor turns controls into generative prompts; it does not establish a terrain visibility solver. Earlier images remain insufficient to prove the revised direction criteria. New rendering acceptance is NOT RUN in this instruction correction.

## v0.6.4 — explicit existing-image viewpoint changes (2026-11-14)
- **USER-AUTHORIZED IMPLEMENTATION**: implement the reviewed camera/viewpoint improvement plan v0.2 against the current skill.
- **INSTRUCTION CHANGE**: source identity, reframing versus orbit/image rotation, camera origin versus gaze, reference-frame source, relative versus target pose, requested versus sent settings and visibility observations now have a conditional procedure.
- **PRESERVATION**: reuse existing causal relationships and mark essential readable links; maintain measured size and geographic/pixel scope, resolving incompatible locks without silent relaxation. No new legacy size, mandatory DEM or provider dependency.
- **EVIDENCE LIMIT**: package checks and image trials have separate records. This log does not establish measured camera accuracy, universal editor fidelity or approval of new product examples. Consult the actual task evidence for performed and unperformed cases.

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

## v0.9.0 — panoramic foundation and style system (2026-11-26)

- **AUTHOR APPROVAL:** integrate panoramic, hybrid, classic cartoon, Japanese anime and realism profiles, all fourteen selected style examples, adaptive intake and environment-neighbor research in the skill and main showcase.
- **FOUNDATION:** existing panoramic environments supply material color, volume, fine edges and selective detail. World-map treatment remains governed by the separate map/GIS workflow.
- **DEFAULT DECISION:** an unqualified realistic request starts at the balanced 60% profile. This is an editorial choice, not a calibrated optimum. Explicit levels take priority.
- **OBSERVED / SELF_REVIEW:** lower realism steps were distinct; upper steps were close; revised 90% improved texture but 90→100 ordering remains uncertain. Anime separation was modest. Main river relationships remained visually coherent, while exact geometry preservation was partial.
- **HYBRID:** one generated valley retained the panoramic identity with selective naturalistic materials. Generalization to another environment remains untested. The earlier experiment retains actual prompts and unsuccessful attempts.
