<a id="top"></a>

<p align="center">
  <img src="assets/branding/sgi-banner.png" width="100%" alt="Scientific Geomorphology Illustration by Ahmad Ibrahim — SGI Brand Banner">
</p>

<p align="center">
  <img src="assets/branding/sgi-logo.png" width="168" alt="SGI — Scientific Geomorphology Illustration logo">
</p>

<h1 align="center">Scientific Geomorphology Illustration</h1>

<p align="center">
  <strong>From a verbal brief, map, or GIS/DEM dataset to a publication-clean scientific illustration.</strong><br>
  <sub>Grounded in causal geomorphology, coherent same-scene camera geometry, model-aware canvas sizing, and strict source preservation.</sub>
</p>

<p align="center">
  <strong>English (Default)</strong> &nbsp;·&nbsp;
  <a href="README_AR.md"><strong>العربية (الدليل العربي)</strong></a> &nbsp;·&nbsp;
  <a href="index.html"><strong>Interactive Showcase</strong></a> &nbsp;·&nbsp;
  <a href="SKILL.md"><strong>Skill Entrypoint</strong></a> &nbsp;·&nbsp;
  <a href="references/atlas/README.md"><strong>Drawing Atlas</strong></a> &nbsp;·&nbsp;
  <a href="assets/style-examples/manifest.md"><strong>Gallery (28 Works)</strong></a>
</p>

<p align="center">
  <kbd>v0.7.0</kbd> &nbsp;
  <kbd>English · العربية</kbd> &nbsp;
  <kbd>2D &amp; Visual 3D</kbd> &nbsp;
  <kbd>12 Phenomenon Cards</kbd> &nbsp;
  <kbd>Drawing Atlas</kbd> &nbsp;
  <kbd>5-Gate Verification</kbd>
</p>

---

**Scientific Geomorphology Illustration (`scientific-geomorphology-illustration`)** is an AI-agent skill package for planning, creating, editing, and reviewing semi-realistic stylized scientific geomorphology illustrations.

Instead of scattering generic scenery or dumping unstyled GIS layers, the skill separates **operation scope**, **input route**, **2D vs. 3D-looking presentation**, **camera geometry**, **canvas sizing**, and **causal-spatial logic**—and backs every step with curated scientific references, an illustrated drawing atlas, and automated verification helpers.

<!-- gallery-preview:start -->
### Selected Product & Trial Examples

| Arid Wadis, Fans & Road Crossings (`SGI-SCI-01`) | Alpine & Valley Transitions | Meander Bend & Oxbow Trials (`SGI-SCI-02`, Gemini) |
|:---:|:---:|:---:|
| <a href="assets/style-examples/dry-wadi-fan-crossing.png"><img src="assets/gallery/thumbs/dry-wadi-fan-crossing.webp" width="280" alt="Illustrated dry wadi outlet, alluvial fan, and aligned road bridge crossing"></a> | <a href="assets/style-examples/mountain-environment.png"><img src="assets/gallery/thumbs/mountain-environment.webp" width="280" alt="Illustrated mountains, glacial valleys, terraces, and drainage"></a> | <a href="assets/style-examples/meander-cutoff-candidate-04.png"><img src="assets/gallery/thumbs/meander-cutoff-candidate-04.webp" width="280" alt="Semi-realistic meandering river with outer cutbank, scroll-bar point bar, and isolated oxbow lake"></a> |

<p align="center">
  <a href="assets/style-examples/manifest.md"><strong>Browse all 28 product &amp; trial examples →</strong></a><br>
  <sub>Includes 20 core environment/human works, the 5-stage <code>SGI-SCI-01</code> wadi/fan trial, and 3 documented <code>SGI-SCI-02</code> meander/oxbow passes generated with the built-in Gemini <code>image-generator</code> tool (<code>1264×848</code>, <code>3:2</code> <code>1K</code>; exact host model version ID undisclosed, direct <code>gemini-nano-banana-2.1</code> API blocked at Free Tier <code>limit: 0</code>). Your brief—not the gallery—governs subject, composition, and canvas size.</sub>
</p>

---
<!-- gallery-preview:end -->

## Core Architecture

### 1. Three Independent Operations (Chosen Before Inputs)

Supplying an image never decides the task on its own. The skill locks the operation scope first so a reference image is never mistaken for an edit target, and a camera shift never turns into a silent redesign.

| Operation | Starting Point | Authorized Scope & Preservation Contract |
|---|---|---|
| **01 · New Scene** | Verbal brief + optional data or style refs | Compose a fresh 2D or 3D-looking illustration inside the agreed geographic domain and canvas size. |
| **02 · Content Edit** | Selected existing image or map sheet | Modify only the requested content/mask while keeping dimensions, viewpoint, margins, and locked features fixed. |
| **03 · Camera Only** | Uploaded or earlier generated scene | Show **the same scene** from a new position, height, gaze, or framing—preserving entity locations, causal links, state, and style with coherent perspective and natural occlusion. |

