# Continuation guide for the second development agent

## v0.9.0 style and adaptive intake entry points

Read `adaptive-drawing-dialogue.md`, `illustration-style-system.md` and `styles/registry.json` for the approved panoramic foundation, hybrid, classic cartoon, Japanese anime and realism profiles. Ask only unresolved consequential questions about the phenomenon/environment, dimensions, presentation/view, palette and detail priorities. The unqualified realistic default is 60%; explicit levels take priority. The existing panoramic family remains the house foundation. Whole-environment requests require evidence-based selection and neighbor-effect checks; maps retain their separate GIS/preservation contract.

The main index presents fourteen additional ChatGPT style models beside the original 28-work environment/trial gallery. Compact style images are bundled in the skill/plugin. The earlier twelve-model trial has partial upper-level calibration, partial exact geometry and modest anime separation. The hybrid has been reviewed on one valley. Do not turn documentation integration into a claim that these scientific or visual limits were solved.

## Extension philosophy
This skill is a **router + small focused scientific/visual references**, not a monolithic prompt and not a stand-alone generator. Keep `SKILL.md` compact and route to topic-specific references. External agents can add new phenomenon cards, automated tests, data-provider workflows, graphic pipelines and user-approved examples without rewriting style constraints.

## Stable non-negotiables
1. The **house scientific-cartoon style** is the top visual acceptance criterion; extra data, shading and detail should serve the style rather than dominate it.
2. Conceptual educational scenes usually do not require precision DEMs. Locally available GEBCO is a reasonable broad smooth geometry scaffold. User-specified DEM, 30 m data, 3D mesh or own file can be used when requested; GIS/DEM never mandatory just to draw.
3. Original dimensions, no-label preferences and region locks are respected. Any zoom-out must preserve all original phenomena and final canvas aspect ratio.
4. Source facts vs schematic artistic generalizations are distinct. Validate unfamiliar phenomena before depiction.
5. **Causal-spatial reasoning is mandatory:** the agent must check causes, path/receivers, adjacent landform interactions, ecological effects, human use, service networks, and hazard-aware siting. Read `references/causal-spatial-reasoning.md`, use `references/scene-logic-template.md`, and keep the logic independent of example-specific nouns.
6. Intentional disasters are allowed; a default safety/planning heuristic must not overwrite the user's requested scenario.
7. Actual reference image files + descriptions must be accessible to image-capable agent; a textual conversation does not automatically train or update a model.
8. An uploaded map has its own view, projection and measured canvas. Preserve those with `uploaded-map-workflow.md` and `map-edit-contract-template.md`.

9. Resolve 2D drawing versus 3D-looking scene independently of the four input routes. If a new image's mode is unclear, ask before rendering; both can use description alone or optional data. Inherit existing-sheet view unless explicitly changed.

10. Resolve missing camera/view and framing for a new scene using `camera-and-framing.md`; no silent 45°/distant view. OPEN SCENE context may widen; a specified country/region/AOI remains fixed through all camera changes. Protect existing sheet view and outside-edit pixels.

11. For an explicitly requested existing-image viewpoint/framing change, use `viewpoint-reframing.md`. Preserve the selected source identity, actual dimensions, entity relationships and agreed scope. Distinguish origin/gaze, relative/target pose, reframing/orbit/image rotation, requested/sent settings and visible/unknown geometry. Resolve incompatible sheet or pixel locks rather than silently relaxing them.

12. Establish scene reference → camera site/target → whole-scene projection and natural occlusion using `camera-and-framing.md`. Preserve entity locations in the scene, not their old screen positions. A foreground mountain can hide nonrequired content; require visibility only for the parts the brief explicitly requires, resolving actual conflicts without moving terrain.

## v0.6.4 viewpoint extension

The new references extend existing camera and causal reasoning; they are instructions, not an installed editor, a provider adapter or proof of output fidelity. `viewpoint-regression-tests.md` defines the observed acceptance cases. Keep any run evidence outside product examples and distinguish instruction/package checks from live image evaluation. No provider or interactive controller is a required dependency.

## Suggested modules to add, without breaking baseline
- [Phenomenon cards](phenomena/README.md): extend the existing YAML cards and source registry when evidence supports a recurring drawing decision. Validate links and roles with `scripts/validate_scientific_registry.py`.
- `scripts/style_audit.py` or visual QA harness: compare output to user-selected anchors using structured human review, not a false automated 'scientifically accurate' score.
- `scripts/geodata_pipeline.py`: optional GEBCO/local raster ingest, reprojection, hillshade/mesh, coarsening, cutaway shading and visual export. Must include input metadata and fallback when GIS modules missing.
- `assets/edit-pairs/`: approved before/after crops with region masks, labels in metadata only.
- `tests/`: source-to-drawing workflow and edit-mask fidelity test cases.
- Causal-graph checks: extend `references/causal-regression-tests.md` with cross-domain scenarios (not fixed object placements), conditional interactions, site risks and direct/delayed effects. Focus on topology and functionality before stylistic polish.
- `assets/style-examples/`: curated approved anchors and manifest; avoid including hundreds of image files by default.

## Feature card addition checklist
Term and alternate language; shape; **causal inputs/process/results**; spatial neighbor graph; conditional interactions/risks; possible human uses and required inputs/outputs; palette; approximate relative scale; what NOT to draw; 1–3 real evidence sources if checked; whether data needed; one sample corrected depiction. Record CANDIDATE or APPROVED status.

## Input routes and intake
Use `intake-and-four-modes.md` for raster-only, raster + data guides, AOI/GIS-to-scene, and free-scene requests. Use `canvas-formats.md` to resolve the user's desired new canvas before checking the active model. Preserve actual sheet dimensions for edits. Prefer user/local layers and DEM, accepting none. Source access is described in `scientific-sources.md`; links do not establish persistent tool connections.

## Research vs drawing orchestration
1. Input → four-route selection, missing-requirement discussion, 2D/3D-looking presentation choice, size/lock contract and local-data availability.
2. Read written style guidance; optionally consult product examples when useful. A matching example or pictured topic is not required.
3. Phenomenon cards, source validation selectively.
4. Optional drawing-guide choice: relevant user/local vectors and DEM first / none / new data only for a remaining need.
5. Build cause/process/dependency graph and basic human site/network check (`causal-spatial-reasoning.md`); distinguish ordinary vs disaster state.
6. Layout spatial graph, resolved camera/angle/framing, fixed geographic limits where supplied, scale and aspect. For MAP, inventory panels and protected overlays, preserve the base geometry, and define/inspect a full-size authorization mask.
7. Image model or drawing pipeline prompt + negative constraints.
8. QA five gates including explicit causal/functional checks and revision request with local edit scope. For MAP, run the preservation helper and the map regression scenarios; do not equate pixel equality with geographic correctness.
9. User acceptance → concise confirmed lesson, version increment.

## Ask only for necessary user input
Do not ask for DEM when standard illustrative depiction can proceed. Ask only if an exact user-provided file or area-of-interest is essential and not already accessible, or if a real map needs location accuracy beyond generic sources. Do not fabricate environment-variable locations or claim access to unavailable connected apps.

## Scene contract continuity

Use the v2 request and its revision history as the recorded intent. Recover the original asset, current edit target, latest candidate, last accepted result and their evidence separately. A saved v1 rendition remains selectable as a legacy input with explicit authorization. The [conversation contract](interactive-workflow.md#conversation-contract) documents migration, revision operations and host capability limits.
