# Composition, adjacency and edit scope

For an uploaded map, read `uploaded-map-workflow.md` first. Its source projection, viewpoint, canvas and panel layout remain authoritative. The panorama suggestions below apply only to a chosen 3D-looking panorama. Apply causal relationships at the map's level of generalization; keep cartographic linework/text hierarchy readable.

## Scene planning
Start with the route/intake in `intake-and-four-modes.md`. New images require a resolved 2D/3D-looking presentation, camera/framing, spatial scope and canvas size; existing maps keep their own sheet. A drainage connection can exist as a normally dry channel. Moisture, vegetation and flood state follow the environment and intended time, not a compulsory blue river/green corridor.
Draw a short causal-spatial graph for the scene BEFORE generating; route through `causal-spatial-reasoning.md` and `scene-logic-template.md`:
**origin/source → formative process → transport/interaction → sink/recipient or long-term result**.
Examples: mountain runoff → wadi → oasis basin → outlet/culvert if open; offshore intake → subsea pipeline → platform/manifold; shore → continental shelf → slope → rise → abyssal plain. Buildings, rail, road, power export, distribution centers and pipes must also have logical access/continuity. **Evaluate how adjacent phenomena interact** (fans coalesce or stay separate, a river intercepts deposition, vegetation responds to moisture/sediment, humans alter drainage). Do not paste features onto terrain without an environmental or functional relationship.

For a chosen 3D-looking panorama, use a three-distance composition: **foreground** (readable features), **middle** (linked processes), **background** (context and true scale). Do not put every item the same size or same viewing distance. Use the selected/delegated camera; do not choose a distant ~45° view without resolving intake. A wider frame must still stay inside a bounded geographic domain. Landscapes should flow, not feel like merged illustrations. A 2D illustration uses the agreed flat/plan/profile/sectional arrangement, clear grouping and relationships; do not impose this panorama camera. A supplied map keeps its existing geographic composition.

## Size and spacing
- Geomorphic forms need spatial room to be recognized: distinguish a narrow wadi from a broad fan, a ridge from surface waves, a submarine terrace from a shelf.
- Do not overcrowd an estuary with waves at the freshwater outlet or place large unrelated vortices directly next to each shore.
- Small features should not dominate a continental or world map; scale volcanoes, animal/human symbols, iceberg detail and wave heights to display purpose.
- Avoid repetitive parallel mountains making the sea floor look like surface waves. Use geologically varied orientation, fractured lineaments, broad plains and irregular subdued ridges.

## Camera and geometry
Read `camera-and-framing.md`: eye-level, elevated oblique and straight-down views are distinct. Close/medium/wide coverage is resolved separately from angle; numerical distance is optional. General open scenes may gain context with wider coverage, but a country/region/AOI never grows because the camera moves back.
For a chosen 3D-looking shoreline scene, user may want the viewpoint **over water aimed toward land**. Establish the relevant sea/land sides and camera in the same scene reference, then derive a coherent whole-scene view; do not rearrange features to balance left/right or preserve old screen positions. Use shore-to-sea only when selected or delegated; neither direction is an automatic fallback. Accept natural terrain occlusion, checking only explicitly required visible parts as mandatory. For 2D, use the agreed projection/profile/section; do not introduce a distant perspective camera.

## Edit masks and marked areas
- Capture `LOCK` and `EDIT/ADD/DELETE` as independent commands. User red/black circles, paths or numbered zones indicate instructions, not labels to copy into output.
- A marked region is a **maximum allowed modification boundary** unless the user explicitly enlarges that boundary. Permission to change camera distance or zoom out alone does not enlarge it. Do not exceed it while drawing a small harra or dust storm.
- When the user asks 'only add' and permits reframing, preserve every existing phenomenon. Wider framing may add geographic context only in an OPEN SCENE or inside a separately expanded authorized boundary. Reframing changes pixel positions; resolve that conflict if exact pixel preservation is also required. Zoom-out alone does not expand a geographic AOI or an edit boundary.
- If possible, preserve outside-region pixels using a mask/layered edit rather than full image regeneration. For small change, avoid global palette, sunlight, shoreline, typography and layout drift.

## Continuity tests
1. **Water**: where does it start, cross, enter, collect and exit? Do runoff streams and culverts connect?
2. **Infrastructure**: where does a cable/pipe begin and end? Does a marina have a navigable opening and access to vessels? Does a water treatment station connect to a realistic source/outlet?
3. **Geology**: if cutaway, are aquifer/rock/magma layers logical and aligned with the landform above?
4. **Ocean**: surface waves are at surface, underwater waves within water column, seabed relief on floor—each must remain visually distinct.
5. **Geography**: preserve true relationship on world map where explicitly requested; do not introduce invented coordinates.

## Human uses and siting
A building or facility has both a **reason to be there** and a **reason not to be placed at some nearby spots**. Check resource access, transport/utility connection, surrounding landform, plausible hazard exposure, and effect on drainage/ecosystems. A working scene should not put an industrial plant directly inside an active wadi, below an unstable cliff or on an overtopping shoreline by default. A user-requested disaster or historically hazardous site is a valid *intentional exception*. This is an illustrative plausibility check, not engineered site certification.
