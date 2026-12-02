# Changelog

## 0.15.0 — 2026-12-02

- Track the OpenAI plugin at the marketplace's declared path. Install it directly from the private GitHub repository with `.agents/plugins` and `SGI-Plugins` in a sparse checkout.
- Publish self-contained packages for OpenAI, Claude Code, Cursor, Antigravity, Gemini CLI, and GitHub Copilot and VS Code. Every package carries the same canonical skill, the offline gallery, the camera guide, scientific references, and tools.
- Derive the shared version from `SKILL.md`. Build and check the marketplace files, tracked package directories, and archives from the central builder. Verify a real sparse checkout in GitHub Actions and document installation and maintenance in English and Arabic.

- Made Arabic the default for the HTML showcase and refreshed its five operations and starter prompts. The GitHub README remains in English.

- Added the v2 drawing contract with five operations, explicit constraints and prohibitions, versioned scoped revisions and migration from prior sessions.
- Bound tool preflight and artifact acceptance to the selected source and exact candidate. File checks read actual dimensions, format, SHA-256, DPI and ICC metadata. Protected-map acceptance checks the registered mask against the saved result.
- Preserved explicit camera requests independently of the visual guide, and added an optional scientific scene graph plus deterministic regression cases.

## 0.14.0 — 2026-11-28

- Made conversation the drawing workflow. The HTML and conversation fragment are visual guides with an illustrative island camera.
- Synchronized the plan map, camera cone and approximate perspective or cutaway preview and added a plain-language example for the agent.
- Kept eight representations and gave each its own landform example. Retired the cross-section and exploded-view options.
- Added verified development requirements and a GitHub workflow for the tests and downloadable plugin builds. README files use English and the Arabic usage guide has its own page.

## 0.13.2 — 2026-11-28

- Applied every reference-valley representation to the original source plate. The original panorama shows the plate artwork and the same colors, river and landmarks carry into the other modes.
- Moved camera and output controls out of the gallery sidebar. The style and representation sections now use the full workspace width.

## 0.13.1 — 2026-11-28

- Added direct navigation to the compass and kept its settings accessible while comparing scientific representations.
- Opened Scene Studio on a teaching reconstruction of the reference valley. The representation cards and preview share its terrain and landmarks, or use the current scene’s own elevation grid.
- Matched the style and representation card grids and compacted the artistic preview panel.

## 0.13.0 — 2026-11-28

- Added ten illustrated representation cards to Scene Studio and the chat preview.
- Added GeoJSON, zipped Shapefile, GeoPackage and GeoTIFF input in Studio, with a local GDAL reader for native previews.
- Added project-folder and File Geodatabase intake for local agents. Source roles, layer names and preview metadata travel with the drawing request.

## 0.12.0 — 2026-11-27

- Replaced the demo's default terrain with an explorable miniature island. Twenty-six stops cover glacial, volcanic, karst, forest, dune, coastal, marine and weather features.
- Added separate terrain-detail, wave and weather controls, a wider preview, named stops within map-cone range and an aerial overview.
- Connected the same elevation surface to the nine scientific representations. Process examples now follow the target for six additional landform processes. Preserved older synthetic revisions and the user-elevation path.

## 0.11.0 — 2026-11-27

- Made source and edit locks the first decision in the agent flow. Lab settings remain preview preferences for another subject. Protected sheet and style-only handoffs preserve the supplied view and geometry.
- Added nine style profiles with generation instructions and authored previews. Added exploded view, shaded relief and annotated panorama while retaining the existing modes and examples.
- Improved the island seafloor, made the landscape layers observable in the previews, and aligned the map, preview and settings across viewport sizes.

## 0.10.0 — 2026-11-27

- Added an island lab from mountain peaks to bathymetry. Open six scientific representations from the main index, combine a supporting plan or section, and preview each with the current style family and realism setting.
- Packaged the conversation controls and the required agent dialogue. Supported conversation hosts can return the approved scene to the agent. Local and guide-based paths remain available across other hosts.

## 0.9.0 — 2026-11-26
- Integrated five illustration directions with Arabic/English aliases, ten descriptive realism levels and a balanced 60% default for unqualified realistic requests.
- Published fourteen additional ChatGPT style examples in the main bilingual showcase with filters, comparison selectors and accessible previews.
- Established the existing panoramas as the drawing foundation and documented the naturalistic hybrid, its actual prompts and known trial limitations.
- Extended adaptive intake for subject, dimensions, palette and detail priorities, whole-environment research and the effects of neighboring additions.
- Added agent metadata and bundled all compact style examples and instructions in the skill/plugin packages.

## 0.8.0 — 2026-11-26
- Made the HTML source and default showcase English while retaining the Arabic toggle and explicit Arabic URLs.
- Recorded the author's platform attribution for 25 ChatGPT gallery examples and three Gemini meander trials, and added image credits in cards and the gallery viewer. The artwork registry also identifies the atlas's generated plates and code-based construction guides.
- Expanded the drawing approach and valley-section explanation in the README and showcase.
- Added a reproducible plugin build with the current SGI brand, portable/Codex/Claude manifests, a Gemini CLI entry point, repository marketplace catalogs and standalone-skill export.