> **Geometry-faithful camera movement:** Establish the scene reference first (where sea, land, ridges, and harbors sit relative to one another), place and aim the camera inside that frame, then evaluate whole-scene parallax and natural terrain occlusion. A mountain may hide what lies behind it; explicit visibility needs are resolved without rearranging terrain.

---

### 2. Four Input Routes & Independent Presentation

Every route supports either a **2D illustration** (plan, elevation, profile, or cross-section) or a **3D-looking scene** (modeled volume, overlap, eye-level, oblique, or top-down), and neither GIS data nor a DEM forces a 3D view.

| Route | Your Inputs | How the Skill Works |
|---|---|---|
| **1 · Existing Map** | Raster map or scan (georeferenced or not) | Preserves source projection, measured dimensions, borders, graticules, scale bars, and protected text while illustrating requested phenomena inside permitted regions. |
| **2 · Map + Guides** | Existing sheet + river/wadi vectors, polygons, or DEM | Uses vector paths, footprints, and relief as placement guidance rendered cleanly in the house cartoon style—never raw hillshades or GIS layer exports. |
| **3 · Area / GIS to Scene** | Study boundary / shapefile + optional DEM | Builds a new bounded illustration inside the exact area polygon. Pulling the camera back changes framing only and never invents geography outside the boundary. |
| **4 · Free Description** | Words alone + optional style references | Creates 2D diagrams or 3D-looking environments directly from description and targeted scientific research, with no GIS files required. |

---

### 3. What the Skill Adds in `v0.7.0`

| Pillar | Capabilities & Local Assets | Reference |
|---|---|---|
| **Drawing Atlas (`v0.7.0`)** | Wind-relative barchan vs. parabolic dune plates (including negative failure detail), registered A–B plan & cross-section, and 3-stage meander neck cutoff → oxbow lake formation, backed by DEM and MeanderPy scripts. | [references/atlas/README.md](references/atlas/README.md) |
| **Causal-Spatial Reasoning** | Mandatory pre-drawing logic check: source → process → transport/effect → endpoint, conditional dry/seasonal/flood states, neighboring landform interaction, and hazard-aware human siting. | [references/causal-spatial-reasoning.md](references/causal-spatial-reasoning.md) |
| **Phenomena & Verified Sources** | 12 structured YAML landform cards linked to a verified source registry (USGS, NOAA, NSIDC, NPS, BGS, WMO, NASA, GEBCO) with access/licensing metadata. | [references/phenomena/README.md](references/phenomena/README.md) · [references/scientific-sources.md](references/scientific-sources.md) |
| **Visual Style & Color Control** | Deliberate contour linework vs. tonal relief modeling, scene-specific hue/value/saturation separation, and strict **no-unrequested-text** discipline. | [references/visual-style.md](references/visual-style.md) |
| **Canvas & Renderer Preflight** | Screen (`FHD`, `QHD`, `4K UHD`, DCI) & print (`A5–A0` @ PPI) pixel resolver (`resolve_canvas_size.py`), preflighted against the active generator's documented limits (`check_image_model_size.py`) and measured on delivery (`check_dimensions.py`). | [references/canvas-formats.md](references/canvas-formats.md) · [references/image-models-and-sizing.md](references/image-models-and-sizing.md) |
| **5-Gate QA & Map Lock** | Task-scaled acceptance (`Lite` / `Standard` / `Deep`) across Style, Scope/Preservation, Causal Logic, Science, and Delivery (`verify_map_preservation.py`). | [references/execution-protocol.md](references/execution-protocol.md) · [references/quality-checklist.md](references/quality-checklist.md) |

---

### 4. Drawing Atlas Preview (`v0.7.0`)

Both the full repository and the lightweight ZIP bundle include the illustrated teaching plates and terrain construction guides:

| Wind-Relative Dunes | Registered Plan & A–B Section | Meander Cutoff → Oxbow Lake |
|:---:|:---:|:---:|
| <a href="references/atlas/README.md"><img src="references/atlas/dune-pair.svg" width="270" alt="West-wind construction pair comparing bare barchan horns downwind and stabilized parabolic arms upwind"></a> | <a href="references/atlas/README.md"><img src="references/atlas/terrain-section.svg" width="270" alt="Registered valley plan and elevation cross-section sampled along transect A to B"></a> | <a href="references/atlas/README.md"><img src="references/atlas/oxbow-sequence.svg" width="270" alt="Three sequential river panels showing loop constriction, neck cutoff, and plugged oxbow lake"></a> |
| `dune-pair.svg` + `dunes-*.webp` | `draw_terrain_section.py` (DEM + optional PyVista slice) | `oxbow-sequence.svg` + `model_cutoff_guide.py` (MeanderPy) |

