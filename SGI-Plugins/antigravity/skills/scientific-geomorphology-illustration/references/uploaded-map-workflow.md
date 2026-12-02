# Environment illustration on an uploaded map

Read for a map, atlas sheet, regional plan, island map, or multi-panel geographic illustration supplied as the **edit target**. Keep the existing clean scientific-cartoon art direction, causal reasoning, and no-new-text default. The uploaded map supplies geometry; an art reference supplies drawing style.

This is the same-view sheet-editing workflow. If the user explicitly requests a different viewpoint, use `viewpoint-reframing.md` to resolve its target and affected locks first; a derived view does not inherit a false claim of pixel registration with the original sheet.

## Before rendering

Use `intake-and-four-modes.md`: this is route 1 (raster map, referenced or not) or route 2 (same sheet plus optional data guides). Discuss unresolved place, phenomena and edit scope first; ask about useful local layers/DEM if not already answered. Keep the original sheet size and furniture. A named-place raster can be researched and illustrated without GIS or compulsory georeferencing.

## 1. Establish the canvas and input roles

- Inspect the actual accessible image before editing. Record file identity/hash, decoded width and height, aspect, orientation, transparency, and available DPI/profile metadata. A chat preview is not evidence of the source file's full dimensions.
- Assign each input a role: **BASE_MAP**, **STYLE_ANCHOR**, **FEATURE_REFERENCE**, or **ANNOTATION**. The latest explicit user instruction determines the base; the highest version number or most recently modified file alone does not prove approval.
- Classify the base: flat raster, scan/photo, vector artwork, or native GIS/layout document. Preserve editable layers when the task and available editor support them. A raster screenshot does not contain recoverable GIS layers merely because it shows a map.
- State projection/CRS as **supplied**, **inferred**, or **unknown**. Do not assume Robinson, north-up, two polar insets, or georeferencing from an atlas-like appearance.
- Keep the supplied map's viewpoint. A top-down map remains top-down; an oblique illustrated map keeps its obliquity. Panorama camera choices and legacy series sizes do not replace the map's own view or dimensions.
- Normalize a rotated scan/photo only when needed and within the request. Retain the source, record any transform, and create a consistent oriented baseline before defining masks. Do not quietly deskew or reproject a locked map.

Use `map-edit-contract-template.md`. Give the user a short account of the intended change when useful; do not ask again for details already supplied or for routine reversible steps already authorized.

## 2. Inventory the page and every map panel

Separate **page furniture** from **geographic drawing surfaces**:

| Region | Typical contents | Default handling |
|---|---|---|
| Page furniture | frame, margins, Arabic/other titles, legend, compass, scale bars, annotations | Preserve existing pixels/objects unless included in the request |
| Main panel | land, sea, ice, coastlines, boundaries, rivers, graticule and internal labels | Illustrate only permitted surfaces; retain protected overlays |
| Insets | polar/regional locator maps, section diagrams, each with its own boundary/view | Give each an independent edit scope and registration |
| User markup | circles, arrows or painted boundaries describing an edit | Interpret as instructions for scope; omit from the clean result |

An interior panel is **not automatically fully editable**: its labels, fine coastlines, islands, lakes, graticule, or protected phenomena may need holes in the edit mask. Inspect small islands and thin features at useful zoom. Never use a saturation threshold or a fixed number of connected components as a universal map detector.

Existing text is preserved even when the request says "no labels" in the sense of no *new* labels. If the user explicitly requests removing existing labels, include just those removals in the edit contract. Ask only if this distinction materially blocks the requested result.

## 3. Apply cartographic thinking before image generation

Use these parts of cartography/symbology without importing an entire GIS workflow:

