<a id="top"></a>

<p align="center">
  <img src="assets/branding/sgi-banner.png" width="100%" alt="Scientific Geomorphology Illustration by Ahmad Ibrahim — SGI Brand Banner">
</p>

<h1 align="center">Scientific Geomorphology Illustration</h1>

<p align="center">
  <strong>From verbal briefs, protected maps, or local GIS/DEM data to semi-realistic stylized scientific illustrations—never unguided AI guessing.</strong><br>
  <sub>Grounded in causal geomorphology, studied physical relationships, coherent same-scene camera geometry, model-aware canvas sizing, and 5-gate verification across <strong>OpenAI</strong>, <strong>Claude</strong>, and <strong>Gemini</strong>.</sub>
</p>

<p align="center">
  <strong>English (Default)</strong> &nbsp;·&nbsp;
  <a href="README_AR.md"><strong>العربية (الدليل العربي)</strong></a> &nbsp;·&nbsp;
  <a href="index.html"><strong>Interactive Showcase</strong></a> &nbsp;·&nbsp;
  <a href="SKILL.md"><strong>Skill Entrypoint</strong></a> &nbsp;·&nbsp;
  <a href="references/atlas/README.md"><strong>Drawing Atlas</strong></a> &nbsp;·&nbsp;
  <a href="assets/style-examples/manifest.md"><strong>Gallery (28 Works)</strong></a> &nbsp;·&nbsp;
  <a href="#multi-platform-setup--contributing"><strong>OpenAI · Claude · Gemini &amp; Contributing</strong></a>
</p>

<p align="center">
  <kbd>v0.7.1</kbd> &nbsp;
  <kbd>OpenAI · Claude · Gemini</kbd> &nbsp;
  <kbd>English · العربية</kbd> &nbsp;
  <kbd>2D &amp; Visual 3D</kbd> &nbsp;
  <kbd>12 Phenomenon Cards · 62 Sources</kbd> &nbsp;
  <kbd>Drawing Atlas</kbd> &nbsp;
  <kbd>5-Gate QA</kbd>
</p>

---

## Why This Skill Exists

Standard AI image prompts fail predictably on scientific and geographical scenes: roads cut straight across alluvial fans without crossings, dune horns point backward against the wind, floodplains drown in normal-stage illustrations, camera-change prompts invent a brand-new landscape, and unguided models drift into heavy cel-shaded comics or photorealistic collages.

**Scientific Geomorphology Illustration (`scientific-geomorphology-illustration`)** is a self-contained routing, scientific-research, and verification package built to prevent those failures:

| Without Guidance | With `scientific-geomorphology-illustration` |
|---|---|
| Agent draws from guesswork; features look decorative and disconnected | Mandatory pre-drawing **causal-spatial graph** (`source → process → transport → endpoint`) |
| Flat comic lines, muddy hillshades, or noisy photorealism | **Semi-realistic stylized volumetric illustration** guided by [visual-style.md](references/visual-style.md) |
| Moving the camera quietly redesigns the map or exposes hidden peaks | **Same-scene camera geometry** preserving entity coordinates, state, and natural occlusion |
| Unverified pixel sizes or broken margins on uploaded maps | **Renderer size preflight** (`check_image_model_size.py`) & pixel-mask audit (`verify_map_preservation.py`) |
| Invented labels, arrows, volcanoes, or evergreen strips in arid wadis | **Conditional hydrology/ecology** (`SGI-SCI-01..03`) and strict **no-unrequested-text** discipline |

---

<!-- gallery-preview:start -->
## Visual Showcase & Documented Proof Trials

### 1. Core Environments & Human Landscapes (20 Examples)

| Coasts, Deltas & Reefs | Alpine, Glacial & Valley Systems | Arid Wadis, Fans & Aquifers |
|:---:|:---:|:---:|
| <a href="assets/style-examples/coastal-environment.png"><img src="assets/gallery/thumbs/coastal-environment.webp" width="280" alt="Illustrated coast, branching delta, reefs, and islands"></a> | <a href="assets/style-examples/mountain-environment.png"><img src="assets/gallery/thumbs/mountain-environment.webp" width="280" alt="Illustrated mountains, glacial valleys, terraces, and drainage"></a> | <a href="assets/style-examples/desert-environment.png"><img src="assets/gallery/thumbs/desert-environment.webp" width="280" alt="Illustrated desert landforms, dry wadi, oasis, and subsurface aquifer"></a> |

### 2. Documented Trial A (`SGI-SCI-01`, `1536×1024`) — Hydrological Repair & Color Discipline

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
  <sub>Includes 20 core works, 5 <code>SGI-SCI-01</code> wadi/fan passes, and 3 <code>SGI-SCI-02</code> meander passes generated with the built-in Gemini <code>image-generator</code> tool (<code>1264×848</code>, <code>3:2</code> <code>1K</code>; exact host model version ID undisclosed, direct <code>gemini-nano-banana-2.1</code> API hit Free Tier <code>limit: 0</code>). Your brief—not the gallery—controls subject, composition, and canvas size.</sub>
</p>

---
<!-- gallery-preview:end -->

## Core Architecture & Features (`v0.7.0+`)

### 1. Three Strictly Separated Operations (Resolved Before Inputs)

Supplying an image never decides the operation automatically—preventing reference images from turning into edit locks and camera shifts from turning into silent redraws.

