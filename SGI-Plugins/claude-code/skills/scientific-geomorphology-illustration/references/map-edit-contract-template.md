# Uploaded-map edit contract

Use `intake-and-four-modes.md` for the pre-render discussion and for sizing new AOI/free-scene canvases. This worksheet is for existing-sheet routes. Use the relevant fields; omit inapplicable ones. This is a practical artifact for scope and verification, not private chain-of-thought. The user's already explicit request is authorization for its ordinary reversible work.

```text
TASK / REVISION:
INPUT ROUTE: [existing raster / raster + drawing guides]
PLACE / STORY: [name, researched phenomena and user priorities]
PREFLIGHT DISCUSSION: [settled requirements and remaining questions; no generation while material answers are missing]
BASE_MAP: [actual file or attachment identifier; why this is the selected base]
INPUT ROLES: [base / style anchor / phenomenon reference / user markup]
SOURCE SHA256: [record before editing, if file accessible]
CANVAS: [measured width × height, orientation, mode, alpha]
DPI / PROFILE: [known values; preserve or requested change; unknown if unavailable]
MAP TYPE: [planimetric / oblique / scan / native layout / vector]
PROJECTION / CRS: [supplied / inferred / unknown, with basis]

REQUESTED CHANGE:
PRESERVE: [frame, margins, labels, scale/compass, linework, features, geometry]
TEXT POLICY: [preserve existing; add/remove only explicitly requested text]
OUTPUT: [original size by default; format; versioned destination]
FIDELITY: [exact protected pixels / native object locks / conceptual redraw]

PANELS:
- [id, purpose, baseline-pixel crop bbox, own projection/view, edit or lock]
AUTHORIZED REGIONS:
- [panel + permitted land / sea / ice / atmosphere / named local region]
LOCKED OVERLAYS: [internal labels, coastline, islands, graticule, other features]
MASK: [actual path, original canvas size, white=edit / black=protect]
REGISTRATION: [preview/crop scale and offset; corresponding geometry anchors]

ENVIRONMENTS: [selected features, scale, transitions, key relationships]
STYLE: [approved/candidate reference and transferable visual attributes]
LOCAL DATA: [asked/provided/none; user-preferred DEM/layers before downloads]
GUIDE MEANING: [each layer as path / footprint / feature location / terrain]
DATA / UNCERTAINTY: [placement vs shape guidance; no invented precision]
TOOLS: [supported image edit route; available exact-protection capability]

CHECKS:
- final dimensions and requested metadata
- protected pixels / objects, using the reviewed mask / native layer scope
- geography, source projection/view, main panel and every inset
- style, scale and source→process→consequence relationships
- exact saved file identity; VERIFIED / FAILED / NOT RUN outcomes
```

## Image-edit prompt scaffold

```text
Edit target: Image 1 is the authoritative uploaded map.
Style only, if provided: Image 2 teaches clean illustrated contours and smooth color.
Change: [requested environment artwork and authorized region].
Geometry: retain Image 1's projection/view, coastlines, islands, rivers and panel layout.
Preserve: [specific locked furniture, internal linework, labels and other regions].
Scale: [world/regional/local level and appropriate generalization].
Text: preserve existing text; no new text or arrows unless listed here.
Science: [brief observable process / location / connection constraints].
Output: retain base canvas/aspect; no cropping or non-uniform stretching.
```

Adapt to the tool's supported inputs. Do not send an unavailable reference or describe the prompt's output-size line as a guaranteed tool parameter. A prompt is followed by actual-file checks, not used as evidence of preservation.
