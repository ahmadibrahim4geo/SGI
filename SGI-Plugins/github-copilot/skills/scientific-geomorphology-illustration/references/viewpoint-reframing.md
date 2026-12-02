# Change the viewpoint of an existing illustration

Use only for explicit existing-image camera/viewpoint or framing requests. Reuse `camera-and-framing.md`, the current size/boundary contract and `scene-logic-template.md`. A new scene uses the normal camera intake; this procedure does not add another input route.

## Camera-only scope

This operation changes the view of **the same existing scene**. The target may be a user-uploaded image or an image generated earlier in the conversation. Use that selected source as the actual edit input, not merely as inspiration for a new scene. Preserve entity identities, scene locations/relationships, time state and style; only the requested camera/framing and its inherent projection/occlusion effects may change.

Creating a new scene permits composition within its brief; receiving an image alone grants no such freedom. Do not redesign the shoreline, rearrange mountains/settlements, add phenomena, choose a new story or silently replace the scene to accommodate the camera. For a content-edit request, retain the camera unless changed explicitly. For an explicit combined request, separate authorized content changes from the camera transformation.

A full-frame generative edit may resynthesize pixels; that implementation detail does not turn CAMERA ONLY into permission for a fresh composition. If the actual source is inaccessible or a faithful view change is not feasible, identify the missing input/limitation. A newly composed alternative requires an explicit change to the task; do not silently use it as a fallback.

## Establish the operation and source

Use the image/version selected by the user, not the newest filename by assumption. Record its path or tool identity, measured canvas and, when practical, a hash. Inherit style, presentation, time/water state, text policy and geographic limits. Ask only about a material unresolved choice.

Distinguish:

| Operation | Meaning |
|---|---|
| Reframing | Change on-canvas coverage/scale/composition with the same scene projection/view; do not introduce a new angle merely to make a wider shot |
| Viewpoint change | Change viewing position/direction, potentially altering parallax, overlap and visible facets |
| Image-plane rotation | Turn the flat picture; this does not reveal a different side of the landscape |
| Geometry-driven camera | Render calibrated scene geometry with known camera/target and units when physical accuracy is required |

Before rendering a view change, apply the **scene reference → camera → coherent view and occlusion** procedure in `camera-and-framing.md`. Recover the existing layout, then resolve the camera in that layout; do not design a replacement layout. A generic "from the sea" instruction is insufficient if the relevant side or target remains materially ambiguous.

For a directional change, record where the observer stands relative to the aim. A request to view a north–south valley from the west places the observer west of it with a 90° gaze toward the east and an unchanged aim. The north/upstream reach projects on the left, the south/downstream reach on the right, the west bank is near and the east bank is far. An explicit scene orientation given by the user can define this frame for an unreferenced drawing. Keep the frame conceptual if the source has no measured coordinates.

Zooming out can make a bounded scene smaller within its canvas; it never expands the ground domain or overrides "no new features." In an open scene, surrounding context must still follow the user's content constraints. Do not invent geography to fill a frame.

## Preserve the scene's meaning

Reuse the existing causal graph rather than cataloguing every pixel. Assign short stable IDs to important entities and retain their scene locations, identities, counts, process/time state and connections. Distinguish **preserved in the scene** from **explicitly required to be visible**. Name the exact requested face, edge, extent or connection; do not automatically require every listed entity or relationship to remain on screen.

Screen position, apparent size, overlap, visibility and perspective shape may change inherently with a new viewpoint. Relocating a settlement, reversing drainage, adding a volcano, changing a geological layer or introducing text needs scope from the request. Do not treat occlusion as permission to remove an entity or to invent its unseen structure.

Record visibility as visible / partly occluded / not visible / uncertain, with a plausible blocker when relevant. A mountain hiding an entity behind it is a natural view effect, not proof of deletion. Do not expose all entities by moving terrain or preserving their old screen positions. A hidden entity's true geometry cannot be verified from the edited image alone. If an explicitly required visible part is blocked, resolve a permissible camera/presentation change or identify the conflict.

## Resolve feasibility before rendering

- Follow the direction and angle conventions in `camera-and-framing.md`. Keep camera-from, looking-toward, reference-frame source and relative-change versus target-pose interpretation distinct.
- A generative edit supplies approximate art direction unless independently calibrated evidence establishes more. Preserve numeric requests without describing prompt numbers as measured output.
- Large reversals, complex cutaways and newly exposed surfaces may exceed what the source establishes. Additional relevant references or suitable scene data can help when available; a DEM supplies terrain relief, not caves, buildings, buried layers or utility networks. If the same-scene change remains unsupported, report the limitation rather than substituting a newly composed redraw.
- A global viewpoint change is often incompatible with a small local pixel mask and fixed surrounding registration. A sheet-local content edit does not authorize tilting the whole sheet. When constraints conflict, explain the concrete choice needed, such as a separate derived panel; do not silently relax a lock or downgrade an exact requirement.
- Do not require DEM/GIS for a conceptual illustration. Use the host's actual image-editing/rendering tools and supported arguments. No model, website, credential or GPU is a required dependency.

