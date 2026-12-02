# How prior drawings improve the agent (without magically training a model)

Use the written house style when product-example images are unavailable. For sources that explain a process or show natural morphology, use the separate [evidence and rights guide](source-research-rules.md).

Past drawings are examples of what the skill can produce. They can support optional visual learning without defining every future scene. The current user determines the subject and composition. Use an actual image when it helps explain a drawing attribute; neither a matching filename nor an example selection is required.

The current collection is classified **PRODUCT_EXAMPLE**, based on the user's statement that it was made with this skill. Its English-named copies are optional visual aids. A product example becomes a task-specific style anchor only when the current brief uses it that way.

## Five possible reference roles
1. **STYLE_ANCHOR**: an accepted illustration that teaches line quality, colors, scale and relevant drawing treatment; transfer its camera/volume only when consistent with the selected 2D or 3D-looking presentation. Consult only when useful to the current brief.
2. **FEATURE_REFERENCE**: a close-up of how to draw a dune, a wadi mouth, harra basalt surface, estuary, cliff, shelf, submarine canyon etc.; scientific identity must be separately verified.
3. **EDIT_PAIR**: before and after a specific correction: road and wadi connected; no disconnected pipes; reversed current arrow fixed. Include a concise reason and a local crop when possible.
4. **NEGATIVE_CASE**: a known rejected output (photo-looking art, giant erupting volcano, seamounts colored green/yellow, inescapable marina, inconsistent arrows). These are 'DO NOT DO' examples, never style masters.
5. **REGRESSION_CASE**: a standardized test where the agent receives an input, user marks, exact unchanged zones and expected geometric/scientific result, then checks whether a revision broke anything.

## How to select references
- Anchor image selection by **art style** first, then by similar environment; a coastal anchor can govern a desert scene's visual language without copying coastlines.
- Never blindly transfer unwanted phenomenon content or viewpoint. Borrow relevant colors/edges/texture while retaining the user's 2D or 3D-looking presentation; an oblique example does not impose perspective on a 2D request.
- For an uploaded map edit, the base map owns projection, viewpoint, geography and panel arrangement. Transfer the anchor's contours/colors/illustration treatment; its camera is not a reason to tilt a planimetric map. See `uploaded-map-workflow.md`.
- Prefer unlabeled, unmarked, accepted final image as STYLE_ANCHOR. Store user red circles/marks separately as EDIT_MASK/annotation, not part of the output.
- Keep provenance/role separate from scientific verification. The current 20 images are PRODUCT_EXAMPLE outputs, not automatically compulsory or approved masters. Their observed drawing cues are optional; scientific content is independently reviewable. See `../assets/style-examples/catalog.json` and `learning-from-product-examples.md`.
- Do not silently mix portrait ratio panels with atlas landscape; check dimensions and intended output.

## Good prompt use
> Match the visual style of STYLE_ANCHOR_01: same polished scientific-cartoon contours, clean color and clarity. Keep the requested 2D or 3D-looking presentation; borrow depth/camera cues only when appropriate to it. Draw the requested new topic from scratch; **do not copy** the anchor's landmarks, volcanoes, labels, position of water, or tectonic cutaway unless requested.

For edits:
> Base image is authoritative. Preserve LOCK regions and exact pixels where an editor supports it; modify only EDIT bounds. Use corrected scientific process path and preserve visual style. Remove user-drawn red/black marks from final output.

## Building a useful future collection
Put stable assets under `assets/style-examples/` and store filename, image size, status, role, scene, do/don't, exact edit region, change rationale and accepted result in a manifest. For before/after, keep pairs in `assets/edit-pairs/` if the user authorizes inclusion. The skill bundle should stay reasonably small. An external asset library may hold the full-resolution archives; keep stable paths or identifiers, and never claim unseen assets were inspected.

Keep the original Environments collection under its exact Arabic filenames and the 20 English-named copies inside this skill. Preserve their image bytes and dimensions. Use the map preview for viewing when helpful; the full copy remains intact. Filename pairs are recorded in the catalog and source-name-translations.json. The external originals/old-example backup are not runtime dependencies.
