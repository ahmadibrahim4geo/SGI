# Scientific illustration upgrade — v0.6.8

Executed locally on 2026-11-21 from the [recorded v0.6.7 baseline](SCIENTIFIC_SOURCES_BASELINE.md). Publication and upload await an explicit instruction. The local full package is the working tree. The [lightweight ZIP](../dist/scientific-geomorphology-illustration-v0.6.8-lightweight.zip) passed archive readback and all 37 tests from the extracted directory. SHA-256 is `67134c3ca5d0f3f4fbb9934bb295a7ddd9580de2bb63198ba0217cb4ed26ae22`.

## Changes

| Area | Added or updated |
|---|---|
| Source discovery | [Source registry](../references/source-registry.json), [source guide](../references/scientific-sources.md), [evidence and rights](../references/source-research-rules.md), [source changelog](SOURCE_CHANGELOG.md) |
| Phenomena | [Ten indexed cards](../references/phenomena/README.md), [research routing](../references/phenomenon-research.md), [environment catalog](../references/environment-catalog.md), [scientific constraints](../references/scientific-accuracy.md) |
| Drawing and acceptance | [Entrypoint](../SKILL.md), [scene worksheet](../references/scene-logic-template.md), [visual style](../references/visual-style.md), [reference library](../references/reference-library.md), [quality checklist](../references/quality-checklist.md), [session template](../references/session-capture-template.md), [handoff](../references/agent-handoff.md), [scientific cases](../references/scientific-regression-tests.md) |
| Package and local showcase | [Builder](../scripts/build_lightweight.py), [package validator](../scripts/validate_skill.py), `index.html`, `web/site.js`, `web/i18n.js`, `.gitignore` |
| Checks and docs | [Scientific validator](../scripts/validate_scientific_registry.py), [registry tests](../tests/test_scientific_registry.py), [package tests](../tests/test_package_profiles.py), [bilingual README](../README.md), [Arabic guide](../README_AR.md), [development guide](../DEVELOPMENT.md), [changelog](../CHANGELOG.md) |

The registry contains 59 entries, of which 15 carry forward the original sources. A single record can supply several evidence roles. The file-specific license example refers to a selected diagram; use and attribution must be rechecked if the diagram itself will be reused. The package contains no new third-party reference media. Workflow guidance retains the existing three operations, four input routes, 2D and 3D-looking modes, geographic bounds, protected pixels and the style-first treatment. Complex notes can use structured fields in the worksheet. A formal scene schema is deferred until a consumer needs it.

## Verification

| Criterion | Status | Observed evidence and scope |
|---|---|---|
| Full package validation | PASS | `python -B scripts/validate_skill.py` verified 20 original PNGs, one preview and 40 gallery WebPs against format, dimensions and hashes. `git diff --name-only -- assets` was empty |
| Lightweight package contract | PASS | Built and extracted the ZIP, verified the lightweight profile and its scientific resources, and confirmed that the default full profile rejects the same archive. The text gallery retained 20 descriptions and removed links to omitted product media |
| Science library | PASS | `python -B scripts/validate_scientific_registry.py` loaded 59 records and 10 cards; negative tests cover malformed files, missing fields, unsafe/duplicate URLs, evidence links, access stamps and rights statuses |
| Unit tests and skill syntax | PASS | `python -B -m unittest discover -s tests -q` ran 37 tests. Both `node --check` commands, the Skill Creator frontmatter validator and `git diff --check` passed |
| Missing-media handling | PASS in simulated DOM | The actual showcase script hid unavailable hero/thumbnail links, showed the missing large-preview message and then opened a working next preview. This check exercises event handling |
| Native browser preview | BLOCKED | Local-file URLs were rejected by Browser Use policy. The text-only archive, JavaScript and simulated DOM checks ran independently; visual layout and live browser interaction remain unverified |
| Existing map and camera modes | PARTIAL | Existing map preservation tests passed and workflow contracts were retained. Same-scene camera rendering and real-map visual fidelity were NOT RUN in this upgrade |
| Source access | PARTIAL by record | Opened pages and relevant excerpts are distinguished in the registry. Britannica's encyclopedia link and USGS Earth Science Photographs were inaccessible in this session. The source records include checked alternatives |

### Offline scientific walkthroughs

Each case was walked through as an internal scene brief. The checks apply to the explicit relationships below.

| Case | Result | Scene decisions checked |
|---|---|---|
| SGI-SCI-01, dry Egyptian wadi and fan | PASS | Catchment drains into the confined wadi, which opens at the fan apex and spreads on a gentler apron. The main dry trace continues through a crossing. A water-filled or blocked-channel variant fails the state or connection criterion |
| SGI-SCI-02, ordinary flow on a meander | PASS | The outer cutbank and inner point bar belong to the same bend. Active channel continuity and an ordinarily exposed floodplain are visible in plan. Swapping the banks or flooding the plain without a flood request fails |
| SGI-SCI-03, shelf–slope canyon and ridge | PASS | Relief progresses from a shallow shelf and incised slope to the receiving basin. The ridge rises above the deeper floor, with spreading distinct from a margin canyon. A surface-wave canyon, upslope sediment flow or default eruption fails |

