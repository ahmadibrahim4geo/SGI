# Camera, framing and fixed geographic limits

Use before rendering a new illustration or explicitly changing a supplied view. These choices are separate from 2D versus 3D-looking presentation, input route, paper orientation and output resolution.

## Resolve the missing view and framing
Use the user's existing answers first. For a new scene, ask unresolved view/angle and framing before rendering; do not silently choose the former 45° distant panorama. A user may delegate these choices; state the chosen view and coverage rather than seeking repeated approval.

| View | Meaning to establish |
|---|---|
| Eye-level / horizontal | The viewer stands facing the landscape; establish eye-level framing and visible foreground/context. A horizon is appropriate only to the chosen scene. |
| Elevated oblique | The camera is above the scene and looks down at an angle; ask the tilt or accept a light/moderate/steep description. |
| Straight-down / top view | Looking vertically down, not simply flying at an unspecified tilt. Retain the selected flat or modeled drawing treatment; do not insert an oblique horizon. |
| Scientific elevation, profile or section | An agreed diagram view, not necessarily a physical camera. Preserve this option rather than forcing every drawing into a panorama. |

**Angle convention in the brief:** downward from horizontal: **0° = horizontal**, **90° = straight-down**. Values such as 30°, 45° or 60° are options, never defaults. Height above ground, downward angle, and distance to the target are different quantities. Translate this convention to the actual renderer's axes/signs when relevant.

**Framing:** ask whether the user wants one feature close up, several connected features with surroundings, or a broad environmental overview. Accept close/medium/wide, a reference view, named limits or an approximate geographic coverage width. Exact height/distance in metres or kilometres is optional; clarify what a supplied distance measures if that affects the picture. Do not invent measured distance from words such as "far away."

Ask direction/target only when it changes what is visible (for example sea-to-land versus land-to-sea). Do not force focal length, FOV or heading terminology on the user.

## Direction, movement and requested versus achievable pose

- Record **camera origin** separately from **gaze/target**: "from north looking south" and "looking north" are different requests. "Offshore toward inland" is scene-relative and does not require inventing a compass bearing.
- Geographic bearings need a known orientation source. An image's top edge or a model's "front-right" preset does not establish north/east. Resolve material uncertainty; accept an explicitly delegated conceptual frame.
- "Turn another 45°" is a relative change; "view from the east" is a target in a reference frame. An in-plane image rotation is a separate operation. Do not silently translate one into another.
- Keep viewing angle, camera height, target distance, lens/FOV and framing distinct. An elevated view need not be wider. A height in kilometres needs its reference and calibrated scene geometry before it can be called measured.
- Preserve the requested values separately from supported/sent values. Do not silently snap an exact 45° or straight-down request to another angle. Use a capable method or resolve an acceptable approximation. No particular editor's discrete presets limit the skill's other views.
- For an adapter that quantizes azimuth, normalize modulo 360 and compare circular distances across 0°/360°. Verify the actual command sent, not only a controller's pose diagram or displayed value.

For an existing-image change, continue with `viewpoint-reframing.md`; ordinary local map edits retain the existing view without reopening camera intake.

## Scene reference → camera → coherent view and occlusion — required

For a directed new view or a viewpoint change, resolve these practical facts before rendering. A short textual layout or top-view sketch is sufficient for a conceptual scene; no compulsory GIS or reconstructed 3D model is implied.

Apply the operation boundary first: for NEW SCENE, compose the layout within the brief and binding guides; for CAMERA ONLY, recover/inherit the selected source's layout and keep it fixed while changing the view. For CONTENT EDIT, retain the view unless the user also changes it. Shared camera geometry does not make those operations interchangeable.

1. **Fix the scene reference.** Identify the relevant sea/land sides, target features, relative heights and depth/neighbor relationships. Record whether directions come from supplied geography, the user's stated layout or an explicitly agreed conceptual frame. Keep unknown geometry unknown; do not infer north from the canvas. For an existing scene, retain its established entity locations and relationships.
2. **Place and aim the camera in that reference.** Record its side/location, target/gaze, height and downward angle as relevant, with framing separate. Example only: if the user defines land north and sea south, an offshore camera south of that coast looking at inland features looks north. This example is not a universal coastal orientation.
3. **Apply the view to the whole scene.** Terrain, water, structures and vegetation share a coherent projection and depth order. The camera changes their on-screen placement, apparent size, visible faces and overlap; it does not rearrange their scene positions. Do not preserve old screen-left/right positions as geographic locks, translate objects independently, or assemble incompatible perspectives. Use screen coordinates only to identify a source feature when necessary, then describe its stable scene relationships.
4. **Accept natural occlusion.** A foreground mountain can partly or wholly hide a valley or building behind it. That is compatible with preservation; do not move, shrink, flatten or make the mountain transparent just to display everything. Assess the camera-to-feature sightline qualitatively when geometry is unavailable, and report uncertainty rather than claiming a computed visibility test.
5. **Check explicit visibility requirements.** If the brief requires a particular edge, face, entrance, extent or connection to be shown, name that part and assess its facing direction, occluders and readable scale. If it cannot be seen under the fixed camera constraints, explain the conflict and resolve an allowed camera/presentation change. Do not silently relocate the feature. A submerged/internal feature may require an explicitly agreed transparency or cutaway treatment; camera movement alone does not establish its visibility.

