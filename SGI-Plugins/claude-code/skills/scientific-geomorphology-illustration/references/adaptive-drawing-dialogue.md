# Adaptive drawing dialogue and environment planning

Use with `intake-and-four-modes.md`. Resolve missing choices that materially affect the requested drawing, reusing explicit answers and inherited image settings. Offer concise bundled options, accept natural language or delegated choices, and continue useful inspection/research while awaiting required answers. Documentation-only work needs no image questionnaire.

## Interactive choice flow

For a new scene with choices still open, carry the settled requirements into the brief. Ask about the next choice only when it affects the drawing. Use the visual guide when it helps the user understand an option and keep the scene in the conversation.

1. **Scene and sources:** identify phenomenon, scientific purpose, real or conceptual area, and any supplied map, image or GIS data. Inspect supplied references and locks before proposing changes. Ask about local data only when location accuracy matters.
2. **Composition and camera:** ask for target/view/framing only if they affect the requested depiction. In the active designer, show horizontal distance from the feature and height above the ground beneath the camera together. Let the user rotate the sightline and set the cone width and forward range separately. Show the effective tilt and carry these choices to the drawing brief. If only conversation is available, offer close/middle/far, near the ground/elevated, side of approach, and looking at the feature or a user-specified tilt where those choices matter. Use numeric units only when the user supplies them or the scene has a valid scale. Sections and plan views use their own geometry.
3. **Style:** use `references/styles/registry.json` as the source of truth. Present the existing profile names and real example images when display is supported. Choosing Adjustable Realism or an unqualified realistic request exposes the cataloged 10–100% examples (60% starting point); a specified level needs no repeat question. Show missing-image status honestly.
4. **Representation and output:** keep panorama, plan, section and other supported representation choices separate from style. Resolve dimensions and any required labels, colors or deliverable format. Do not claim the prototype preview is a final illustration.
5. **Review and execute:** give a compact brief with user choices, inferred values and unknowns. For a complete authorized request, proceed without another approval ritual. If the user is still adjusting the scene, wait for the next choice rather than generating the final image.

The [island camera guide](interactive-workflow.md) illustrates how position, height, tilt, field of view and range change framing. Record the user's selections in the conversation and apply them to their actual subject.

## Establish the drawing brief

| Decision | What to establish |
|---|---|
| Subject | One phenomenon, an environment with several linked processes, a real location or a conceptual scene; what the image should explain |
| Extent | Close feature study, regional panorama or bounded map; required elements versus optional context |
| Output | Intended use and viewing size; final width × height, orientation, screen or print and print density if needed; renderer feasibility |
| Presentation | Plan, section, elevation, eye-level or 3D-looking scene; camera/framing and required visible diagnostics |
| Style | SGI Hybrid by default. Panoramic Atlas, Classic Cartoon, Japanese Anime and other catalog options. Adjustable Realism supports 10–100% with 60% as its default. |
| Color | Material-based natural palette, vivid atlas colors, subdued/limited colors or a supplied palette; inherited/locked map colors |
| Detail | Low, balanced or high detail, where the detail matters, minimum readable features at final viewing size |
| State | Season, wet/dry conditions, ordinary or event state and relevant geological/ecological setting |

Ask for the missing consequential fields together, in the user's language. For example: «المشهد لظاهرة واحدة ولا بانوراما لبيئة كاملة؟ إيه المقاس والاستخدام؟ وتفضّل الهجين، البانورامي، الكرتون، الأنمي، ولا الرياليستيك؟ والتفاصيل مركّزة فين؟» Omit questions already answered. A chosen style does not silently choose the camera, aspect ratio, colors or GIS requirements.

For a very wide scene, set a detail budget: primary diagnostic features receive the clearest edges and material cues, secondary systems establish relationships, and distant context stays quieter. More pixels and higher realism do not guarantee readable small features. If requested details cannot coexist legibly at the chosen size, offer an overview plus enlargements or a larger agreed canvas; preserve a single unified scene when that is what the user wants.

## When the user asks for a whole environment or “everything”

Use `environment-catalog.md` as a non-exhaustive menu. Research the requested environment and relevant place through available web/scientific tools, then identify its characteristic landforms, formative processes, materials, water/sediment pathways, ecosystems and relevant human uses. Check `phenomenon-research.md`, phenomenon cards and `scientific-sources.md` first for useful entry points. Open sources actually used and record the specific claim each supports.

Organize a coherent plausible subset into primary, supporting and optional features. “Everything” does not establish that all catalog features coexist at one time or place. Distinguish compatible neighborhoods from alternatives, chronological stages and incompatible settings. Summarize material conflicts or omissions in the proposed composition rather than silently inserting impossible combinations. If the user wants an explicitly comparative or composite teaching panorama, establish its schematic transitions and communicate that outside the image.

Do not impose a fixed count of references or phenomena. Use enough evidence to resolve the actual uncertainty. If search is unavailable, state that limitation, use inspected local references and identify unresolved site-specific claims. Never invent web research or treat an example image as proof that its ecology or geology is correct.

## Adding a neighboring phenomenon

Before placement, check the affected connections, not just visual fit. Record the source/input, process, path, receiver, spatial footprint and time/state. Consider upstream/downstream drainage, sediment supply and deposition, erosion, topographic obstruction, groundwater/moisture, habitats and infrastructure access or crossings as relevant. These are possible effects to investigate, not inevitable outcomes.

Use `causal-spatial-reasoning.md` and `scene-logic-template.md` to record which existing elements must change and which remain protected. If a newly requested feature requires broader changes than the edit authorizes, explain that concrete conflict and resolve the affected scope. A style-only or camera-only request does not reopen environment design.

## Before rendering and on delivery

Give a compact summary of the resolved subject, key features and relationships, selected style/level, palette, detail priorities, presentation and dimensions. This is a working brief, not another approval ritual when the user already specified or delegated the choices. Resolve only material unknowns or incompatible requirements.

Inspect the actual image against that brief and the five quality gates. Report measured dimensions, visible diagnostics, scientific/placement uncertainty and material deviations. Link useful research and explain any conceptual generalization outside the artwork. Keep visual beauty, scientific correctness and literal geometric preservation as separate review outcomes.

See the [drawing dialogue](../agents/drawing-dialogue.md) for Quick, Guided and Expert behavior. A complete request goes directly to capability preflight. Collect unresolved material fields in one question. Carry settled answers and exact exclusions forward, and retain the user's words even when a shorter title is displayed. A research, critique or development request stays on its own path.