## 0.7.1 — 2026-11-26
- Recorded the dune orientation correction and the south-wind transfer in the skill. Added the illustrated valley section and the same-reach cutoff sequence alongside their construction guides.
- Published the finished teaching plates and the dry-wadi crossing detail in both READMEs and the bilingual showcase. The teaching plates also ship in the lightweight package.

## 0.7.0 — 2026-11-22
- Added an illustrated atlas for wind-relative dune geometry, registered terrain sections and the stages of an oxbow. Compact plates ship in both packages.
- Added parabolic-dune and meander-cutoff cards, a real-DEM section helper, an optional MeanderPy construction example and a focused terrain/hydrology handoff.
- Adopted the new `SGI` visual identity (`sgi-logo.png`, `sgi-banner.png`, icon set, and WebP web derivative), reworked `README.md` as an English-default repository introduction featuring the banner, logo, and drawing atlas preview, and upgraded the Arabic-default interactive showcase (`index.html`, `web/site.css`, `web/site.js`, `web/i18n.js`) with SGI brand tokens, light/dark color-scheme toggling, v0.7.0 atlas & 5-gate QA sections, top-layer dialog transitions, and modern accessibility/keyboard support.
- Integrated the 5-stage Dry Wadi, Alluvial Fan & Road Crossing experiment (`SGI-SCI-01`: baseline, crossing, localized wildflowers edit, tonal relief shading, and selective saturation) into `assets/style-examples/` and `assets/gallery/` (expanding the product-example catalog from 20 to 25 works) and added a dedicated `#experiment` case-study showcase plus `trial` gallery filter in `index.html`.
- Added 3 Gemini built-in `image-generator` visual-trial milestones for `SGI-SCI-02` Meander & Oxbow (`meander-cutoff-candidate-01`, `meander-cutoff-candidate-03`, `meander-cutoff-candidate-04`, `1264×848`, `3:2` `1K`; exact internal host model ID undisclosed, direct `gemini-nano-banana-2.1` API blocked at `Free Tier limit: 0`) into `assets/style-examples/`, `assets/gallery/`, `catalog.json`, `#experiment`, and `#gallery` (total `28` works), refined `references/visual-style.md` toward semi-realistic volumetric illustration without heavy black comic outlines, logged findings in `references/learning-log.md`, and unified English/Arabic naming across `README.md`, `README_AR.md`, `SKILL.md`, `index.html`, and `web/i18n.js`.

## 0.6.10 — 2026-11-21
- Added user-selected screen, print, and custom canvas formats. Clarified how to resolve 2K/4K labels, aspect ratio, paper orientation, and print density before checking the active model.
- Added a local conversion helper for named formats and custom physical dimensions. Product examples supply drawing guidance and set the canvas only on explicit request.

## 0.6.9 — 2026-11-21
- Added a model- and interface-specific size check before rendering. It reports documented native sizes or tool limits and requires consent before using a different canvas or renderer.
- Added an offline sizing catalog and checker, with OpenAI first when selection is delegated. The existing dimension checker now accepts a target size for a new image.

## 0.6.8 — 2026-11-21
- Clarified how linework and tonal modeling carry terrain form, with saturation evaluated separately and product examples used to learn drawing techniques.
- Added source-backed guidance for comparing development renders and applying relief shading to scene-specific material colors.
- Specified how to choose scene-specific colors, tune saturation and tonal contrast, and check the rendered palette. Product examples guide the technique while each scene follows its own brief.
- Added a scientific source registry with evidence roles, access states, media-level rights records and an offline structural check. Preserved the original 15 source entries.
- Added ten optional phenomenon cards, source-to-scene guidance and three offline scientific acceptance cases. The existing operations, visual style, map locks and presentation choices remain in the entrypoint.
- Added a text-only lightweight ZIP builder and explicit package profiles. Full validation checks original images, previews and gallery derivatives against recorded dimensions and hashes.
- Updated the bilingual showcase to display a readable notice when previews are missing. Documented the original and evidence-directed fan renders separately from code checks.

## 0.6.7 — 2026-11-15
- Adapted selected execution-sizing, acceptance-evidence and repair ideas from the user-supplied AEO v2.0 (`Skill Argon.md`) into a focused illustration reference, without importing its general tool requirements.
- Routed task-sized acceptance planning from the entrypoint, linked it to the existing five quality gates, and expanded the session template with artifact identities, evidence statuses, bounded repair and continuation notes.
- Kept operation, input route and presentation independent of execution effort; preserved same-scene camera scope and existing scientific/style/map contracts.
- Added the new reference and session template to package integrity/routing checks. Instruction/package validation does not certify rendering improvements; new visual trials are NOT RUN in this update.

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