Review the result against the same scene reference and requested camera. Sea in the foreground, a shifted horizon or an attractive composition alone cannot verify camera location/direction or coherent scene projection. Ordinary, nonrequired elements may remain occluded. A scientific section keeps its stated explanatory projection; any combined surface/section treatment must be explicit and coherent.

## OPEN SCENE versus BOUNDED AREA — required
- **OPEN SCENE:** a freely composed general environment without a requested geographic limit. Wider framing may add plausible surrounding context consistent with the subject.
- **BOUNDED AREA:** the user specifies a country, region, mapped edit zone, or GIS study area as the extent to depict. That extent is a hard limit. Changing camera angle, height or distance never authorizes adding geography outside it.
- Establish the boundary from the supplied area/map or sufficiently clear named extent. If competing boundaries materially change the picture, resolve that ambiguity rather than silently using the largest extent. Mentioning a country as an environmental analogy does not automatically make the scene a whole-country map.
- For a bounded new scene, frame the authorized area. Pulling back can make it smaller within the canvas or change visible internal relationships; use neutral margins/background as needed, not invented neighboring terrain. Do not pad, buffer or enlarge the area to fill the image.
- Clip/select drawing guides to the actual domain as appropriate, retaining holes/excluded zones and multipart areas when applicable. A rectangular data extent may contain much land outside the AOI; a larger DEM or river layer does not enlarge authorization.
- A river/valley can continue beyond the boundary in nature. Show its visible part ending at the drawing limit; do not invent a lake, closed basin, source or mouth merely to finish the composition.
- A geographic AOI limits the **ground footprint** of features. Project it consistently into an oblique view; do not reuse an unprojected polygon as a screen mask. A supplied image edit boundary separately limits the **pixels** that may change. Respect both when both apply.
- Existing background outside a local edit area stays protected; do not erase it to make a new AOI crop. Expansion needs an explicit user instruction.

## Coverage is not distance alone
For a perspective view, distance and field of view together affect coverage. For an orthographic plan/axonometric view, coverage is set through extent/scale/zoom, not by moving the camera farther away. Ask the user about the desired visible area rather than imposing physical camera distance for a map-like view. These projection choices do not select 2D versus 3D-looking art.

Technical references checked 2026-11-08: [Three.js camera guide](https://threejs.org/manual/pages/cameras.html) (perspective field of view and orthographic framing) and [OrthographicCamera](https://threejs.org/docs/pages/OrthographicCamera.html) (distance-independent object size). They explain geometry; no Three.js installation or 3D export is required.

## Carry the contract into drawing and review
Record the selected presentation, view, angle when applicable, framing, boundary and any delegated choices in the compact drawing brief. Feed these into the rendering/edit prompt. Check the resulting view, coverage, protected outside areas and feature scale; requesting a numeric angle in a prompt is not proof of a calibrated camera.

## Intent, preview and assurance

Keep user settings in the request independently of preview limits. The island guide uses AGL 0–5000 m, distance and coverage 10–12000 m, tilt −45° to 90°, FOV sides 5° to 75° and terrain up to 17 km. If the request exceeds those bounds, retain it and identify the unrepresented guide fields. A prompt-based image uses approximate visual framing. Geometry-guided work can preserve an established block-in or DEM camera setup and still needs final comparison. Geometry-controlled work can substantiate measured projection within documented data and model limits. Keep camera-site ground height, AGL, absolute elevation and vertical datum distinct.

An observer southwest of the aim normally looks northeast, while an instruction to look southwest directly sets gaze. Keep a manually set vertical tilt distinct from a target's position within the image. A requested exact centered aim must be mathematically consistent with distance, height and tilt. Forward coverage measures intended framing. Terrain occlusion requires its own check.
