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