---

## Quick Start in Three Steps

1. **Install the skill folder:** Keep the directory intact (including `SKILL.md`, `references/`, `scripts/`, and `assets/`) in your agent environment's skills directory.
2. **Invoke by name & state the operation:** Reference **`scientific-geomorphology-illustration`** and specify whether you want a **New Scene**, **Content Edit**, or **Camera-Only** change.
3. **Supply what matters:** Give the subject, essential features, 2D vs. 3D-looking presentation, camera framing, and target canvas size (or attach the source map/image for edits). The agent resolves missing requirements before calling any renderer.

### Ready-to-Adapt Starter Prompts

<details>
<summary><strong>① Create a new scene from description (4K UHD)</strong></summary>

> Use `scientific-geomorphology-illustration` to create a scientific illustration of an arid mountain front with an alluvial fan, a normally dry wadi, and a small groundwater-fed oasis. Use a 3D-looking elevated oblique view with natural terrain colors and no labels. Target 4K UHD (`3840 × 2160` px). Check native renderer size support and resolve viewpoint, framing, and causal logic with me before rendering.

</details>

<details>
<summary><strong>② Edit part of an existing map or sheet (Pixel-Locked)</strong></summary>

> Use `scientific-geomorphology-illustration` with the attached image as the locked edit target. Add a bridge only where the road crosses the wadi channel. Preserve the exact canvas dimensions, camera/projection, style, margins, labels, and all unrelated features, and verify the road-channel crossing geometry.

</details>

<details>
<summary><strong>③ Change the camera only while preserving the same scene</strong></summary>

> Use `scientific-geomorphology-illustration` with the attached image as the edit target. Change **only the camera**: place it offshore south of the coastline, looking north toward land at a low elevated oblique angle. Keep all landforms, entity locations, causal relationships, canvas dimensions, and house style fixed. Allow natural terrain occlusion while keeping the harbor entrance readable.

</details>

<details>
<summary><strong>④ Generate an atlas guide / DEM cross-section construction sheet</strong></summary>

> Use `scientific-geomorphology-illustration` and `scripts/draw_terrain_section.py` on my local projected GeoTIFF DEM (`local.tif`) between endpoints `A` and `B` to prepare a registered plan and cross-section construction guide, then translate it into a clean 2D scientific illustration with no unrequested text.

</details>

---

## Repository Guide & Verification

| Resource | Purpose |
|---|---|
| [SKILL.md](SKILL.md) | Core agent instructions, workflow routing, and mandatory rules (`v0.7.0`) |
| [README_AR.md](README_AR.md) | Complete Arabic usage guide, installation notes, and version history |
| [index.html](index.html) | Bilingual interactive showcase (`28` works: `SGI-SCI-01` wadi/fan + `SGI-SCI-02` Gemini meander trials, Arabic default + `English ⇄` + Light/Dark) |
| [DEVELOPMENT.md](DEVELOPMENT.md) | Local preview server, validation suite, lightweight ZIP builder, and Git LFS instructions |
| [CHANGELOG.md](CHANGELOG.md) | Full chronological release notes from `v0.1.0` to `v0.7.0` |
| [references/agent-handoff.md](references/agent-handoff.md) | Safe extension points and invariants for contributors and future agents |

Run the package checks locally from the repository root (see [DEVELOPMENT.md](DEVELOPMENT.md) for optional geospatial extras and lightweight profile checks):

```sh
python -B scripts/validate_skill.py
python -B scripts/validate_scientific_registry.py
python -B -m unittest discover -s tests -v
node --check web/i18n.js
node --check web/site.js
```

> **Requirements & honest scope:** This repository is an instruction, scientific-reference, and verification package; rendering actual artwork requires an image-generation or editing tool in your agent session. Visual depth (`3D-looking`) produces a 2D picture rather than an editable 3D mesh unless separately requested. Structural validators verify files, hashes, sizing helpers, and preservation masks; scientific accuracy and visual fidelity always require direct inspection of the rendered output.

---

<p align="center">
  <a href="https://github.com/ahmadibrahim4geo"><img src="assets/branding/ahmad-logo.svg" width="96" alt="Ahmad Ibrahim logo"></a><br>
  <strong>Created &amp; developed by <a href="https://github.com/ahmadibrahim4geo">Ahmad Ibrahim</a></strong><br>
  <sub><a href="#top">Back to top ↑</a> · Branding, example artwork, and external scientific sources retain their respective rights and usage terms.</sub>
</p>
