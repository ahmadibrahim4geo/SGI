# Local data as guides for the cartoon drawing

The task is an illustration. A map, AOI, vectors or DEM can improve the drawing's placement and form without making georeferenced output, raw GIS styling, or a precise terrain model the user's goal. First use `intake-and-four-modes.md` and resolve the drawing presentation separately from data availability.

## User data first

1. Inspect what the user already supplied and what it represents.
2. If geographic/terrain guidance would help and the answer is unknown, ask whether they have local layers or a preferred local DEM. Accept none.
3. Use suitable supplied/local data rather than downloading a replacement by default. Check relevance, coverage and readability; a file need not be replaced merely because another provider exists.
4. If an important gap remains, explain what additional data would improve the picture and use an available authorized source only when actually needed. Reading reference pages is distinct from downloading large datasets.
5. Do not insist on precise terrain for a generic scene. A local GEBCO grid can provide broad land/ocean relief when it fits the task, not as a universal first choice.

## Interpret each guide semantically

| Guide | Meaning to establish | How it informs drawing |
|---|---|---|
| AOI / study-area polygon | Geographic extent or selected area, not a height surface | Limit the ground footprint to the actual authorized area; a larger data extent does not widen it |
| River line | Centerline or intended river route; not necessarily measured width | Trace the cartoon river along its course, bends, junctions and mouth |
| River polygon | Water/channel footprint, floodplain or other area? | Use its intended extent; retain islands/branches when part of that footprint |
| Wadi line/polygon | Channel axis, valley floor or drainage basin; dry/seasonal/perennial state | Draw the corresponding landform, not an automatic blue water ribbon |
| Depression point | Location, not an entire boundary or known depth | Place a depression there with the agreed schematic extent |
| Depression polygon | Indicated footprint; depth may still be unknown | Shape the illustrated hollow within/around its supplied extent |
| DEM / DTM / DSM | Elevation surface and its actual coverage/units/type | Inform high/low relief, ridges/valleys and optional construction shading |
| Bathymetry | Underwater relief with its source quality and datum | Inform submerged forms at a suitable display scale |

Names/geometry alone may not resolve meaning. Inspect attributes and the user's explanation, and ask only if an ambiguity changes the drawing. Do not convert a basin polygon into a river-water polygon or invent a river's width from its centerline.

A user-provided route can remain the drawing guide without hydrological re-extraction. If DEM and supplied paths disagree, inspect alignment, scale and source limitations; do not silently snap, reroute, burn channels, fill real depressions or modify the user's originals.

## Minimal useful inspection

When using GIS data, establish enough to read/place it: format, spatial extent, CRS when present, geometry type, attributes, encoding, and missing/invalid geometries. For shapefile bundles, inspect supplied components and request a missing sidecar only when needed for reading or interpretation.

For DEM, also inspect cell size, elevation units, NoData, vertical reference where relevant, coverage and whether it represents terrain or surface objects. Cell spacing is not a guarantee of accuracy. Negative terrain elevations are not automatically sea.

Use available GIS/native tools (for example QGIS/GDAL/Rasterio/GeoPandas when installed and suitable). Do not claim a parser, 3D renderer, tool connection or processing result without using it. Do not install a stack or require credentials merely to start a conceptual drawing.

## Match guides to the drawing

**Existing map:** keep its canvas and cartographic furniture fixed. A raster without CRS can still be illustrated using research and an explained visual interpretation. For data-guided placement, relate the guide to the base using known features, coordinates or a suitable transform when feasible. A more rigorous registration is needed only for the requested precision; do not make it the task's universal goal.

**New AOI-based scene:** the specified area is a hard geographic drawing limit, not merely composition guidance. Fit the resolved camera/framing to it; do not reveal outside geography when moving farther away. With a DEM, prepare a simplified terrain guide if useful, then place rivers/lakes/other features in the agreed 2D view or consistent 3D-looking view. Without DEM, research the place and describe the relief as conceptual.

In both cases, choose the agreed level: approximate placement, shape informed by data, or quantitative fidelity only when explicitly requested. Preserve the relevant route/extent while translating its visual appearance into drawn water, rock, sediment, vegetation and modeled relief.

## AOI + DEM → illustrative picture in the chosen presentation

1. Read the local area/DEM and relevant supplied layers; preserve source files.
2. Keep the requested AOI fixed. Clip/select working guides to its actual boundary as appropriate, not just its bounding rectangle. Neighboring terrain may help interpret processes but is not permission to draw outside the AOI. Clip/resample only working copies and record important generalization.
3. Use appropriate processing/shading or an optional simplified terrain mesh to understand relief. This construction guide is not the final art.
4. Follow the resolved 2D or 3D-looking presentation and camera/framing contract in `camera-and-framing.md`. For 2D, translate the guides into the agreed flat/profile/sectional drawing; for 3D-looking, place paths/areas coherently in the chosen depth view. DEM does not require a 3D-looking output.
5. Render the scientific-cartoon image with clean shapes and environment-specific color. Keep raw raster pixels/GIS symbology out of the final drawing.
6. Review the illustration against the guides for the intended placement/shape level, fixed geographic boundary, chosen view/coverage and requested dimensions. Do not claim survey accuracy from aesthetic similarity.

## Water, vegetation and time

A normally dry wadi can be drawn as a channel/depositional floor without flowing water. Moist margins, springs or seasonally favorable alluvium may support vegetation when the setting supports it; not every wadi is bare and not every channel is a green corridor. Distinguish a normal dry scene, seasonal moisture and an intentional flood scene. Use regional ecology and observed references rather than inferring state from the word "wadi" or a line's color.

DEM can help relief reasoning but does not alone identify rock type, biome, water permanence or all geomorphic names. Hydrologically derived drainage is a model-dependent interpretation, not proof of present river flow.

## Optional terrain-hydrology-lidar handoff

For a real site, send the companion the supplied DEM/AOI, CRS and units, named outlet or transect endpoints, existing surveyed channel lines, and the exact drawing question. Request only the layers that answer it, such as the enclosing divide and drainage path to the outlet, or an A–B profile with distances. Ask for the grid spacing, height reference, NoData gaps and any conditioning applied. Use actual returned guides in the same scene coordinates. Check the outlet and crossings against the base. A dry wadi can follow a modeled flow path.

For a transect with just a local DEM, the [atlas section helper](atlas/README.md) produces a construction sheet directly. For a free scene, sketch the same relationships conceptually. Show the cartoon rendering in the selected presentation.

## Export and limits

Deliver the requested picture, not only colored GIS layers, a hillshade or a mesh. Additional GIS/3D files are separate user-requested outputs. Preserve the uploaded sheet's size/geometry unless changed explicitly; for new scenes resolve print/custom sizing first.

Keep sources, guidance level, transformations and uncertainties in accompanying notes. Coarse or upsampled grids can guide broad forms without adding measured detail. GEBCO and other bathymetric products have varying source detail; see `scientific-sources.md`. The final artistic style remains independent of data-provider palettes and render defaults.