| Operation | Starting Point | Preservation & Scope Contract |
|---|---|---|
| **01 · New Scene** | Verbal brief + optional data or style refs | Compose a fresh **2D** or **3D-looking** illustration inside the agreed geographic scope and resolved canvas size. |
| **02 · Content Edit** | Selected existing image or map sheet | Edit only the authorized content/mask while locking dimensions, projection/camera, margins, labels, and unrelated geography. |
| **03 · Camera Only** | Uploaded or previously generated scene | View **the exact same scene** from a new position, height, gaze, or framing—keeping entity coordinates, relationships, state, and style while allowing natural terrain occlusion (`references/viewpoint-reframing.md`). |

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
| **Bilingual Interactive Showcase** | Static web app (`index.html`, Arabic RTL default + instant `English ⇄`, Light/Dark switch, 28 filterable/searchable works, top-layer lightbox, starter prompt copier). | [index.html](index.html) |

### 4. Reading the finished illustrations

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

### Platform Installation & Renderer Support

| Ecosystem | Where to Place the Skill Folder | Renderer / Tool Integration & Sizing Preflight |
|---|---|---|
| **OpenAI** *(Codex CLI / ChatGPT Agents)* | Copy full folder to `.agents/skills/scientific-geomorphology-illustration/` (repo) or `%USERPROFILE%\.agents\skills\scientific-geomorphology-illustration\` (`~/.agents/skills/`). | Pairs with OpenAI image tools (`gpt-image-2.6-sunburst`, `gpt-image-2.6-flare`, `gpt-image-2.5-sunburst`). Preflight exact sizes via:<br>`python -B scripts/check_image_model_size.py --surface openai-images --model gpt-image-2.6-sunburst --size 3840x2160` |
| **Anthropic Claude** *(Claude Code / Claude Skills)* | Copy folder to `.claude/skills/scientific-geomorphology-illustration/` (or `~/.claude/skills/...`), or import the lightweight ZIP built via `scripts/build_lightweight.py`. | Orchestrates intake, phenomenon research, causal logic, prompts, and visual review across all 5 gates while routing pixel generation to whichever connected image tool/MCP renderer your session exposes (`references/image-models-and-sizing.md`). |
| **Google Gemini** *(Antigravity / Gemini CLI & Interactions API)* | Place folder in your workspace or global `~/.gemini/` skills path; optionally install the official `gemini-api` plugin / `google-genai` SDK (`>= 3.5.0`) with `GEMINI_API_KEY`. | Supports `gemini-nano-banana-2.1` (`1K` `1264×848`, `2K` `2528×1696`, `4K` `5056×3392`), `gemini-3-pro-image`, or host `image-generator`. Preflight via:<br>`python -B scripts/check_image_model_size.py --surface gemini-interactions --model gemini-nano-banana-2.1 --size 2528x1696` |

*(Also includes recorded sizing profiles in [image-model-capabilities.json](references/image-model-capabilities.json) for Ideogram `4.6`, Seedream `5.5`, FLUX `3`, Grok Imagine `2.0`, and Qwen Image `3.0 Pro`.)*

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
4. **GIS/DEM Scripts & Bilingual Showcase:** Keep `SKILL.md` compact as a router, preserve `index.html` Arabic-default + `web/i18n.js` English parity, and keep `README.md` (EN) and `README_AR.md` (AR) synchronized.

**Run all checks before opening a PR:**

```sh
python -B scripts/validate_skill.py
python -B scripts/validate_scientific_registry.py
python -B -m unittest discover -s tests -v
node --check web/i18n.js
node --check web/site.js
git diff --check
```

*(Lightweight ZIP check: `python -B scripts/build_lightweight.py dist/sgi-lightweight.zip` followed by `validate_skill.py --assets lightweight`. The full-resolution `16542×11694` world map master uses Git LFS — run `git lfs install && git lfs pull` after cloning.)*

---

## Repository Guide

| Resource | Purpose |
|---|---|
| [SKILL.md](SKILL.md) | Core agent router, operation/route rules, and pre-render gates (`v0.7.1`) |
| [README_AR.md](README_AR.md) | Complete Arabic usage guide (`الدليل العربي`) aligned with English README |
| [index.html](index.html) | Bilingual interactive showcase (`28` works: `SGI-SCI-01` wadi/fan + `SGI-SCI-02` Gemini meander trials, Arabic default + `English ⇄` + Light/Dark) |
| [DEVELOPMENT.md](DEVELOPMENT.md) | Local preview server, validation suite, lightweight ZIP builder, and Git LFS guide |
| [CHANGELOG.md](CHANGELOG.md) | Full chronological release notes (`v0.1.0` → `v0.7.1`) |
| [references/agent-handoff.md](references/agent-handoff.md) | Safe contributor/agent extension architecture and invariants |

> **Honest Scope Notice:** This repository provides structured instructions, scientific references, drawing atlas guides, and offline validation/preservation helpers. Producing actual artwork requires an image tool in your active **OpenAI**, **Claude**, or **Gemini** environment. Visual depth (`3D-looking`) delivers a still 2D picture unless an editable 3D mesh is explicitly requested and supported. File/hash checks never substitute for visual and scientific inspection of rendered outputs.

---

<p align="center">
  <a href="https://github.com/ahmadibrahim4geo"><img src="assets/branding/ahmad-logo.svg" width="96" alt="Ahmad Ibrahim logo"></a><br>
  <strong>Created &amp; developed by <a href="https://github.com/ahmadibrahim4geo">Ahmad Ibrahim</a></strong><br>
  <sub><a href="#top">Back to top ↑</a> · Branding, bundled product examples, and external scientific references retain their respective rights and terms.</sub>
</p>
