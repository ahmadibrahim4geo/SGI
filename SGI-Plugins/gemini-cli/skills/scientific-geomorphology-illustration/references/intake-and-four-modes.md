# Intake, four input routes, drawing presentation and output size

Read `adaptive-drawing-dialogue.md` to bundle unresolved subject, scope, dimensions, style, palette and detail questions. Read `illustration-style-system.md` for bilingual styles and the unqualified realistic default of 60%. Inherit explicit answers and existing-scene settings.

Use for actual drawing/editing requests. The user's goal is a scientific-cartoon picture; GIS files are optional information that can save research, tracing and downloads. A product example does not restrict the subject.

## Identify the operation and image role first

- **NEW SCENE:** create a new composition within the user's subject, requirements and any supplied geographic/data constraints. Reference images can guide appearance or content without becoming a locked source scene.
- **CONTENT EDIT:** the selected existing image is the edit target; change only the requested content and retain its camera/view unless explicitly changed too.
- **CAMERA ONLY:** an uploaded or previously generated image is the selected edit target. Continue with `viewpoint-reframing.md` to change its camera while retaining the same scene. Do not start a new phenomena selection, invent a replacement composition, ask for new-image size or require another 2D/3D choice when those are inherited.

File availability does not choose the operation. Determine whether each image is an edit target, a reference or an annotation. If the request explicitly combines content and camera changes, record both scopes. The four input routes remain unchanged; a camera-only scene image does not trigger the ordinary map-content research/redrawing recipe merely because it is a raster input.

## Ask before drawing, only about missing information

Begin with a concise account of what the user supplied and wants. Use available chat/question tools for material unknowns; wait for the answer before image generation. Inspect files and research while waiting. Existing instructions and answers remain valid across turns.

For a named place, identify it from supplied text/outline when reasonably possible, state uncertainty and confirm material ambiguity. Then research and propose important features with approximate distribution. Ask which matter for the intended story; do not quiz the user on all local landforms.

For routes 1–3, when useful and not already answered:
> هل لديك طبقات محلية تحدد الأنهار أو الأودية أو المنخفضات، أو نموذج ارتفاع رقمي تحب نستفيد منه؟ يمكننا العمل أيضًا دون بيانات إضافية.

Prefer their relevant files over a new download. Asking about DEM is not requiring one. Do not ask for GIS for a purely conceptual free scene unless the user requests data-backed location/relief.

Resolve scene-changing ambiguities such as normally dry versus flood state, whether a polygon is river water or a drainage basin, and a requested new viewpoint. Questions already answered by the brief or actual file metadata are not repeated.

## Drawing presentation — a separate choice from input route
For a new illustration, resolve **2D drawing** versus **3D-looking scene** from the user's request. If neither is clear, ask before rendering:
> تحب طريقة الرسم تكون ثنائية الأبعاد، أم مشهدًا يبدو ثلاثي الأبعاد بالأسلوب الكرتوني؟

- **2D:** use the agreed flat/plan view, elevation, profile or section. Show the scientific relationships with readable shapes and clean colors; do not introduce a 45° volumetric panorama or a horizon by default.
- **3D-looking:** use modeled landforms, overlap and a consistent perspective/oblique/axonometric view to show depth, preserving the clean cartoon style. Resolve the camera and framing separately as below; a 3D-looking image can also be viewed from eye level or straight down.
- Either mode may use words alone or optional data guides. GIS/DEM does not force 3D; absence of data does not force 2D. A PNG/JPEG still image can depict either mode. An editable 3D mesh/interactive scene is a separate output request.
- Do not repeat the question if the mode is already specified. For an existing sheet, inherit its view and preserve its layout; do not turn a local illustration edit into a whole-sheet presentation change.
- Paper dimensions (width × height) and print resolution are separate from drawing presentation. Resolve both when missing.

## Camera, framing and drawing boundary
Before a **new** drawing, resolve the missing camera/view and framing choices using `camera-and-framing.md`. Ask concisely, alongside any other missing requirements:
> تحب نشوف المشهد من مستوى العين والمشهد أمامك، أم من أعلى بزاوية مائلة، أم رأسيًا من فوق؟ ولو مائلًا، ما الزاوية المطلوبة أو درجة الميل؟ وتفضّل لقطة قريبة، متوسطة، أم واسعة؟ ويمكن تحديد ارتفاع/مسافة أو مساحة تغطية إذا عندك قيم معينة.

Accept intuitive answers, references or a delegated choice; do not require camera measurements from a nontechnical user. State any delegated choice before rendering. Eye-level horizontal viewing and straight-down viewing do not mean landscape/portrait paper orientation. Scientific profiles/sections keep their own agreed diagram view.

Determine spatial scope from the task:
- **OPEN SCENE:** generic environment/phenomenon with no specified geographic boundary. Framing may include more context when wider coverage is chosen.
- **BOUNDED AREA:** a specified country/region, AOI or drawing/edit boundary. Preserve that domain regardless of camera distance or angle; do not expand it to fill the frame or to include more features. Use the actual area boundary when available, not just its rectangular bounding box.
- Existing sheets inherit view, geographic coverage and protected content. Do not ask for a new camera for an ordinary local edit. A wider camera never grants permission to redraw outside the existing edit scope.

An explicit request to change an existing image's viewpoint uses `viewpoint-reframing.md` within the relevant route. Resolve its target and affected locks before rendering; the same-view sheet rules below govern ordinary map-content edits, not an explicitly scoped derived view.

## Route 1 — Illustrate an existing raster map