Karst, dune distinctions, localized edits, camera-only, restricted sources, generic no-GIS scenes and the lightweight profile have explicit observable checks in the acceptance cases.

### Visual trial

Two original images were generated from text using the same regional-schematic brief and elevated oblique view. The second prompt specified the source-to-apex connections, dry state and aligned crossing from the cards. Both original PNGs measured 1536 × 1024. Linked WebPs preserve their dimensions for local review.

| Candidate | Observed outcome |
|---|---|
| [Baseline](visual-evidence/fan-baseline.webp) | Dry wadi and fan apex are legible; the lower road lacks a readable channel opening or downstream continuation at a crossing |
| [Evidence-directed](visual-evidence/fan-with-card.webp) | Dry tributaries converge at the bedrock outlet. The apron starts at the outlet and the main dry channel is visible upstream and downstream of an aligned bridge. Other shallow traces read as depositional features; their hydraulic status is unspecified |

The second candidate passed the selected topology, dry state, crossing, no-label and 3:2 canvas criteria for this trial. Both use drawn linework and warm terrain. The single pair does not establish repeatability, site accuracy, protected-pixel behavior or strict matching to the internal artwork. The image model received synthetic prompts only. No publisher image or project image was passed to it.

Measured SHA-256 of the baseline generation PNG: `2947527af961f8be46395ba552df8339aaf78feec42c3e56719dd43cf4b0a1a7`.

Measured SHA-256 of the evidence-directed generation PNG: `021608bdf253a3ca6bef1f5dedd6d51d8fc4f68ea17964178e85a3f68e5f4353`.

### Follow-up on color and saturation

The user liked the visual samples and clarified that palette selection and saturation control should be part of the skill. The [color workflow](../references/visual-style.md#choose-and-tune-colors) directs hue by material and environment, tonal contrast by form, and saturation by focal importance. It applies to new work and requested recolors. The example-learning guide explains how to transfer the technique across scenes. The style acceptance gate checks legibility and saturation at the intended viewing size.

### Localized flower edit

The [revised plan](ALLUVIAL_FAN_MODEL_PLAN.md) was saved and read back before image generation. The execution protocol now links to the development comparison and ImageGen reference-role guidance. The color guide adds a focused relief-shading technique from Patterson and Jenny. The instructions are part of this skill and use the existing image tool.

ImageGen received the prior evidence-directed generation as the actual edit target. The [saved result](visual-evidence/fan-with-flowers.png) is a separate **1536 × 1024** PNG. Side-by-side review showed about six small foreground flower clusters in mostly warm yellow and ivory with a muted mauve accent. The mountain outlet, fan, road, bridge opening and downstream dry channel remain visually aligned, and the scene retained its warm cartoon treatment. The editor also redrew surface detail outside the flowers, so preservation is visual. This localized edit does not measure the effect of applying a new palette to an entire scene.

The generated and saved PNGs have matching SHA-256 `bf5157df49df685f53594dbdf983e583dff92609004c9d4c296b2fbc1c82fb6b`. Full and extracted lightweight package checks and all 37 unit tests passed after the reference updates.

### Compare linework, tonal modeling and local saturation

The [plan](ALLUVIAL_FAN_MODEL_PLAN.md) now describes separate shading and color passes. The [visual guide](../references/visual-style.md) and [acceptance checklist](../references/quality-checklist.md) make linework, tonal modeling and saturation independent drawing decisions. The old desert illustration was inspected to learn its shading treatment. The image tool received the existing flower study for the first pass and the resulting shading study for the second.

| Actual image | Observed visual result |
|---|---|
| [Flower study](visual-evidence/fan-with-flowers.png) | Fine outlines, quieter mountain contrast and legible dry channels |
| [Tonal modeling](visual-evidence/fan-with-flowers-tonal-shading.png) | Light-facing mountain planes and deeper recesses increase the apparent relief. The broad apron stays quiet and the wadi remains readable under the bridge |
| [Tonal modeling and local saturation](visual-evidence/fan-with-flowers-selective-color.png) | Selected right-hand ochre rock faces become richer while the bridge, pale channel and flower clusters retain their visual roles |

Both derived PNGs measure **1536 × 1024** and their saved bytes match the model outputs. Comparison confirmed the same overall view, mountain outlet, fan geometry, dry crossing and sparse foreground flowers. The edits regenerated surface detail. Preservation was assessed visually. The passes target different artistic controls, but the generator altered both tonal and color values to some degree, so this evidence supports the observed outcomes of the pair.

In a fixed upper-terrain crop, the 10th-to-90th percentile grayscale range changed from 95–169 in the baseline to 62–195 after tonal modeling and 64–191 after the color pass. In one corresponding lit rock crop, mean HSV saturation increased from 143.5 to 159.2 after the color pass, while a sampled section of the sand apron changed from 114.0 to 108.5. These are exploratory image comparisons on an 8-bit scale. The visual assessment checks which features remain legible at the same size.

Tonal PNG SHA-256 `55a0d31f92cdf18626e82f7c77aa3d56527fa28b49a6d35ca997e3b94db72d13`. Selective-color PNG SHA-256 `c2e2fe61f9cf68fb19da4ce481466bd11ae2bb207098dbf69861ab045a283021`. Full and extracted lightweight checks passed, including 37 unit tests in each.