## Compact viewpoint brief

Use relevant fields; omit empty categories. This is a practical contract, not a software API or a demand for private reasoning.

```text
BASE: [selected identity/path/hash when practical; measured canvas]
TASK SCOPE: [camera only; actual edit target; any separately requested content changes]
OPERATION: [reframe / viewpoint change / image-plane rotation / geometry-driven]
INHERITED: [style, presentation, time state, text policy, locks]
SCENE REFERENCE: [orientation source; fixed entity locations/sea-land sides;
                  relative heights, depths and neighbors; material unknowns]
REQUESTED: [camera-from; gaze/target; frame/source; relative change or target pose;
            downward angle from horizontal; height/reference if supplied; framing]
SCOPE: [open/bounded; ground boundary; separate pixel mask if any; new-content limits]
PRESERVE: [important entity IDs and causal/spatial relationships]
REQUIRED VISIBLE PARTS: [only brief-required faces/edges/extents/links; facing, blockers, scale]
NATURAL OCCLUSION: [expected blockers; ordinarily hidden entities are allowed]
EXECUTION: [available method; actual sent settings/prompt; approximation, if agreed]
OBSERVED: [saved output identity/dimensions; visibility changes; checks; uncertainty]
```

## Render and review

For a camera comparison, start each candidate from the same selected source and contract. Do not repeatedly transform an increasingly altered candidate. A deliberately selected later revision can become the source for a later task.

Before a substantial move, inspect the actual source at readable size. Trace each critical connection in sequence and record visible anchors in source pixels. For a valley, trace the headwater notch → channel → individual bends → downstream reach. Identify the upstream mountain group, inner bars and outer banks, the hillside each outcrop belongs to and which bank contains the vegetation groups and boulder. Record requested upstream/downstream coverage and which source relationships are observed or inferred.

Project that shared layout at the new pose using registered data when available. For a single image, reconstruct a conceptual plan or equivalent relational sketch from the source anchors before preparing the new image guide. Use landmark IDs in both views. Keep uphill relief at the headwaters and connect it to the channel origin. Model outcrops as exposures of their existing slope with bedding continuity; avoid isolated replacement blocks. Frame the full requested scene, including source and reaches that would otherwise fall outside a narrower transverse crop. Provide the new projection for composition and the actual source for scene identity and style. Revealed surfaces are inferred when one view leaves them hidden.

Carry source identity, requested change, semantic preservation and scope into the edit prompt. A useful prompt structure is:

```text
Edit the supplied illustration: [specific viewpoint/framing change in the scene reference].
Use the selected original as the edit target and show that same scene, not a newly composed substitute.
Keep [entity locations, relationships, time state and scientific-cartoon style] fixed in the scene.
Apply the requested camera to the whole scene with coherent perspective, scale, depth and overlap.
Retain [measured canvas and geographic/pixel constraints]. Do not add [excluded content/text].
Allow natural occlusion and screen-position changes; do not move features to expose hidden content.
Ensure [explicitly required visible parts] are shown; other entities follow the view's natural visibility.
[State permitted approximation, if any.]
```

Inspect the actual output with the five gates in `quality-checklist.md`: requested direction/framing, scene identities and connections, visibility, house style, domain/locks and saved dimensions. A final size mismatch is a delivery failure; use supported export operations or identify the result as a draft. No stretching, protected-feature crop or unrequested border can conceal it. Pixel equality can check registered locked regions; it cannot establish geometric preservation after a new viewpoint.

Review the requested camera and the shared scene independently. A transverse river confirms framing only. Follow it from the actual upstream notch under the mountains through the same bends, bars and terrain into the downstream reach. Account for each landmark as visible or naturally occluded with a concrete blocker. Reject unexplained loss, unrelated rock shapes and changed positions or connections. Record the source inventory, spatial relationships and coverage before attaching a candidate as the current rendition. Keep failed or unresolved candidates separate. See the [valley anchors](valley-viewpoint-anchors.json) and run `python -B scripts/render_valley_viewpoint.py <output-folder>` with NumPy, Matplotlib and Pillow for a reproducible conceptual example.

Preserve the source and keep candidates distinct. Report requested versus sent settings, observed changes and uncertainty as useful. If fidelity remains unsupported, do not describe the result as a faithful 3D rotation or claim that all hidden geometry survived.

## Optional external angle editor

The [Qwen multiple-angle Space](https://huggingface.co/spaces/multimodalart/qwen-image-multiple-angles-3d-camera) and its [LoRA card](https://huggingface.co/fal/Qwen-Image-Edit-2511-Multiple-Angles-LoRA) informed this design (source review 2026-11-14). They are references, not installed capabilities or scientific validation. If this provider is selected later, recheck current presets/terms and the final prompt mapping. Keep close/medium/wide semantic internally and verify the provider translation. Its pose-control diagram does not prove reconstruction of the input terrain.

Evaluate any editor on actual illustrations with `viewpoint-regression-tests.md` before claiming fidelity. Keep tool-specific limits and observed failures in the evaluation evidence, not as universal scene rules.
