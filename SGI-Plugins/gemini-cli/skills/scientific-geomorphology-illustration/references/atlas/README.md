# Drawing atlas

Use a plate when its geometry answers the current brief. These are original construction and review examples. Text, axes, construction lines and panel divisions belong to the guide; include them in the delivered artwork when requested.

The illustrated dune, valley, dry-wadi and three-stage oxbow examples were generated with ChatGPT. The SVG drawings and the DEM/MeanderPy guides were produced in code. The [artwork registry](../artwork-provenance.json) records the platform or construction tool for each plate.

## Dunes and wind direction

Read the plate with north up. When changing the view, project the same tips and nose from the plan. In the south-wind example, the parabolic dune is on the left and the barchan is on the right. [South-wind plate](dunes-south.webp)

Write the wind **from** and sand transport **toward** in the scene frame. Project that direction into the requested view. Place the joined body/nose and the two free tips before shading. In the simple comparison, both barchan horns lie downwind of its body. Both parabolic arms trail upwind of its nose. Check each tip independently; vegetation helps identify the arms.

![West-wind construction pair](dune-pair.svg)

The plate is north-up. In wind from the west the left barchan opens east and the right parabolic dune opens west. For a new wind from the north, the barchan tips belong below its body on the page; the parabolic tips belong above the nose. When testing, give the renderer the wind and requested landforms, cover the captions and identify both shapes before reading the key.

| Reference | How to use it |
|---|---|
| [West-wind illustration](dunes-west.webp) | Compare each silhouette to the construction pair. Bare horns point right; stabilized arms reach left. |
| [Failed north-wind detail](dune-error.webp) | Negative case only. Both arms in this right-panel crop extend south from a northern nose. Green vegetation alone does not fix the reversed landform. |
| [Corrected north-wind illustration](dunes-north.webp) | Bare horns extend south. Both stabilized arms now reach north from a southern nose. |
| [Fresh south-wind illustration](dunes-south.webp) | Panel order swaps. On the left the vegetated arms reach south; on the right the bare horns reach north. |

Sources and variants are in the [barchan card](../phenomena/barchan-dune.yaml) and [parabolic card](../phenomena/parabolic-dune.yaml).

## Dry wadi and road crossing

![Dry wadi, fan apex and bridge opening](wadi-crossing-detail.webp)

Trace the dry bed from the wadi outlet through the bridge opening and onto the other side of the road. The corrected illustration shows the channel on both sides of the crossing.

## Locate the section on the plan

The dark line in the oblique guide marks the cut. The channel lies closer to B. Reversing the section direction moves the low point to the opposite side of the plot. Vertical exaggeration makes the relief easier to read.

Choose A and B in the scene and fix the reading order. Mark each intersection with a ridge, channel or shoreline by its distance from A. Sample elevations on that line; a channel can lie to one side of the midpoint. Place each crossing at the same along-line distance on the section. Distinguish vertical exaggeration and data gaps in the accompanying note. For an oblique illustration use the same surface and landmark positions. Supply independent evidence for geology below the surface.

![Synthetic valley plan and section sampled along A–B](terrain-section.svg)

![Illustrated dry valley and its transverse profile](valley-illustrated.webp)

The illustrated low point falls about seven tenths of the way across the panel from the left, directly under the channel at the cut. The first attempt put the low point outside the left bank. The corrected plate places it within the channel. Use the sampled profile to read elevation or distance.

Both views use a single synthetic valley surface with a bend. The low point sits closer to B. The axes use independent display scales. With a projected local DEM, use band 1, the two endpoints in its CRS, and a new output filename. The helper samples the original grid using nearest cells, shows a reduced overview and leaves masked samples as gaps. The example requires Rasterio, NumPy and Matplotlib; the prebuilt guide works offline.

The [oblique construction sheet](valley-mesh.webp) overlays the intersection as a guide so you can follow it across the relief.

```sh
python scripts/draw_terrain_section.py --demo --output valley.svg
python scripts/draw_terrain_section.py --demo --oblique --output valley-mesh.png
python scripts/draw_terrain_section.py --dem local.tif --start 500075 3000405 --end 501025 3000405 --output section.svg
```

With PyVista installed, add `--oblique` to either command to cut an overview mesh with the vertical A–B plane. Its oblique construction view uses illustrative vertical relief. The profile uses the original grid. Inspect bounds and voids where the mesh has lower resolution. A terrain surface supplies the ground profile; subsurface sections need additional evidence. [PyVista slicing examples](https://docs.pyvista.org/examples/01-filter/slice.html) · [IAN transect drawing method](https://ian.umces.edu/blog/how-to-create-conceptual-cross-section-diagrams/)

## Oxbow sequence

Read the panels from left to right. The neck narrows, a shorter route opens, and the old bend becomes isolated. Keep the floodplain landmarks and the river's inlet and outlet fixed. [Computed MeanderPy example](meanderpy-cutoff.webp)

![Neck cutoff in three stages](oxbow-sequence.svg)

![Illustrated neck, shortcut and isolated oxbow on the same floodplain](oxbow-illustrated.webp)

The rock at the upper left anchors the three panels. Check for land between the banks in the first, a connected shortcut in the second, and sediment plugs at both ends of the abandoned bend in the third. The computed example supplies the geometry for this conceptual reach.

Read the panels left to right. First trace the active loop between the two panel edges. In the second panel find the new shortcut and the residual loop. In the last panel follow the shorter active stem, then find both plugs separating the oxbow from it. Keep the same inlet, outlet, loop footprint, floodplain landmarks, orientation and scale between stages. Colors express the illustrated water state. For a named place, select dated scenes of the same reach and check change against the observations.

For an optional computed construction sheet, run `python scripts/model_cutoff_guide.py river.svg` with MeanderPy, SciPy, NumPy and Matplotlib available. MeanderPy 0.2.0 also imports h5py at startup. The helper constructs a narrow neck, runs the cutoff operation and draws the returned active and abandoned centerlines. The transitional water connection and later plugs are illustrative. The bundled three-panel plate is an independently drawn conceptual example. [MeanderPy](https://github.com/zsylvester/meanderpy) · [NASA's 1985–2023 Ucayali sequence](https://svs.gsfc.nasa.gov/15021/)
