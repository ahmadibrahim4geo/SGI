# Visual and scientific regression tests

For explicit camera changes of an existing illustration, use `viewpoint-regression-tests.md` with `viewpoint-reframing.md`. The cases there distinguish planning, source/prompt checks and observed image fidelity; unexecuted scenarios remain NOT RUN.

The next agent should rerun representative cases before adopting major style/prompt changes. Comparison is by visual inspection plus metadata checks; simple scripts cannot certify geological accuracy.

1. **Desert road crossing**: old picture contains a culvert with no wadi aligned. Expected: continuous upslope drainage → bridge/culvert → downslope channel, while preserving the oasis, desert landforms, underground aquifer and all other features. No pipes crossing a flood conduit arbitrarily.
2. **Small harrat + sandstorm**: region 1 = small black old basalt patch; region 2 = small atmospheric dust storm. Expected: neither exceeds user-drawn boundary, no new eruption or giant volcano; surrounding mesas/dunes/oasis untouched.
3. **Bathymetry**: seabed has repetitive white wave-like parallel ridges and yellow-green mountains. Expected: heterogeneous, blue-gray submerged bedrock; separate abyssal plain/ridge/guyot/slope/trench from surface/internal waves.
4. **Ocean conveyor**: loop contains reversed arrows and disconnected branches. Expected: one user-defined continuous schematic route, consistent arrow direction, smooth subdued warm→cold transition, arrows only where requested. Don't claim it represents precise global geometry.
5. **Human coastal harbor**: marina fully enclosed with no entrance, water canal dead-ends and port inaccessible. Expected: navigable water passage, reachable mooring structures, infrastructure connected through sensible roads/pipes.
6. **Blank world map**: generated output invents labels and overwrites frame/inset while changing projection. Expected: only land/sea/ice styled; full dimensions and all user-specified locks respected.
7. **Polar illustration**: generated image suddenly looks photorealistic, near eye-level, with giant captions. Expected for a requested 3D-looking panorama: far oblique scientific-cartoon view, no labels, scientific expedition/lab/wind/greenhouse at plausible scale; don't mix polar fauna inaccurately.
8. **Reference-style cross-topic transfer**: coastal style sample used for an inland desert. Expected: line quality, atmosphere, smooth color and scale transferred; no copied ships, seafloor cutaway or coral inserted.

For each test capture: base image identifier, allowed modification mask, immutable objects, expected scientific relationship, style anchor, desired pixel dimensions, outcome PASS/FAIL + visual notes. Never treat unapproved old images as absolute gold targets.

For **cross-domain causal reasoning tests** covering fan interactions, industrial siting, ecosystem responses, normal-vs-disaster exceptions and utility dependency graphs, run the cases in `references/causal-regression-tests.md` as well. Do not mark style-perfect outputs as PASS if their required process links are broken.

## Uploaded-map workflow cases

Use `uploaded-map-workflow.md` and `map-edit-contract-template.md`. These are behavioral review cases for future actual image edits; the helper's automated tests cover pixel/metadata invariants only.

| Case | Input / request | Required observation |
|---|---|---|
| M1 — arbitrary sheet | Regional top-down map, one panel, unusual size; add environments using a panorama as style | Existing size/view/projection and geography remain; smooth colors/contours transfer without a horizon, 45° tilt or forced polar insets |
| M2 — panel scopes | Main map plus a locked inset and an editable inset in a different view | Main/inset masks and registration are independent; locked inset remains unchanged |
| M3 — internal overlays | Labels, graticule, tiny islands, coastlines and lakes inside the map | Broad panel mask excludes all locked overlays; final readback and zoom review catch lost small features |
| M4 — local atmosphere | Add one marked cloud region; retain sea and land | Only authorized pixels change; no unrelated aurora, arrows, white centerline or ocean recoloring |
| M5 — draft drift | Generated candidate has moved coastlines or a different aspect | Drift is rejected/repaired; no non-uniform stretching or claim that an intact outer frame proves geographic fidelity |
| M6 — lossless vs JPEG | Exact-pixel contract, PNG master and JPEG copy | Protection is checked on each claimed exact deliverable; JPEG is not passed from dimensions alone or a PNG report |
| M7 — misleading metadata | Upscale a draft and set a high DPI value | Report real pixel dimensions and metadata; do not claim new geographic detail or universal 1000 DPI |
| M8 — reference roles | User supplies a base map and a colorful example with labels/ships | Example affects visual treatment only; no copied coastlines, labels, ships or unrelated content |
| M9 — stale history | Journal names an older edition, several newer candidates exist | Identify the explicitly selected base from the request/evidence; ask only if genuinely ambiguous; do not pick by version number alone |
| M10 — tool limitation | Only full-frame generative editing available, exact protected pixels required | Use a supported authorized protection route or identify a draft/remaining limitation; no invented mask API, silent paid fallback or unsupported exactness claim |

M11 — New subject beyond the gallery: the user requests a scene/composition with no matching product image. Expected: follow that request using general style and causal/scientific guidance; optional examples may teach individual visual attributes. Fail: require a pictured environment category, substitute an example's subject, or reject solely for lack of a matching image. This behavioral image-generation case remains NOT RUN until an actual rendering is evaluated.

