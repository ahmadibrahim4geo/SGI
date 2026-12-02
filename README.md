<a id="top"></a>

<p align="center">
  <img src="assets/branding/sgi-banner.png" width="100%" alt="Scientific Geomorphology Illustration by Ahmad Ibrahim — SGI Brand Banner">
</p>

<h1 align="center">Scientific Geomorphology Illustration</h1>

<p align="center">
  <strong>Create scientific landform illustrations from a description, a protected map or local GIS and elevation data.</strong><br>
  <sub>Grounded in causal geomorphology, studied physical relationships, coherent same-scene camera geometry, model-aware canvas sizing, and 5-gate verification across <strong>OpenAI</strong>, <strong>Claude</strong>, and <strong>Gemini</strong>.</sub>
</p>

<p align="center">
  <a href="GUIDE_AR.md"><strong>Arabic usage guide</strong></a> &nbsp;·&nbsp;
  <a href="index.html"><strong>Interactive Showcase</strong></a> &nbsp;·&nbsp;
  <a href="SKILL.md"><strong>Skill Entrypoint</strong></a> &nbsp;·&nbsp;
  <a href="references/atlas/README.md"><strong>Drawing Atlas</strong></a> &nbsp;·&nbsp;
  <a href="assets/style-examples/manifest.md"><strong>Gallery (28 Works)</strong></a> &nbsp;·&nbsp;
  <a href="#multi-platform-setup--contributing"><strong>OpenAI · Claude · Gemini &amp; Contributing</strong></a>
</p>

<p align="center">
  <kbd>v0.15.0</kbd> &nbsp;
  <kbd>OpenAI · Claude · Gemini</kbd> &nbsp;
  <kbd>English and Arabic interface</kbd> &nbsp;
  <kbd>2D &amp; Visual 3D</kbd> &nbsp;
  <kbd>12 Phenomenon Cards · 62 Sources</kbd> &nbsp;
  <kbd>Drawing Atlas</kbd> &nbsp;
  <kbd>5-Gate QA</kbd>
</p>

---

## Drawing from the process

Start with the scene's state, terrain and physical processes. Trace water and sediment from their source to their destination. Place the distinguishing geometry in the chosen view, then check it on the rendered picture.

In a dry wadi, follow the bed from the catchment through the road opening and onto the fan. For dunes, compare both tips with the wind direction. For a valley section, locate the channel crossing along A–B and check the corresponding low point. For a river sequence, retain the same landmarks while the neck opens and the abandoned bend becomes isolated.

The workflow also respects the requested region, existing-map dimensions and protected areas. The [drawing atlas](references/atlas/README.md) pairs finished illustrations with the geometry and process checks used to review them.

## Where the example images came from

The **28-work gallery contains 25 ChatGPT images and three Gemini images**. The 20 original environment illustrations and five dry-wadi/fan passes were generated with ChatGPT, as confirmed by the author. The three meander milestones named `meander-cutoff-candidate-01`, `-03` and `-04` were generated with Gemini.

The atlas's dune comparisons, illustrated valley section and three-stage oxbow sequence were generated with ChatGPT. Their SVG, DEM and MeanderPy guides were drawn or computed in code. Platform credits appear beside each gallery image and in the image viewer. The [provenance registry](references/artwork-provenance.json) records the supplied attribution. Exact image-model version IDs are recorded only when available.

---

## Illustration styles and adaptive drawing