- Accept a georeferenced raster, ordinary PNG/JPEG, scan or map image. The original sheet remains the edit target even if it lacks CRS metadata.
- Measure its actual canvas. Protect dimensions, aspect, orientation, borders, coordinates/graticule, text, scale, inset positions and all unrequested content.
- Research the named region and requested phenomena from credible sources, then illustrate them inside the permitted areas.
- Do not demand DEM, shapefiles, an exact AOI or georeferencing before ordinary conceptual illustration. If a particular placement cannot be inferred reliably, discuss that point or use an explicitly understood approximation.
- See `uploaded-map-workflow.md`. Do not tilt a planimetric sheet as part of an ordinary content edit; an explicit view-change request follows `viewpoint-reframing.md` and resolves affected locks.

## Route 2 — Same sheet plus geographic drawing guides

- Use the user's line/polygon/point/DEM information to reduce guessing and manual tracing. Record what each guide means.
- A river line guides the illustrated river's route; a river polygon guides its footprint; depression points/areas guide the corresponding relief depiction.
- Render these as features in the house drawing language. Merely displaying/exporting colored GIS layers is not the requested illustration.
- Match guides to the existing sheet as well as the task requires. Exact-coordinate claims need an established mapping; approximate drawing can use an explained visual fit. Do not silently move the original sheet to fit the data.
- If guides conflict with the base, explain the specific conflict and resolve it within the user's scope. See `data-and-terrain.md`.

## Route 3 — Area/GIS to a new illustration

- The user supplies an area boundary/shapefile or GIS layers without an image. Confirm the area/story, 2D or 3D-looking presentation, and new-canvas size.
- With AOI alone, use its boundary as the drawing limit and research as composition guidance. A 2D boundary contains no terrain heights; do not invent data-derived elevation claims. A conceptual relief scene can proceed without DEM after its nature is understood.
- With a relevant local DEM, use its relief to inform the terrain shape and the placing of supplied rivers/lakes/depressions. A coarse construction render/mesh may assist if supported tools are available.
- For 2D, compose the agreed flat/profile/sectional illustration; for 3D-looking, compose the agreed depth view. Map all used guides consistently into that view and apply clean illustrated contours/colors.
- Deliver the requested illustrated picture in the selected presentation. Only promise an editable mesh, interactive scene or geographic 3D export when explicitly requested and supported.

## Route 4 — Freely described scene in 2D or 3D-looking presentation

- Let the user's subject and composition lead, even when no packaged example matches.
- A description alone is sufficient input for either presentation. Follow the selected 2D drawing or 3D-looking scene treatment in `visual-style.md`; retain the house style.
- Do not ask for a photo, shapefile, AOI or DEM just because the user asks for a 3D-looking picture. Files are optional guides when independently useful, not prerequisites for visual depth.
- Resolve any missing presentation choice, camera/framing, new-image size and important scientific/scene details. Research unfamiliar phenomena through `phenomenon-research.md` and `scientific-sources.md`.
- Draw without GIS files or DEM when none are needed. Do not add a geographic data requirement or download step.

## Size contract

**Existing image:** use its measured width and height. Retain known DPI/profile metadata where required. A requested new print export is a separate size choice.

**New image:** use `canvas-formats.md` to present a short, relevant choice of screen, print or custom formats when the size is missing. Accept a selected named standard or explicit width × height. For print, resolve paper orientation and density. When a user delegates a missing choice, state the selected format and pixels before rendering. Use a product example's dimensions only if the user explicitly requests a size match.

Convert a print size to pixels before rendering. Verify that the active generator and operation can request the selected size using `image-models-and-sizing.md`. Resolve any mismatch before generation and measure the saved file.

## Compact drawing brief

Use relevant fields, not a bureaucratic approval form:

```text
ROUTE: existing raster / raster + guides / AOI-to-scene / free scene
OPERATION / IMAGE ROLES: [new scene / content edit / camera only; selected target vs references]
SUBJECT / PLACE: [supplied or inferred; uncertainty and scope]
PHENOMENA / STORY: [user choices plus researched suggestions]
STYLE / REALISM: [profile ID; explicit level or realistic default 60%; inherited style for edits]
PALETTE / DETAIL: [material colors or user palette; density, focal priorities and final viewing scale]
ENVIRONMENT COVERAGE: [primary/supporting/optional features; compatibility, alternatives and omissions]
STATE: [dry / moist / seasonal / flood / geological time as relevant]
BASE / LOCKS: [existing sheet and measured size, if any]
NEW CANVAS: [chosen screen standard, paper format, or custom; width × height in px; print units/orientation/PPI when applicable]
LOCAL DATA: [asked/provided/none; roles of vector/DEM files]
GUIDANCE LEVEL: [placement / terrain shape / quantitative only if requested]
PRESENTATION: [2D drawing / 3D-looking scene / inherit existing sheet]
SPATIAL SCOPE: [OPEN SCENE / BOUNDED AREA; boundary source and protected outside]
VIEW: [inherit base / eye-level / elevated oblique / straight-down / profile/section]
ANGLE: [downward from horizontal; degrees or intuitive choice; if applicable]
FRAMING / COVERAGE: [close/medium/wide or specified extent; always within boundary]
CAMERA DETAILS: [height, target distance, direction, projection/FOV only if useful and known]
RESEARCH: [actual sources used, key morphology/process cues]
UNRESOLVED: [material questions; do not generate until resolved]
DELIVERABLE: [illustrated picture, format/path; extra outputs only if requested]
```

Share a short drawing plan once the requirements are clear. The user's already specific request can establish agreement; do not create repeated permission gates for routine authorized work.

Choose the operation and authorized change scopes using the [drawing dialogue](../agents/drawing-dialogue.md). The four routes describe asset inputs. A protected sheet is a target role within a map route. A later authorized style, content, camera or output change carries the same scene and retains all unrelated constraints.
