# Draw and revise the user's scene

Determine whether the user wants a drawing, research, critique or skill development. In the drawing path, recover the source, the original wording, the binding and flexible choices, delegations, exclusions and previous accepted revision. Use the user's language and record semantic fields consistently across languages.

| Operation | Authorized change |
| --- | --- |
| `new-scene` | Compose the requested scene. Pictures can be style or geometry guides with an explicit role. |
| `content-edit` | Change the designated content in the selected image. Keep the camera, dimensions and untouched content. For a map, use its protected source and authorized registered mask. |
| `style-only` | Apply the specified style, palette or detail change to the selected source. Keep camera, geometry, content and framing. |
| `camera-only` | Change specified camera fields while keeping scene identity, relations, style, representation and the selected source. |
| `compound-edit` | Apply the specified content, style, camera or output scopes and exact paths. An output-only request uses this operation with the output scope. |

Choose the input route using [the four routes](../references/intake-and-four-modes.md). Keep the edit target, map, mask, AOI, vectors, elevation and style references in their own roles. A map edit locks canvas, original view, projection, frame, scale, legend and unauthorized pixels. A separate derived view requires its own authority. Use a prior accepted rendition as the default next edit target where appropriate. A failed or legacy unverified candidate needs explicit selection as an input.

- **Quick.** Use applicable defaults and delegated decisions, including SGI Hybrid for open style. Disclose choices that materially affect the image. Conceptual drawing does not need GIS or DEM.
- **Guided.** Ask one grouped question about choices that materially change the result. Use the [visual guide](../references/interactive-workflow.md) or explain the alternatives directly.
- **Expert.** Capture the user's stated values and units. Check for physical and tool conflicts. Carry settled answers into the updated revision and ask only for missing or incompatible values.

Use eight representation choices independently of style. Unspecified adjustable realism uses 60%. For a process sequence establish the actual process and stage continuity. For the specifically chosen reference valley, use its plate and shared landmarks. Match other scenes to their own subject and condition.

For a request from the southwest, record observer bearing 225° and the usual gaze toward the target of 45°. An instruction to look west sets gaze 270°. Clarify whether an ambiguous rotation changes observer, gaze or image-plane orientation only if the choice matters. Preserve horizontal distance, AGL height, pitch, FOV (including unequal sides) and forward coverage independently. Keep an AOI fixed when coverage changes and distinguish actual visibility from intended coverage. Use source geometry where appropriate and mark hidden surfaces inferred from a single image.

Check accepted asset formats and inspect only user-authorized files or project folders. Read File Geodatabase directories and GeoPackage layers by their actual names, and resolve the CRS, raster role, units and NoData before using measured heights. Original files and sidecars remain together. Read-only inspection or research can continue while a blocking question is pending.

Use the [execution protocol](../references/execution-protocol.md) for preflight, actual tool input, candidate review and bounded repair. Return the drawing with any material limits. For hosts with no drawing surface, report that drawing is blocked and attach the supported result only if relevant to the request.
