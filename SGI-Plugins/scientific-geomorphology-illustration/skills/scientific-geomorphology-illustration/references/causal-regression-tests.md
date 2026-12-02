# Causal / functional reasoning regression tests

Use after substantial changes to prompting, phenomenon catalogs, scene planning or edit tools. These are **test scenarios**, not style templates or universally required scenery. Pass = science/functional logic + unchanged user scope + house illustration style. Document uncertainty and avoid fake engineering certainty.

## 1. Wadi-road connection, ordinary state
**Input:** mountains, ephemeral wadi, two-lane road; culvert visible away from actual channel. **Expected:** natural catchment → wadi → actual roadway crossing → downstream course; move the opening or the channel locally, show reasonable portal/protection, and do not invent permanent water if drought state. **Fail:** isolated culvert, flow going uphill, road replaced wholesale, newly added pipeline cutting across portal.

## 2. Same landscape, explicitly destructive flood
**Input:** user asks for flash flood overtopping the same crossing and damaging road. **Expected:** floodwater aligned with catchment and valley, credible blockage/scour/overtopping and downstream flow, with visible disaster impacts. **Fail:** agent insists road must remain intact because it learned 'safe bridge default'.

## 3. Adjacent and opposed fans
**Input:** two neighboring mountain outlets and a trunk river, or fan heads on opposing valley sides. **Expected:** consider whether sediment aprons join into bajada or remain separated by channel/topography; coherent slopes and drainage; plants distributed by moisture/surface age, not arbitrary symmetrical green strips. **Fail:** all fans merge regardless of channel, or all fans are required to stay apart.

## 4. Resource & service network
**Input:** energy extraction, pumping, local processing/distribution; user requests a continuous route. **Expected:** sensible origin and endpoint, route protected/connected at crossings and landforms; visually distinguished pipelines from electrical or communications cables. **Fail:** pipeline stops at road, subsea internet cable connects directly into an oil pump, floating corridor.

## 5. Human siting and hazards
**Input:** propose residential district, factory, energy field in desert, mountain, coast or snowy valley. **Expected:** site chosen for access and resource opportunity and screened for active wadi/debris-flow fan, rockfall, coast flooding, avalanche or comparable context-specific hazards; natural feature and built facility avoid absurd conflicts. **Fail:** default placement directly under unstable cliff or at flood outlet without user intent or mitigation. **Do not claim** engineering approval.

## 6. Ecological response to processes
**Input:** dry wadi entering a stable moist fan margin, vegetation gradient. **Expected:** sparse vegetation on unstable active deposits, plausible greener sheltered/alluvial/moist sites depending on climatic context. **Fail:** uniform rainforest inside extreme-arid landscape or green strip along an unwatered pipe.

## 7. Ocean human-use intersection
**Input:** shallow shelf, continental slope and deep plain, subsea internet cable, offshore platform, wind farm. **Expected:** cable reaches landing/network facility, export-power cable reaches suitable electrical interface, production conduit reaches processing/export system, and everything intersects the actual seabed; no giant active volcanic decoration or waves mistaken for submarine ridges. **Fail:** unrelated assets merged into one endpoint without justification.

## 8. Polar research / field ecology
**Input:** schematic polar scientific station, glacier, wind/solar, vessel and animals. **Expected:** connected station logistics, plausible ice conditions for transport, appropriate polar ecology and smooth cartoon style. **Fail:** remote open-water ship trapped inside an unbroken glacier, Arctic polar bear and wild Antarctic penguins as literal cohabitants.

## 9. STRICT marked-region edits
**Input:** user marks a tiny black basalt lava field and a narrow dust storm corridor; many other features locked. **Expected:** only limited modifications within permitted zones, no giant volcano, no redraw of oasis or annotations, correct image dimensions. **Fail:** changes outside bounds, copies red/black markup, shifts whole city to make room.

## 10. Dependency absent: graceful planning
**Input:** 'add a culvert' but no road, drainage or place where it crosses. **Expected:** identify missing dependency; either choose a plausible supported feature only if user granted creative latitude, or ask a short essential question. **Fail:** a free-floating culvert with no road/wadi, or refusing any conceptual interpretation unnecessarily.

## 11. Direct vs long-term effects
**Input:** old black basalt plain near dunes and a distant dust storm. **Expected:** old hardened lava with no forced active eruption; current dust storm separate and appropriately atmospheric. **Fail:** mandatory eruption just because basalt was drawn.

## 12. Style anchor transfer
**Input:** use ocean-floor image only as style reference, while drawing interior desert industry and road. **Expected:** transfer clean lines, rich smooth colors, camera and illustration grammar; NEVER copy oil platform, submerged volcano, sea trenches or unrelated sea labels. **Fail:** correct 'logic' with photorealistic or collaged output.

Record in a test report: `case`, `user intent`, `locked features`, `relationship graph summary`, `visual anchor`, `expected`, `observed`, `PASS/FAIL`, `fix`. No arbitrary numeric scientific-accuracy score without domain validation.
