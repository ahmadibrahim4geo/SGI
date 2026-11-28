# Draw and revise the user's scene

Apply this flow to a new drawing, an image conversion, a map illustration or a viewpoint change. Keep the same scene ID and saved source bindings throughout a request. The user can resolve all choices and receive the result in conversation.

| User intent | Set the operation and source |
|---|---|
| Draw a described environment or process | Use `new-scene`. Capture the subject and details already settled. For a whole environment, consult `phenomenon-research.md` and verify the landforms and processes that materially affect the view. |
| Draw on an existing map | Use `protected-map`, the original map as `protected-map`, and a bounded scope. Inspect projection, extent, dimensions, scale and furniture. Review an edit mask against the base. Apply GIS guides within the permitted area and use the registered mask to compose and verify the result. Keep the original grid and CRS for georeferenced outputs. |
| Restyle a photograph, drawing or Google Earth screenshot | Use `style-only` with the actual `edit-image` target. Keep its view, framing, spatial relationships and dimensions. Apply the named style immediately when other material choices are settled. When style is open, offer options from the registry. |
| Change the viewpoint of the current drawing | Use `camera-only` with the current saved rendition. Preserve content, style and representation. Adjust observer position, aim, distance, height, tilt or field of view as requested. Use a registered elevation grid when one exists. For a single image, explain that newly revealed surfaces are estimated. For a protected sheet, confirm any scope change before creating a separate view. |

Record the subject, purpose, spatial scope, requested labels, canvas and source roles from the conversation. Ask only about unsettled choices that affect the drawing. Offer 2D drawing, panorama, plan, block, cutaway, process sequence, shaded relief and annotated panorama separately from style. Default to SGI Hybrid Illustration. When the user asks for a realistic style, honor the requested 10–100% level or use the balanced 60% level. Resolve screen presets to pixels and perform the existing renderer-size preflight.

Use the user's original chat attachments. Accept GeoTIFF, GeoJSON, zipped Shapefiles and GeoPackage when available. If the original is absent from the conversation, ask for that attachment only when necessary.

On a local agent such as Codex, inspect the project path, file or GIS folder the user designated. Keep original files and their sidecars together. Read a File Geodatabase as a `.gdb` directory and enumerate its feature classes. Read GeoPackage layers by their actual names. Use `scripts/import_scene_gis.py` with GDAL to inspect the authorized input and prepare small previews. Mark a GeoTIFF as the elevation guide only when its role is established and confirm missing units before using its heights. Keep boundaries, vector guides, elevation, artistic references and drawing targets in their distinct roles.

## Explain choices in the conversation

Keep intake, file handling and rendering in the conversation. Use [the guide](../references/interactive-workflow.md) when the user benefits from seeing an example. The HTML and the embeddable fragment illustrate the choices. The island compass, plan and approximate perspective teach the camera values. The examples are available as images or concise explanations when the host has no inline guide.

Ask about viewpoint when it affects the requested result. Interpret the observer’s side, gaze direction, horizontal distance to the aim, height above ground, tilt, field of view and forward range independently. State the interpretation in the user’s terms. Translate confirmed values into `camera_intent` in the shared scene brief. Island terrain, coordinates and demonstration values are teaching examples. The agent applies the user's confirmed preferences to the actual subject and its available geometry.

When the user explicitly chooses the reference valley, use that plate and its shared landmarks. Otherwise choose imagery suited to the requested scene. For a sequence, ask about the actual process and its stages when unclear. The oxbow plate is a teaching example for meander cutoff.

## Render and return to the scene

Resolve the render brief. Use the original bound image or map as the edit target, relevant guide data or a geometry preview as the composition guide, and the selected registry example and scene-appropriate SGI art as style references. Keep the reference's unrelated landforms out of the requested drawing. For a section, use the selected A–B line and the area's elevation or mark a conceptual plate as such. For an artistic preview, render the actual selected scene. The quick geometry view and catalog thumbnails serve as guides.

For a viewpoint change, apply [the visible viewpoint checks](../references/viewpoint-reframing.md). Study the actual source first. Recover the scene inventory, upstream-to-downstream order, bank attachments and required coverage, then project that layout from the new observer position. Recheck each connection and account for each landmark in the output before recording the rendition. A river spanning the frame can satisfy the camera direction while failing scene continuity if the upstream gorge disappears or outcrops become isolated blocks.

Run the dimensions, science, scene fidelity and applicable protected-map checks. Return the drawing in the conversation and record the measured rendition against its scene revision. Keep the full-resolution asset available for later edits. To change the view of a result, reopen that rendition as the current target in the agent’s scene.