- **Meaning before palette:** environmental classes use distinguishable categorical treatment; ordered depth/elevation uses an ordered ramp; departures around a meaningful reference may use a diverging ramp. Decorative shading must not imply measured values or redefine a locked legend.
- **Map hierarchy:** environment texture should support coastlines, linework, labels and the map's purpose. Keep line widths, contrast and terrain detail readable at final display/print size. Inspect the whole sheet as well as representative close-ups.
- **Scale-aware generalization:** a world overview uses broad biome/relief patterns; a regional panel may show catchments and transitions; a local panel may show detailed landform relationships. Do not paste panorama-size trees, dunes, buildings or volcanoes onto a small-scale map.
- **Geographic fit:** place environments according to the requested location and credible evidence where needed. Maintain connected rivers, mainland/island shapes, land/sea/ice separation and suitable environmental transitions. A style sample's forest, port or eruption does not belong on the new map by default.
- **Symbol vs terrain:** distinguish a pictorial mountain symbol from a measured shaded-relief surface, a process arrow from a boundary line, and surface waves from underwater topography. Add only requested arrows and connect them coherently.
- **Insets:** interpret each view separately. A polar panel is not a circular crop of the main panel, and the north and south do not automatically share environments or fauna. A locked inset stays untouched.
- **Optional data:** use supplied DEM/bathymetry/vectors when useful. Register through actual CRS/extent information for a geographic product. A visually fitted raster is still a graphic fit, not a validated georeferenced map.

Retain the causal checks in `causal-spatial-reasoning.md` at the map's level of generalization. Do not add every catalog item or invent data precision just to fill space.

## Supplied layers as drawing guides

A river line guides the cartoon river path; a river polygon can guide its footprint; depression points/areas guide illustrated relief locations. Interpret a wadi's geometry and dry/moist/seasonal state instead of painting every line as flowing water. Use `data-and-terrain.md` for semantics and minimal useful inspection. The requested output is the illustrated sheet, not a layer display/export. Match guides as well as the agreed drawing fidelity requires; preserve the base and resolve a conflict rather than forcing a hidden transformation.

## 4. Build an explicit protection and registration contract

For pixel-preserved raster edits define a full-resolution binary **authorization mask**:

```text
255 / white = pixels authorized to change
0 / black   = protected source pixels
effective editable area = requested regions minus locked objects/linework/text
```

- Save it at the baseline's exact width/height, orientation and origin. Inspect a mask overlay before trusting it. The verifier checks the supplied mask, not whether it represents the user's intent.
- Keep a soft paint/blending alpha separate from this binary authorization mask. Any blending must stay inside the authorized area. Feathering or dilation outside it changes the contract.
- Create separate panel/region masks when appropriate, then combine only authorized areas. A narrow atmosphere edit does not permit repainting all oceans or a polar inset.
- Record crop boxes in baseline pixels, with right/bottom exclusive. Record the transform between each working preview/crop and the baseline; convert all crop coordinates through that transform.
- Compare corresponding coastlines, islands, panel rims and other anchors before composing. If a generated map drifts, repair/re-register within scope or regenerate it; do not hide drift under new text or stretched borders.
- A candidate with the right overall aspect can still have shifted coasts. Wrong aspect is not solved by non-uniform stretching. Resize an illustration layer only when its geometry and placement have been established; leave the authoritative base fixed.
- Copying the source's frame alone does not prove preservation of the interior geography.

For a native/vector layout use equivalent object/layer locks and a fixed rendered baseline for comparisons. Do not flatten a document when editable delivery was requested.

## 5. Use image tools as tools, not as geometry guarantees

When available, use the host's `imagegen` guidance for generative raster edits and `gis-cartography-symbology` for cartographic decisions. This document remains usable without either companion skill.

1. Load/view the base and chosen reference images through supported tools. Describe their roles explicitly. Use the tool's actual reference-image mechanism; do not invent mask, size or save-path arguments.
2. Request an **edit** when the map is authoritative; request a new image only when the map is inspiration or replacement has been requested. An image-tool category mentioning "educational" does not override this skill's no-new-label policy.
3. Work by the smallest useful region/layer or panel. Ask for the house colors/contours on the existing map geometry. Do not introduce a horizon, a panoramic camera, unrelated features or global recoloring.
4. Re-state locks in each revision. Review an inexpensive preview before carrying a defect into a large export. Do not silently replace the selected base with an unapproved candidate.
5. A prompt saying "keep everything else identical" does not prove pixel preservation. Use a supported masked/layered editor or other **host-authorized** composition capability to retain original protected pixels; then verify the exported file. Never substitute Python image editing or an API/CLI path when the host requires the image tool or user authorization for that route.
6. If available tools support only full-image regeneration and exact locks cannot be met, identify the result as a draft with an explicit fidelity limit. Do not claim exact preservation or remove the requirement from the acceptance criteria.
7. Use the built-in generation/editing capability when offered by the host. Do not demand an API key, install a renderer, or call a paid fallback merely to illustrate an uploaded map.