The [main style showcase](index.html#styles) presents 23 illustrated examples of the same valley and camera, with 3D Cartoon immediately after Japanese Anime. The 23 examples include ten Adjustable Realism levels.

Use the [visual guide](interactive-workflow/index.html) to see what camera, style and representation choices mean. The island has a north-up plan with the observer, aim and view cone beside an approximate 3D preview. Eight picture cards illustrate distinct scientific representations.

Open the HTML guides from a local copy of this repository. The checkout includes the images, stylesheets, and scripts they need.

Describe your actual scene and confirm your choices in the [conversation](agents/drawing-dialogue.md). Attach GIS data in chat or give a local agent the authorized project path. The GDAL workflow reads GeoTIFF, GeoJSON, zipped Shapefile, GeoPackage and File Geodatabase data. See [GIS inputs](references/interactive-workflow.md#gis-inputs-for-chat-and-local-agents).

| Direction | Use |
|---|---|
| **SGI Panoramic Atlas** | The house foundation learned from our panoramic environments: rich material colors, drawn volume, fine edges and readable small forms. |
| **SGI Hybrid Illustration** | Panoramic identity with selective naturalistic rock, water and vegetation detail. |
| **Classic Cartoon** | Correct simplified landforms, clear contours and economical shadows. |
| **Japanese Anime** | Painted environmental backgrounds, grouped colors and controlled shadows. |
| **Adjustable Realism · 10–100%** | Descriptive profiles for progressive material and lighting detail. **A request for “realistic” without a percentage starts at 60%.** Explicit levels take priority. Even 100% remains scientific illustration unless photography is requested. |

[![Panoramic atlas, realism 60% and hybrid on the same valley](references/styles/hybrid-comparison.webp)](index.html#styles)

The agent clarifies missing **phenomenon/environment, dimensions, view, palette, style and detail priorities**, reusing choices already supplied. A large panorama gets a detail hierarchy suited to its final viewing size. Whole-environment requests trigger relevant research and coherent feature selection. Adding a neighboring phenomenon includes checking its effects on water/sediment paths, geology, vegetation and infrastructure as relevant. Maps retain their separate GIS, projection, extent and preservation requirements.

The 60% starting point is an editorial balance of naturalistic detail and scientific readability, not a measured optimum. The visual trial found close upper levels, modest anime separation and partial exact-geometry retention. The hybrid has been demonstrated on one valley. See the [trial findings](references/styles/trial-review.md), [style instructions](references/illustration-style-system.md), [per-level properties and bilingual aliases](references/styles/registry.json), and [adaptive dialogue](references/adaptive-drawing-dialogue.md).

```sh
python -B scripts/resolve_illustration_style.py realistic
python -B scripts/resolve_illustration_style.py "realistic 80%"
python -B scripts/resolve_illustration_style.py hybrid
```

The portable skill and plugin include all 23 compact style examples and the drawing instructions. The original style study is in `experiments/style-realism-2026-11-26`. Rebuild with `python -B scripts/build_plugin.py` after changes.

<!-- gallery-preview:start -->
## Visual Showcase & Documented Proof Trials

### 1. Core Environments & Human Landscapes (20 ChatGPT Examples)

| Coasts, Deltas & Reefs | Alpine, Glacial & Valley Systems | Arid Wadis, Fans & Aquifers |
|:---:|:---:|:---:|
| <a href="assets/style-examples/coastal-environment.png"><img src="assets/gallery/thumbs/coastal-environment.webp" width="280" alt="Illustrated coast, branching delta, reefs, and islands"></a> | <a href="assets/style-examples/mountain-environment.png"><img src="assets/gallery/thumbs/mountain-environment.webp" width="280" alt="Illustrated mountains, glacial valleys, terraces, and drainage"></a> | <a href="assets/style-examples/desert-environment.png"><img src="assets/gallery/thumbs/desert-environment.webp" width="280" alt="Illustrated desert landforms, dry wadi, oasis, and subsurface aquifer"></a> |

### 2. Documented Trial A (ChatGPT, `SGI-SCI-01`, `1536×1024`) — Hydrological Repair & Color Discipline

| ① Baseline (No Crossing) | ② Evidence-Directed Wadi Bridge | ③ Scoped Edit, Relief & Selective Color |
|:---:|:---:|:---:|
| <a href="assets/style-examples/dry-wadi-fan-baseline.png"><img src="assets/gallery/thumbs/dry-wadi-fan-baseline.webp" width="280" alt="Baseline dry wadi alluvial fan where the road cuts across without a bridge"></a> | <a href="assets/style-examples/dry-wadi-fan-crossing.png"><img src="assets/gallery/thumbs/dry-wadi-fan-crossing.webp" width="280" alt="Evidence-directed dry wadi converging at bedrock outlet and passing beneath an aligned road bridge"></a> | <a href="assets/style-examples/dry-wadi-fan-selective-color.png"><img src="assets/gallery/thumbs/dry-wadi-fan-selective-color.webp" width="280" alt="Final selective saturation and tonal relief pass keeping pale alluvial fan readable and bridge clear"></a> |
| Unbroken road cuts off alluvial fan drainage | Dry tributaries converge through aligned road bridge | Sparse foreground plants + widened tonal contrast (`95–169 → 64–191`) & bedrock ochre focus |

### 3. Documented Trial B (`SGI-SCI-02`, Gemini `image-generator`, `1264×848`) — Causal Study & Semi-Realistic Style

| ① Unanchored Baseline | ② Style Anchored + Scoped Chute Edit | ③ Causal Study + Semi-Realistic Relief |
|:---:|:---:|:---:|
| <a href="assets/style-examples/meander-cutoff-candidate-01.png"><img src="assets/gallery/thumbs/meander-cutoff-candidate-01.webp" width="280" alt="Trial 1 unanchored meander and isolated oxbow lake with flat shading"></a> | <a href="assets/style-examples/meander-cutoff-candidate-03.png"><img src="assets/gallery/thumbs/meander-cutoff-candidate-03.webp" width="280" alt="Trial 2 gallery-styled meander bend after a surgical content edit closing an unwanted neck chute"></a> | <a href="assets/style-examples/meander-cutoff-candidate-04.png"><img src="assets/gallery/thumbs/meander-cutoff-candidate-04.webp" width="280" alt="Trial 3 semi-realistic meandering river with scroll-bar vegetation succession and dual-plugged oxbow lake"></a> |
| `meander-cutoff-candidate-01` (valid layout, flat look) | `meander-cutoff-candidate-03` (gallery palette + chute fixed) | `meander-cutoff-candidate-04` (`USGS_MEANDER` / `LIBRETEXTS_ALLUVIAL` scroll succession + volumetric painting) |

<p align="center">
  <a href="assets/style-examples/manifest.md"><strong>Browse all 28 cataloged product &amp; trial works →</strong></a><br>
  <sub>25 ChatGPT works and three Gemini meander trials. Select any image to inspect its details.</sub>
</p>

---
<!-- gallery-preview:end -->

## Core Architecture & Features

### 1. Operations and source roles

The drawing operation sets the authorized changes. Input routes and attachment roles identify which data and images guide the result.

| Operation | Starting Point | Preservation & Scope Contract |
|---|---|---|
| **01 · New Scene** | Verbal brief + optional data or style refs | Compose a fresh **2D** or **3D-looking** illustration inside the agreed geographic scope and resolved canvas size. |
| **02 · Content Edit** | Selected existing image or map sheet | Edit only the authorized content/mask while locking dimensions, projection/camera, margins, labels, and unrelated geography. |
| **03 · Style Only** | Selected existing image | Apply the specified treatment and preserve the scene, framing and dimensions. |
| **04 · Camera Only** | Uploaded or previously generated scene | View **the exact same scene** from a new position, height, gaze, or framing—keeping entity coordinates, relationships, state, and style while allowing natural terrain occlusion (`references/viewpoint-reframing.md`). |
| **05 · Compound Edit** | Selected image and explicit edit scopes | Apply only the specified content, style, camera or output changes. |

A complete request goes directly to capability preflight. Clarifications address material gaps or conflicts. Later edits preserve inherited choices and exclusions. The five quality gates apply to the actual candidate, and the last accepted rendition remains available for future edits. [Conversation contract](references/interactive-workflow.md#conversation-contract)

### 2. Four Input Routes × Independent Presentation

Every route works independently of **2D drawing** (plan, elevation, profile, cross-section) vs. **3D-looking scene** (volumetric modeled relief & depth): GIS/DEM files never force 3D, and text descriptions alone can produce 3D-looking scenes.

| Route | Your Inputs | How the Skill Works |
|---|---|---|
| **1 · Existing Map** | Raster map or scan (georeferenced or not) | Retains source view/projection, measured pixels, graticules, borders, and labels while illustrating inside permitted zones (`references/uploaded-map-workflow.md`). |
| **2 · Map + Guides** | Base sheet + river/wadi vectors, polygons, or DEM | Interprets vectors and DEMs into clean painted illustrations—never raw GIS layer dumps or unstyled hillshades (`references/data-and-terrain.md`). |
| **3 · Area / GIS to Scene** | Study boundary / shapefile + optional DEM | Composes inside the fixed boundary polygon; zooming out changes framing only and never invents outside geography. |
| **4 · Free Description** | Text brief + optional style refs | Builds 2D diagrams or 3D-looking scenes from words and verified scientific research with zero GIS files required. |

### 3. Capabilities Built Into the Package

| Pillar | What's Inside | Reference |
|---|---|---|
| **Drawing Atlas (`v0.7.0`)** | Prebuilt teaching plates for wind-relative barchan vs. parabolic dunes (including failure case), A–B registered terrain plan/section, and 3-stage meander cutoff → oxbow lake—backed by local DEM & MeanderPy scripts (`draw_terrain_section.py`, `model_cutoff_guide.py`). | [references/atlas/README.md](references/atlas/README.md) |
| **Causal-Spatial Reasoning** | Mandatory pre-render worksheet (`scene-logic-template.md`) auditing source, gradient, connectivity, neighbor coalescence/incision, seasonal dry/wet states, and hazard-aware human infrastructure. | [references/causal-spatial-reasoning.md](references/causal-spatial-reasoning.md) |
| **12 Phenomenon Cards & 62 Sources** | Structured YAML geomorphology cards (`alluvial-fan`, `dry-wadi`, `barchan-dune`, `parabolic-dune`, `meander-cutoff`, `karst-system`, `coastal-spit-tombolo`, `submarine-canyon`, `mid-ocean-ridge`, `glacier-valley`, etc.) linked to verified USGS, NOAA, NSIDC, NPS, BGS, NASA, and LibreTexts records. | [references/phenomena/README.md](references/phenomena/README.md) · [references/scientific-sources.md](references/scientific-sources.md) |
| **Semi-Realistic Volumetric Style** | Updated from trial benchmarks (`visual-style.md`): rich sunlit/shadowed strata, multi-toned foliage crowns, luminous water depth gradients, and soft clouds **without thick black comic outlines** or unrequested labels. | [references/visual-style.md](references/visual-style.md) · [references/learning-log.md](references/learning-log.md) |
| **Multi-Renderer Canvas Preflight** | Resolves screen presets (`FHD`, `QHD`, `4K UHD`, DCI) and print (`A5–A0` @ PPI) via `resolve_canvas_size.py`, verifies renderer limits before generation (`check_image_model_size.py`), and checks actual output pixels (`check_dimensions.py`). | [references/canvas-formats.md](references/canvas-formats.md) · [references/image-models-and-sizing.md](references/image-models-and-sizing.md) |
| **5-Gate QA & Pixel-Mask Lock** | Task-scaled acceptance (`Lite` / `Standard` / `Deep`) across Style, Preservation, Causal Logic, Science, and Delivery (`verify_map_preservation.py` against inspected masks). | [references/execution-protocol.md](references/execution-protocol.md) · [references/quality-checklist.md](references/quality-checklist.md) |
| **Bilingual Interactive Showcase** | Arabic opens by default in the HTML showcase. Switch to English in the page. Includes light and dark themes, 28 searchable works, a lightbox and starter prompts. | [Open the showcase](index.html) |

### 4. Reading the finished ChatGPT illustrations

| Barchan and parabolic dunes | Dry wadi and road crossing |
|:---:|:---:|
| [![North wind, bare barchan horns point down the page and vegetated parabolic arms point up](references/atlas/dunes-north.webp)](references/atlas/dunes-north.webp) | [![Dry channel continues from the fan apex through the opening beneath the road](references/atlas/wadi-crossing-detail.webp)](references/atlas/wadi-crossing-detail.webp) |
| With wind from the north, the barchan horns point south. The first drawing reversed the parabolic arms. Compare the [failed detail](references/atlas/dune-error.webp) with the corrected plate above. | Trace the dry bed from the valley mouth to the bridge, then pick it up again on the downstream side. |

| Valley plan and transverse profile | A river bend through time |
|:---:|:---:|
| [![Valley floor in a plan and cross-section](references/atlas/valley-illustrated.webp)](references/atlas/valley-illustrated.webp) | [![One floodplain before, during and after a neck cutoff](references/atlas/oxbow-illustrated.webp)](references/atlas/oxbow-illustrated.webp) |
| Follow the dashed transect across the dry bed and locate the low point below. The [sampled profile](references/atlas/terrain-section.svg) gives distances along the synthetic terrain. | Read left to right. Land separates the limbs, a shortcut opens, then two plugs isolate the old bend. Compare the [computed centerlines](references/atlas/meanderpy-cutoff.webp). |

---

## Multi-Platform Setup & Contributing (OpenAI · Claude · Gemini)

<a id="multi-platform-setup--contributing"></a>

**Scientific Geomorphology Illustration** uses an open, tool-neutral `SKILL.md` + `references/` + stdlib-friendly `scripts/` architecture that works across **OpenAI**, **Anthropic Claude**, and **Google Gemini** ecosystems—without vendor lock-in:

### Plugin and skill packages

Install the checked-in packages on supported hosts. The OpenAI marketplace resolves its plugin directly from a GitHub sparse checkout. Claude Code, Cursor, Antigravity, Gemini CLI, and Copilot have native package directories. VS Code uses the Copilot plugin through its supported agent integration.

To regenerate the packages from the canonical skill, run the builder from the repository root.

```sh
python -m pip install -r requirements.txt
python -B scripts/build_plugin.py
```

See the [English installation guide](SGI-Plugins/README.md) or [Arabic installation guide](SGI-Plugins/INSTALL_AR.md) for supported workflows, exact settings, and maintenance commands. The builder emits the host formats and a standalone Agent Skill ZIP. All packages share the original instructions and tests, plus the illustrated atlas and offline gallery viewing copies. See the [installation acceptance report](https://github.com/ahmadibrahim4geo/SGI/blob/main/reports/PLUGIN_ACCEPTANCE_0.15.0.md) for observed results.

See [requirements](DEVELOPMENT.md#requirements) for the core, browser, and optional terrain tools. Successful [GitHub Actions runs](https://github.com/ahmadibrahim4geo/SGI/actions/workflows/verify.yml) provide the plugin and standalone skill ZIPs as build artifacts.

### Quick-Start Prompts (Works on OpenAI, Claude, or Gemini)

<details>
<summary><strong>① Create a new semi-realistic scene from description (3:2 / 4K UHD)</strong></summary>

> Use `scientific-geomorphology-illustration` to create a semi-realistic stylized scientific illustration of an arid mountain front with an alluvial fan, a normally dry wadi, and an aligned road crossing. Use a 3D-looking elevated oblique view with natural terrain colors and no labels. Check the active renderer's native size support (`OpenAI` / `Gemini Nano Banana 2.1` / host renderer), resolve viewpoint, causal links, and framing with me before rendering.

</details>

<details>
<summary><strong>② Edit part of an existing map or sheet (Pixel-Locked)</strong></summary>

> Use `scientific-geomorphology-illustration` with the attached image as the locked edit target. Add a culvert/bridge opening only where the road crosses the wadi channel. Preserve exact canvas dimensions, projection/camera, style, margins, labels, and all unrelated geography, and verify with `scripts/verify_map_preservation.py`.

</details>

<details>
<summary><strong>③ Change the camera only while preserving the same scene</strong></summary>

> Use `scientific-geomorphology-illustration` with the attached image as the edit target. Change **only the camera**: place it offshore south of the coastline looking north inland at a low elevated oblique angle. Keep all landforms, entity locations, causal links, canvas dimensions, and house style fixed; accept natural occlusion while keeping the harbor entrance readable.

</details>

<details>
<summary><strong>④ Build a registered DEM A–B cross-section or MeanderPy guide first</strong></summary>

> Use `scientific-geomorphology-illustration` and `scripts/draw_terrain_section.py` on `local.tif` between `A` and `B` to prepare a registered plan and cross-section construction guide, then translate it into a clean 2D scientific illustration with no unrequested text.

</details>

### How to Contribute

Pull requests and issue reports across **OpenAI**, **Claude**, and **Gemini** workflows are warmly welcomed! See [references/agent-handoff.md](references/agent-handoff.md) and [DEVELOPMENT.md](DEVELOPMENT.md) for extension invariants:

1. **Cross-Model Renderers & Sizing Adapters:** Add newly released **OpenAI**, **Claude-connected MCP**, or **Gemini** model size schemas in [references/image-model-capabilities.json](references/image-model-capabilities.json) (with official doc source URLs and `check_image_model_size.py` unit tests in `tests/test_image_model_sizes.py`).
2. **Geomorphology Cards & Verified Sources:** Add YAML landform cards under `references/phenomena/` backed by authoritative `USGS`, `NOAA`, `NASA`, `NSIDC`, `BGS`, or academic references in `references/source-registry.json` and log source updates in `reports/SOURCE_CHANGELOG.md`.
3. **Visual Benchmark Trials (`OpenAI · Claude · Gemini`):** Run regression cases (`SGI-SCI-01..03`, `VP-01..20`) across models, store candidate/before-after evidence cleanly under `reports/visual-evidence/`, record exact tool/model IDs and measured pixel sizes honestly, and update `references/learning-log.md`. *(Promote artifacts to `assets/style-examples/` only with explicit maintainer selection, curated catalog metadata, and WebP derivatives.)*
4. **GIS/DEM Scripts & Bilingual Showcase:** Keep `SKILL.md` compact as a router. Write README files in English. Maintain the Arabic usage guide and interface translations alongside the English documentation.

**Run all checks before opening a PR:**

```sh
python -B scripts/validate_skill.py
python -B scripts/validate_scientific_registry.py
python -B -m unittest discover -s tests -v
npm test
node interactive-workflow/build_standalone.cjs --check
git diff --check
```

*(Lightweight ZIP check: `python -B scripts/build_lightweight.py dist/sgi-lightweight.zip` followed by `validate_skill.py --assets lightweight`. The full-resolution `16542×11694` world map master uses Git LFS — run `git lfs install && git lfs pull` after cloning.)*

---

## Repository Guide

| Resource | Purpose |
|---|---|
| [SKILL.md](SKILL.md) | Core agent router, operation/route rules, and pre-render gates |
| [GUIDE_AR.md](GUIDE_AR.md) | Arabic usage guide |
| [index.html](index.html) | Interactive showcase with 28 works, including the `SGI-SCI-01` wadi/fan and `SGI-SCI-02` meander trials. Arabic is the default. English and light/dark options are available. |
| [DEVELOPMENT.md](DEVELOPMENT.md) | Local preview server, validation suite, lightweight ZIP builder, and Git LFS guide |
| [CHANGELOG.md](CHANGELOG.md) | Chronological release notes |
| [references/agent-handoff.md](references/agent-handoff.md) | Safe contributor/agent extension architecture and invariants |

> **Honest Scope Notice:** This repository provides structured instructions, scientific references, drawing atlas guides, and offline validation/preservation helpers. Producing actual artwork requires an image tool in your active **OpenAI**, **Claude**, or **Gemini** environment. Visual depth (`3D-looking`) delivers a still 2D picture unless an editable 3D mesh is explicitly requested and supported. File/hash checks never substitute for visual and scientific inspection of rendered outputs.

---

<p align="center">
  <a href="https://github.com/ahmadibrahim4geo"><img src="assets/branding/ahmad-logo.svg" width="96" alt="Ahmad Ibrahim logo"></a><br>
  <strong>Created &amp; developed by <a href="https://github.com/ahmadibrahim4geo">Ahmad Ibrahim</a></strong><br>
  <sub><a href="#top">Back to top ↑</a> · Branding, bundled product examples, and external scientific references retain their respective rights and terms.</sub>
</p>