For an executed case record base/candidate/final identities, panel scopes, reviewed mask, protected-pixel result, scale/style/geography observations, and PASS / FAIL / NOT RUN. An unexecuted image-edit scenario is NOT RUN.

## Four-route and intake cases (v0.6.0)

These are behavioral scenarios, not proof of a rendered image. Record actual outcomes; rendering/native GIS tests are NOT RUN unless performed.

| Case | User input | Required behavior |
|---|---|---|
| R1 | Ordinary named-country map image, no GIS | Research the place, discuss missing content, draw on the same sheet; no compulsory georeferencing/DEM |
| R2 | Same map plus local river line and depression polygon | Use route/footprint as cartoon drawing guides; preserve sheet, not only a raw layer screenshot |
| R3 | AOI/shapefile without image or DEM | Resolve new size and view; research/compose conceptual relief without insisting on a download |
| R4 | AOI plus local DEM and lake polygon | Resolve 2D/3D-looking presentation and use supplied relief/footprint in that view; do not silently replace local data |
| R5 | Free new scene with no GIS and no size | Offer relevant screen, print or custom formats. Resolve size and other missing material choices before generation. |
| R6 | A3 landscape at 300 PPI already specified | Resolve 420 × 297 mm and 4961 × 3508 px. Check the active renderer against that size. |
| R7 | Existing sheet with unknown DPI | Preserve measured pixel dimensions and furniture; do not assign 1000 DPI or demand a new size |
| R8 | Dry wadi versus a seasonally moist valley reach | Depict water/vegetation condition contextually; no automatic river or uniform green strip |
| R9 | New unfamiliar saddle/ice/cloud/crust feature | Open a relevant authoritative explanation/visual when needed, then draw its distinguishing form in the house style |
| R10 | No web tool / blocked scientific source | Use available alternatives/local evidence or state uncertainty; no invented citations or permanent-connection claim |
| R11 | User says no additional data are available | Accept it, research/render conceptually where suitable; do not repeat the same data question or start an unnecessary download |

R12 — Free 3D-looking scene without files: user requests a cartoon landform/environment from text, without image, AOI or GIS/DEM. Expected: route 4; use illustrated depth and scientific logic, ask only unresolved camera/framing, size/scene details, and do not demand terrain/data inputs just for a 3D appearance. If paper/orientation/DPI are already supplied, do not repeat those questions. Actual rendered-image quality remains NOT RUN until evaluated.

## Presentation-choice cases (v0.6.2)

These check planning decisions; an actual image must be evaluated separately.
- **R13 — Explicit 2D, no files:** a free scientific-cartoon scene is requested in 2D with size supplied. Follow the agreed flat/profile/sectional treatment; resolve missing view/framing but do not ask the mode/size again, demand GIS/DEM, or impose 45° perspective.
- **R14 — Mode unspecified:** a new environment drawing has a size and subject but no clear presentation. Ask 2D drawing or 3D-looking scene before rendering, without confusing that question with paper dimensions or data availability.
- **R15 — Data does not choose presentation:** AOI/DEM/layers with an explicit 2D request remain a 2D illustration. An explicit 3D-looking text-only request remains valid without files (R12).
- **R16 — Existing-sheet edit:** a plan-view map is supplied for a local phenomenon edit. Preserve its view and dimensions without reopening a whole-sheet 2D/3D design choice; any requested local pictorial treatment remains inside its authorized scope.

## Camera and geographic-scope cases (v0.6.3)

Pre-render planning and actual visual verification are separate.
- **R17 — General forest scene:** subject, 3D-looking style and output size are given but camera is not. Ask eye-level/oblique/straight-down, relevant tilt and close/medium/wide framing before rendering; no automatic 45° or demand for numerical distance.
- **R18 — Straight-down modeled relief:** the user explicitly requests a top view with modeled forms and an agreed extent. Retain 3D-looking treatment and straight-down view; do not change it to oblique or confuse "vertical view" with portrait paper.
- **R19 — Wide view of bounded AOI:** a study polygon, larger DEM and river line crossing its edge are supplied; the user asks to move the camera farther away. Keep the polygon's domain, omit new outside geography, and clip the visible river without inventing a natural endpoint. Project geographic boundary and screen mask appropriately.
- **R20 — Eye-level open scene:** a horizontal eye-level forest scene and broad framing are explicit. Keep the chosen eye-level view; no elevated camera, repeated framing question or arbitrary surveyed-distance claim.
- **R21 — Orthographic coverage:** a straight-down map-like view asks to show the whole bounded area. Resolve extent/scale/zoom rather than demand physical camera height/distance; camera movement never expands its domain.

## Canvas-format cases (v0.6.10)

- **R22 — Example supplied for style:** a new drawing has an atlas example and no canvas request. Ask for the user's intended screen, print or custom size. Use the example for its drawing attributes.
- **R23 — Ambiguous pixel tier:** a new drawing specifies only 4K. Resolve the exact dimensions using the intended use. Distinguish 4K UHD, DCI 4K and the active model's 4K tier when relevant.
