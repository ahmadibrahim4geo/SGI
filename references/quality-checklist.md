# Five-gate acceptance checklist — FAIL any gate and revise

Use `execution-protocol.md` to select observable criteria before rendering and record evidence for the actual delivered artifact. Apply all relevant checks below; a small edit can use a brief record. A checked box represents an observed check, never just a prompt instruction. Mark a failed check FAILED, a partly supported one PARTIAL, an unavailable check BLOCKED, and an unperformed one NOT RUN. Only VERIFIED criteria support full acceptance.

## A. Selected illustration profile (highest visual priority)
- [ ] Matches the selected scientific illustration profile, with the panoramic family as the house foundation. Simplification, contours and shadows follow the chosen profile. Scientific accuracy remains independent of realism; 100% remains deliberately illustrated unless photography was explicitly requested.
- [ ] New image: the requested 2D drawing or 3D-looking scene is followed; missing mode was resolved before rendering. Camera/view, relevant angle and framing were resolved with the user or explicitly delegated; no silent ~45°/distant default. Uploaded map: source projection/view and panel arrangement retained.
- [ ] Crisply drawn, clean contour lines and a controlled palette without gritty/noisy textures; flat/diagrammatic forms for 2D or smooth modeled volume for the selected 3D-looking scene.
- [ ] At the intended viewing size, the focus and critical boundaries read through hue and light–dark contrast. Saturation and highlights support the visual hierarchy while preserving material identity, scene state and any locked or inherited colors.
- [ ] In a relief-style comparison, check slope and recess legibility before comparing color accents. In a line-led drawing, verify that the important contours and dry pathways remain easy to follow.
- [ ] Terrain and underwater shapes are unmistakable; seafloor doesn't look like rhythmic surface waves; no randomly huge foreground features.
- [ ] The result follows the user's chosen subject and composition. Product examples are optional; if one was used, it was actually viewed and its unrelated content was not copied. No failure merely because no matching example exists.

- [ ] The selected style/profile and requested realism level were applied; unqualified realistic requests used the documented 60% starting profile. Palette, detail priorities and final viewing scale were resolved independently.
- [ ] For a style comparison, scene/camera/state remained fixed and adjacent results were visually reviewed. Availability of ten profiles was not treated as proof of evenly increasing realism. Upper-level ambiguity and exact-geometry limits remain explicit.

## B. User scope / preservation
- [ ] Operation was identified before input routing: NEW SCENE composes within its brief; CONTENT EDIT retains the existing view unless changed; CAMERA ONLY uses the selected existing image as the actual edit target and keeps the same scene. An upload/reference or full-frame generative method did not silently authorize a fresh composition.
- [ ] Missing subject/place/phenomenon questions were discussed before rendering. Relevant local data availability was asked only when not already known; no unnecessary download replaced a supplied file.
- [ ] New canvas: user-selected screen, print or custom format and exact pixel target recorded, with orientation and density for print. An example sets the size only by explicit request. Existing sheet: measured source dimensions and page furniture retained within the agreed scope.
- [ ] Active renderer/interface and size controls checked before generation; supported dimensions or verified limits disclosed if the request could not be used as stated. Any alternative matched the user's choice.
- [ ] Presentation is independent of input type: words alone can support 2D or 3D-looking drawing; GIS/DEM does not automatically select either. Still-picture versus editable-3D deliverable is clear.
- [ ] GIS guides are interpreted as feature paths/footprints/locations/relief for the cartoon drawing; a raw layer view/hillshade does not stand in for the requested image.
- [ ] OPEN SCENE versus BOUNDED AREA is recorded. New geography/features stay inside a specified country/region/AOI despite camera changes; larger DEM/layer coverage and zoom-out do not widen authorization. A geographic footprint and image edit mask are handled distinctly.
- [ ] Rivers/valleys reaching an area boundary are not falsely terminated by invented sources, mouths or lakes. Existing outside content remains protected.
- [ ] Exact final pixel dimensions measured, when requested; no crop/stretch and no false literal 4K claim.
- [ ] Changes stay within authorized drawing boundaries; permission to zoom out alone does not enlarge them. No previous phenomena deleted.
- [ ] Locked background, palette, atlas labels, frame, grid or inset preserved where requested.
- [ ] User-drawn red/black markings omitted from clean output; old labels not added when unlabeled.
- [ ] Only requested arrows, captions, entities and activities; no nonsensical new volcanoes, ships, infrastructure.
- [ ] For a map, each main/inset panel has an explicit edit/lock scope; internal labels, fine linework and small islands were considered separately from broad fill regions.
- [ ] When pixel-exact map preservation is required, the actual delivered lossless file was checked against the source using a visually reviewed full-size authorization mask (`../scripts/verify_map_preservation.py`). No unchanged-copy or all-white-mask shortcut.
- [ ] Requested DPI and profile handling checked independently from pixel count; JPEG convenience exports do not inherit a PNG's exact-pixel claim.
- [ ] For an explicit viewpoint edit, the selected base and measured size are recorded; reframing, camera movement and image-plane rotation are distinguished. Camera origin, gaze and material reference-frame uncertainty are resolved (`viewpoint-reframing.md`).
- [ ] Requested and actually sent settings remain distinct; no silent angle substitution, compass invention or claim of measured kilometres/pose from prompt values. A global view change does not bypass local pixel locks.
- [ ] Important entity locations, identities, state and relations are retained in the scene. All elements follow one coherent view/depth order. Expected natural occlusion is accepted; mountains/objects were not rearranged to keep everything on screen. Comparison candidates use the same chosen source.
- [ ] Directed views were planned and reviewed against a stated scene reference and camera site/gaze. Sea foreground or a changed composition alone is not accepted as direction evidence. Only explicitly required visible parts have mandatory facing/occluder/readability checks; any conflict was resolved without silently moving features. Hidden geometry remains unverified.

