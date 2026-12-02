# Scientific scene acceptance cases

Exercise these cases as short scene briefs offline. Evaluate the expected directed relationships, relative positions, scene state and forbidden substitutions. Read the listed cards or local research notes; for a real mapped location, fresh supporting evidence is a separate requirement. Record a visual result only for an identified rendered artifact you inspect.

## SGI-SCI-01 — Dry wadi, fan and road in Egypt

**Input:** Dry-season regional schematic inspired by Egypt's Eastern Desert, oblique view, mountainous catchment, dry wadi, fan and road crossing the active dry channel. No labels, water or arrows requested.

**Pass conditions:** Tributaries converge into a downslope confined wadi. The wadi opens at the fan apex beside the slope break. Depositional traces spread on the gentler apron where appropriate. The road crosses the drainage at an aligned opening, with the bed trace continuing downstream. Ordinary dry state remains visible. Relief and color remain schematic.

**Reject:** Detached apron, perennial blue river, bridge displaced from the channel, or a road cutting off the shown flow path. The photo's false colors and one observed date do not determine the schematic color or flow state.

**Evidence:** [Fan](phenomena/alluvial-fan.yaml) and [wadi](phenomena/dry-wadi.yaml) cards; `NASA_FANS_EGYPT` for regional morphology, `LIBRETEXTS_ALLUVIAL` for formation, `NATIONAL_ACADEMIES_FAN` only if the scene uses avulsion or older incised fan states.

**Textual correction:** A blue channel terminates on the upstream side of an unbroken road. The ordinary dry state and outlet both fail. Draw a dry channel trace that continues through the crossing into the fan/receiving reach; retain the requested road geometry elsewhere.

## SGI-SCI-02 — Meander and floodplain at ordinary stage

**Input:** Plan view of a meandering river, active outer cutbank, inner point bar and floodplain during normal flow. A nearby old cutoff is optional only when requested.

**Pass conditions:** The channel is continuous and downstream-directed. The point bar occupies the inside of the same bend whose outer bank is eroding. The floodplain is adjacent low land and mostly above water at the requested stage. A specified abandoned oxbow lies outside the ordinary through-flow path unless an active connection is supported.

**Reject:** Swapping inner and outer banks, filling the entire floodplain at ordinary stage, or drawing the abandoned cutoff as a second mandatory active river.

**Evidence:** `USGS_MEANDER` for the sides of the bend and `LIBRETEXTS_ALLUVIAL` for channels, floodplain deposits and at-stage interpretation.

## SGI-SCI-03 — Shelf, canyon, plain and spreading ridge

**Input:** Generalized ocean-basin section with a shelf, slope and submarine canyon linked downslope, an abyssal plain and a mid-ocean ridge. The section intersects the canyon at the margin and the ridge farther basinward. No ongoing volcanic or sediment-flow event.

**Pass conditions:** The shelf is shallow relative to the slope and receiving deep basin. Canyon incision belongs to the continental margin and can connect downslope, with actual exposure depending on the cut. The ridge is a raised spreading province beyond the margin; a schematic can show its axial relief without adding eruption. Water surface and bottom relief read separately.

**Reject:** Canyon or ridge at the water surface, sediment routed uphill, a ridge depicted as a subduction trench, or an automatic live volcano, plume or greenery.

**Evidence:** [Canyon](phenomena/submarine-canyon.yaml) and [ridge](phenomena/mid-ocean-ridge.yaml) cards; `NOAA_CORDELL`, `NOAA_TURBIDITY` and `NOAA_MID_OCEAN_RIDGE` for geometry and mechanisms, with local bathymetry reserved for an actual mapped claim.

## Additional cases

For the illustrated valley, compare the horizontal position of the profile minimum with the bed between the banks at the dashed transect. For the illustrated cutoff, inspect the crossing at the neck in all three panels. Water is continuous around the original loop in the first, connected across the neck in the second, and separated at both ends of the abandoned bend in the third. See the [finished atlas plates](atlas/README.md).

Three illustrated cases are in the [drawing atlas](atlas/README.md). For the dune comparison, run a fresh north-up request with a different wind and review the free tips of **both** forms. For a section, reverse A and B and verify that a known low reverses its distance from the start. For a cutoff, trace both endpoints of the old bend in the last panel, with the floodplain landmarks in register. Record each failure and any corrected candidate separately.

| Brief | Evidence-based check |
|---|---|
| Karst section | If requested and supported, surface recharge enters soluble rock via a plausible path and emerges at a receiving spring. Label schematic subsurface uncertainty in notes |
| Dune comparison | Barchan horns point downwind, longitudinal ridges have elongated axes and interdune corridors, and star dunes have several arms and slip faces from a high center |
| Localized map edit | Apply [map preservation cases](regression-tests.md) and check actual dimensions and protected pixels where applicable |
| Camera-only | Follow [viewpoint cases](viewpoint-regression-tests.md), preserving source identity and scene relationships while accepting valid occlusion |
| Limited or restricted source | An access-limited entry routes to a checked alternative. Unverified media remain reference-only |
| Generic no-GIS scene | Text alone can specify either presentation. A lookup can clarify morphology without imposing a GIS or DEM dependency |
| Lightweight package | Text-only cards and links work. Full mode still rejects missing product media |