Use the prompt scaffold in `map-edit-contract-template.md`. A successful draft still needs registration, scope, style and scientific review.

## 6. Export and verify the actual deliverable

- Keep the baseline unchanged and use a new versioned output. Deliver a lossless master when exact protected pixels matter; a JPEG copy is for convenience and requires its own visual inspection.
- Measure the delivered file's pixel dimensions. Preserve original dimensions unless a resize was requested. Preserve or set DPI when part of the contract; changing DPI metadata does not add image detail.
- Upscaling increases pixel count, not geographic accuracy. Do not universally apply 1000 DPI, a 4×/8× multiplier, or a particular world-map size.
- Reopen the final file. Inspect the whole page, main map, each inset, difficult boundaries and requested local changes. Check coastlines, scale, labels, clipping seams, ghost borders, white wedges and lost small islands.
- Use `../scripts/check_dimensions.py` for a simple size check. With a reviewed authorization mask, run:

```bash
python scripts/verify_map_preservation.py source.png final.png edit-mask.png --report verification.json
```

Optional flags:

```text
--expected-source-sha256 HEX   compare the source with its pre-edit recorded hash
--expected-dpi 300            require final DPI within 0.02 of the requested value
--max-pixels 250000000        bounded allowance for an inspected large source
```

The helper requires Pillow. It reads images without editing them and creates a new JSON report only when requested. The mask must be 1-bit or 8-bit grayscale with values 0/255 and contain both editable and protected pixels. It checks size, protected decoded RGBA values (including alpha), orientation, unchanged ICC profile, and optional DPI/hash conditions. JPEG re-encoding may fail exact protected-pixel checks; do not waive that failure for a pixel-exact contract.

**Limits:** a pass establishes protection relative to that mask and baseline, not projection correctness, landform accuracy, good style, a correctly chosen mask, or preservation of native layers. High-bit-depth/CMYK inputs require a separately established working baseline; this helper does not certify those source sample values. EXIF-oriented input must first have an explicitly agreed oriented baseline. It rejects identical source/output files; a pass also requires at least one authorized pixel change so an unchanged copy cannot stand in for completed artwork.

Run the map cases in `regression-tests.md` and the relevant `quality-checklist.md` gates. Report VERIFIED / FAILED / NOT RUN per actual check; never turn an old report into fresh verification.

## 7. Keep useful learning, not an atlas-specific recipe

These rules generalize decisions observed in the project's prior build scripts, editable masks, panel-compositing code and saved readback reports. The former `_atlas_work` and journal were development evidence, not runtime dependencies or new model training.

Transfer: base/style separation, independent panel treatment, protected compositing, readable scale, actual-file readback, and version identity. Do not transfer fixed map bounds, Robinson coefficients, exactly three panels, saturation thresholds, two corner auroras, 1000 DPI or an old atmosphere/arrow design.

Keep reusable changes in this skill and per-task files in that task's workspace. If a project journal is available, append actual requests/actions/results and name the selected baseline; do not rewrite historic approval records or treat a stale state summary as the latest accepted artwork.

The contract uses `content-edit` (or explicitly scoped `compound-edit`) with a `protected-map` target. For the lossless master, the original raster dimensions and PNG format are binding. Resolve incompatible dimensions, format or a global perspective request before processing. Record the reviewed mask, source and mask hashes, registration and authorization with the current revision. Compose and run pixel verification against the actual saved output. Check CRS and affine transform separately for a geographic deliverable.