## C. Causal-spatial and human-functional logic (mandatory)
- [ ] Every **major** landform, ecosystem or activity has a plausible formative process, setting, and effect; no random catalog-object scattering.
- [ ] Visible water, sediment and resource networks show correct origin, path, crossing, and recipient / endpoint where these are part of the scene.
- [ ] Neighboring landforms interact conditionally and sensibly: merge, divide, erode, deposit, channel, shade, alter habitat or remain separate **as dictated by context**, never a rote rule.
- [ ] Road, culvert, bridge, port, pipeline, electrical cable and communication cable align and function in relation to natural processes and each other.
- [ ] Human structures show plausible resource access, transport/maintenance access and non-absurd site selection considering natural hazards; intentional flood/disaster portrayal is an exception.
- [ ] Scene distinguishes normal, seasonal/episodic, long-term and intentionally destructive events where relevant.
- [ ] The causal graph was sanity-checked using `references/causal-spatial-reasoning.md`, and changes remain inside authorized edit scope.

## D. Process and science
- [ ] For an atlas case, inspect the feature that distinguishes it on the delivered picture: dune tips and nose in the chosen wind frame, the channel crossing at its distance along A–B, or the old bend and both plugs at the isolated-lake stage. Mark an obscured diagnostic as uncertain.
- [ ] Material new, uncertain or site-specific drawing decisions identify the actual evidence and the part it supports (process, observed shape/state or regional placement). Conceptual geometry, false color and acquisition limits are accounted for where relevant.
- [ ] Wadi water/vegetation state follows setting/time, not an automatic blue/green channel rule.
- [ ] Unfamiliar or location-specific features were checked through actually consulted sources; any numeric crust/section dimensions retain their context, units and distinction from DEM relief.
- [ ] Depicted concept identified correctly; basic morphology matches credible references where needed.
- [ ] Landforms, hydrology, human routes and conduits obey plausible topology and slope.
- [ ] Coastal shelf/slope/deep floor and water-surface processes clearly distinct.
- [ ] Appropriate ecological/geological environment; correct small-scale relationships and relative sizes.
- [ ] Currents (if shown) have continuous flow and consistent arrow direction; density/temperature colors not oversaturated in violation of user preference.
- [ ] Data-source resolution/coverage acknowledged if a DEM or georeferenced result is used; illustration not misrepresented as surveyed elevation.

## E. Delivery and agent learning
- [ ] Every binding request/lock has an applicable acceptance criterion and an observed result for the identified final artifact; material gaps are reported before any acceptance claim.
- [ ] Any repair was checked against its original failure and affected gates; results from an earlier candidate were not carried forward without checking the replacement.
- [ ] Metadata, protected-pixel, package/helper and actual visual/scientific evidence are distinguished. Unexecuted image cases remain NOT RUN even when package checks pass.
- [ ] Clearly identify what changed in text outside the image if explanation is helpful.
- [ ] Source/reference names actually inspected, not invented; provisional uncertainty noted honestly.
- [ ] If an artifact was saved, exact file path exists and correct package delivered.
- [ ] Add reusable improvement to learning log only when approved/corroborated; never overwrite latest user constraints with a stale image example.
