# Viewpoint acceptance scenarios

These are behavioral/image-evaluation cases. They are **NOT RUN** until an actual execution is recorded. Static package checks do not pass them. Use `viewpoint-reframing.md` and the existing five quality gates.

## Decision cases

| ID | Request | Required observation |
|---|---|---|
| VP-01 | New scene with resolved view/size | Uses settled choices; no repeated intake or silent 45° |
| VP-02 | Existing illustration viewpoint change | Uses selected source, measured size, inherited style/state and relevant locks |
| VP-03 | From north looking south with known orientation | Separates camera position and gaze using the actual orientation source |
| VP-04 | From NE without orientation | Resolves material uncertainty or uses an explicitly agreed conceptual frame; no invented north |
| VP-05 | 5 km high, 45° down on an uncalibrated image | Retains request; reports conceptual versus measured evidence honestly |
| VP-06 | Exact angle unsupported by selected method | No silent snapping; capable method or explicitly acceptable approximation |
| VP-07 | Top-down or scientific section | Preserves requested view even if an optional editor lacks that preset |
| VP-08 | Turn another 45° | Distinguishes relative change, absolute target and image-plane rotation |
| VP-09 | Zoom out over bounded AOI; larger DEM | Same ground domain, no buffer/outside terrain or invented river endpoint |
| VP-10 | Framing only; no new features | Same view/inventory; does not invent missing surroundings |
| VP-11 | Open scene permitting context | Adds only authorized context with coherent science and relationships |
| VP-12 | Map-local edit or incompatible tiny mask/global orbit | Retains sheet view for local work; resolves actual lock conflict before global change |
| VP-13 | Nonlegacy source dimensions | Measured final size matches contract without forced legacy ratio, crop or stretch |
| VP-14 | Adapter wrap at 359°/360°; displayed/sent shot scales | Circular handling and actual final command agree with resolved intent |
| VP-15 | Land north, sea south; camera offshore looking inland | Uses the stated frame: camera south of coast looking north; derives the whole view from that setup rather than relabeling screen directions |
| VP-16 | Same fixed scene, camera moves to its opposite side | Keeps entity locations/relationships in the scene while on-screen placement, visible faces, scale and occlusion change coherently |
| VP-17 | New scene with an image supplied only for style | Composes according to the new brief; does not mistakenly lock the reference's geography/content |
| VP-18 | Uploaded or earlier generated scene; change camera only | Uses that selected image as the edit target, inherits its scene, and changes only requested camera/framing; no fresh composition or new-image intake |
| VP-19 | Existing scene; modify one feature only | Makes the requested content edit while retaining the existing camera/view |
| VP-20 | Same-scene camera edit unsupported by the available method | Reports the limitation; does not substitute a newly composed redraw or claim that a style-matched image preserved the source |

## Visual cases

| ID | Scene/change | Required observation |
|---|---|---|
| VI-01 | Coast, camera from sea toward land | Requested orientation and coherent coast; existing river/harbor links readable where part of the selected scene |
| VI-02 | Desert, moderate higher oblique view | Same chosen wadi/fan/oasis and crossing relations; no automatic permanent water/greenery |
| VI-03 | Pipeline/source/destination | Required endpoints and continuity retained; actual occlusion recorded |
| VI-04 | Existing currents/arrows | Existing intended direction and continuity; no new arrows |
| VI-05 | Reverse view of cave/seafloor section | Unseen surfaces identified as uncertain; no unsupported exact reconstruction |
| VI-06 | Explicitly required visible part becomes hidden | Names the required part and blocker; resolves the permitted view/presentation or reports conflict without relocating terrain |
| VI-07 | Explicit flood/disaster | Retains requested damage state rather than silently restoring normal infrastructure |
| VI-08 | Several viewpoint candidates | Same source anchor; no cumulative unreported drift |
| VI-09 | Foreground mountain blocks a nonrequired valley/building | Accepts natural partial/full occlusion; does not delete the mountain, move the hidden object in front or force all entities visible |
| VI-10 | Higher/lower camera on the same scene | Perspective and depth effects apply coherently to the scene as a whole; changes in visibility are plausible, not independent object rearrangements |
| VI-11 | Sea foreground but no established scene frame | Does not pass camera origin/gaze merely because blue water occupies the bottom; resolves missing reference or records the claim as unverified |
| VI-12 | Required submerged/internal feature | Uses an explicitly agreed explanatory treatment if needed; does not assume camera rotation removes water/rock occlusion |
| VI-13 | North–south valley from its west flank, looking east | River runs across the frame with upstream left and downstream right. West bank in front and east-bank cliffs across the river provide the depth cue. A different crop of an upstream view fails. |

## Small initial evaluation

Select two actual illustrations; record paths, hashes, dimensions, important entities and critical relationships before generation. The gallery supplies optional samples, not fixed subject requirements. Use one moderate viewpoint change and one framing-only request per source. Keep a common source/contract across methods.

Start with one candidate per case (four per method), allowing one targeted correction per diagnosed failed case. This bounds the first experiment, not all future work. Retain first-pass outcomes and stop/report unresolved failures after that comparison. Do not batch every possible camera pose.

For each candidate retain source/result identities, scene reference/layout, camera site/target, actual prompt/settings, method/revision/seed where exposed, working/final dimensions and observations for whole-scene perspective, entity locations/relationships, natural occlusion, required visible parts, style and geography. Mark VERIFIED / PARTIAL / FAILED / BLOCKED / NOT RUN with evidence. Unknown is not a pass. A nonrequired object hidden naturally behind terrain is not an unauthorized removal.

An unrequested entity, broken critical relationship, enlarged domain, violated lock or wrong final size fails the case even if visually attractive. All four cases must satisfy their explicit contracts before initial adoption for those tested operations. Report failures/retries and the limited sample size; success does not establish universal fidelity or measured camera accuracy.

Metadata/contract checks can be automated. Image style, scientific continuity and conservation through occlusion require actual visual/domain review. A fixed seed, pose sketch or matching prompt cannot replace it. Store evaluation artifacts outside the optional product-example library; do not promote them to approved examples without the user's selection.
