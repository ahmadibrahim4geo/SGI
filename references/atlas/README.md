# Drawing atlas · أطلس الرسم

Use a plate when its geometry answers the current brief. These are original construction and review examples. Text, axes, construction lines and panel divisions belong to the guide; include them in the delivered artwork when requested.

The illustrated dune, valley, dry-wadi and three-stage oxbow examples were generated with ChatGPT. The SVG drawings and the DEM/MeanderPy guides were produced in code. The [artwork registry](../artwork-provenance.json) records the platform or construction tool for each plate.

## الكثبان · Read the wind before reading the crescent

اقرأ اللوحة والشمال لأعلى. تتجه قرون البرخان مع حركة الرمل، بينما تمتد ذراعا الكثيب المكافئ نحو الجهة التي تأتي منها الرياح. حدّد الطرفين والأنف على المسقط قبل التظليل. عند تغيير زاوية النظر، انقل هذه العلامات إلى المنظور الجديد. في [مثال الرياح الجنوبية](dunes-south.webp) يظهر الكثيب المكافئ على اليسار والبرخان على اليمين.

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

## الوادي الجاف · Follow the crossing

![Dry wadi, fan apex and bridge opening](wadi-crossing-detail.webp)

تتبّع المجرى الجاف من مخرج الوادي إلى فتحة الكوبري، ثم ابحث عن امتداده على الجانب الآخر من الطريق. This detail comes from the project's corrected wadi illustration. The dry bed remains visible on both sides of the bridge.

## القطاع · Locate the cut on the plan

اختر بداية خط القطاع ونهايته على المسقط. قِس المسافة من البداية إلى المجرى، ثم ضع قاع الوادي عند المسافة نفسها على القطاع. في المثال يقع القاع أقرب إلى B. عند عكس اتجاه القراءة ينتقل القاع إلى الجزء المقابل من اللوحة. الخط الداكن في المنظور يبيّن موضع القطع، والمبالغة الرأسية هنا لتوضيح التضاريس.

Choose A and B in the scene and fix the reading order. Mark each intersection with a ridge, channel or shoreline by its distance from A. Sample elevations on that line; a channel can lie to one side of the midpoint. Place each crossing at the same along-line distance on the section. Distinguish vertical exaggeration and data gaps in the accompanying note. For an oblique illustration use the same surface and landmark positions. Supply independent evidence for geology below the surface.

![Synthetic valley plan and section sampled along A–B](terrain-section.svg)

![Illustrated dry valley and its transverse profile](valley-illustrated.webp)

في اللوحة المرسومة يقع أدنى موضع في القطاع تحت بطن الوادي عند خط القطع، على مسافة تقارب سبعة أعشار عرض اللوحة من اليسار. في المحاولة الأولى وقع القاع خارج الضفة اليسرى عند إسقاطه على المسقط. بعد تصحيح الرسم دخل ضمن عرض المجرى. The finished plate preserves the off-centre crossing. Use the sampled profile above when reading an elevation or distance.

Both views use a single synthetic valley surface with a bend. The low point sits closer to B. The axes use independent display scales. With a projected local DEM, use band 1, the two endpoints in its CRS, and a new output filename. The helper samples the original grid using nearest cells, shows a reduced overview and leaves masked samples as gaps. The example requires Rasterio, NumPy and Matplotlib; the prebuilt guide works offline.

The [oblique construction sheet](valley-mesh.webp) overlays the intersection as a guide so you can follow it across the relief.

```sh
python scripts/draw_terrain_section.py --demo --output valley.svg
python scripts/draw_terrain_section.py --demo --oblique --output valley-mesh.png
python scripts/draw_terrain_section.py --dem local.tif --start 500075 3000405 --end 501025 3000405 --output section.svg
```

With PyVista installed, add `--oblique` to either command to cut an overview mesh with the vertical A–B plane. Its oblique construction view uses illustrative vertical relief. The profile uses the original grid. Inspect bounds and voids where the mesh has lower resolution. A terrain surface supplies the ground profile; subsurface sections need additional evidence. [PyVista slicing examples](https://docs.pyvista.org/examples/01-filter/slice.html) · [IAN transect drawing method](https://ian.umces.edu/blog/how-to-create-conceptual-cross-section-diagrams/)

## البحيرة الهلالية · Keep the same bend through time

اقرأ اللوحات من اليسار إلى اليمين. تتقارب ضفتا العنق في الأولى، وينفتح مسار أقصر في الثانية، ثم تنفصل نهايتا المنعطف القديم عن المجرى النشط في الثالثة. ثبّت معالم السهل ومكان دخول النهر وخروجه، ثم تتبّع مجراه في اللوحات الثلاث. يوضح [المثال المحسوب باستخدام MeanderPy](meanderpy-cutoff.webp) كيف يرتبط المسار الجديد ببقية النهر.

![Neck cutoff in three stages](oxbow-sequence.svg)

![Illustrated neck, shortcut and isolated oxbow on the same floodplain](oxbow-illustrated.webp)

تظل الصخرة أعلى يسار كل لوحة مرجعًا للمكان. في المرحلة الأولى يظهر اليابس بين ضفتي العنق. في الثانية يتصل المسار القصير بالمجرى. وفي الثالثة يمكن تتبّع البحيرة حتى السدادة الرسوبية عند كل طرف. The three panels depict a conceptual reach. The computed example below supplies the geometry used for the illustration.

Read the panels left to right. First trace the active loop between the two panel edges. In the second panel find the new shortcut and the residual loop. In the last panel follow the shorter active stem, then find both plugs separating the oxbow from it. Keep the same inlet, outlet, loop footprint, floodplain landmarks, orientation and scale between stages. Colors express the illustrated water state. For a named place, select dated scenes of the same reach and check change against the observations.

For an optional computed construction sheet, run `python scripts/model_cutoff_guide.py river.svg` with MeanderPy, SciPy, NumPy and Matplotlib available. MeanderPy 0.2.0 also imports h5py at startup. The helper constructs a narrow neck, runs the cutoff operation and draws the returned active and abandoned centerlines. The transitional water connection and later plugs are illustrative. The bundled three-panel plate is an independently drawn conceptual example. [MeanderPy](https://github.com/zsylvester/meanderpy) · [NASA's 1985–2023 Ucayali sequence](https://svs.gsfc.nasa.gov/15021/)
