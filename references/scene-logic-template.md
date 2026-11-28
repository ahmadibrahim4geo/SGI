# Scene Logic Brief — compact agent worksheet

Complete internally **before** making a new multi-feature image or editing any hydrology/infrastructure/landform interaction. This is a practical planning artifact, **not a request to expose private reasoning**; it can be summarized in one or two user-facing sentences if helpful. Omit empty categories rather than inventing answers.

```text
SCENE: [working name, conceptual or real-place]
INPUT ROUTE: [existing map / map + guides / area-to-scene / free scene]
OPERATION / IMAGE ROLES: [new scene / content edit / camera only; target vs reference images]
SIZE CONTRACT: [existing measured canvas OR resolved new paper/custom size]
INTAKE STATUS: [questions resolved before rendering; local-data availability if useful]
PRESENTATION: [2D drawing / 3D-looking scene / inherit existing sheet]
SPATIAL SCOPE: [OPEN SCENE / BOUNDED AREA; source of geographic/edit boundary]
CAMERA / VIEW: [eye-level / elevated oblique / straight-down / profile/section / inherit base]
ANGLE / FRAMING: [downward angle if relevant; close/medium/wide or bounded coverage]
SCENE REFERENCE: [orientation source; fixed feature locations/sea-land sides;
                  heights/depth order; camera site and target in that frame]
VIEWPOINT EDIT, IF ANY: [selected base identity/measured size; operation; camera-from vs gaze;
                        frame/source; relative change vs target pose; requested vs sent settings]
PRESERVE / VISIBILITY: [fixed scene entity IDs/links; only explicitly required visible parts;
                       expected blockers and actual visible/partly occluded/not visible/uncertain]
VISUAL STYLE: [profile ID; requested realism level or default 60%; selected 2D or modeled treatment]
PALETTE / DETAIL BUDGET: [colors; primary diagnostics, supporting features and quiet context; final viewing scale]
ENVIRONMENT SELECTION: [required, supporting, optional; incompatible alternatives and schematic transitions]
EDIT CONTRACT: [ADD / DELETE / EDIT / LOCK / NO LABEL / SIZE]
MAP INPUT, IF ANY: [base/style roles; panels; projection status; see map-edit-contract-template.md]
CONTEXT / TIME: [climate, season, ordinary vs flood/disaster, schematic assumptions]
CORE FEATURES: [landforms + natural processes + human uses]
SOURCE EVIDENCE (when it affects drawing): [source ID or URL, evidence role,
  specific feature/relationship/state supported, place/time, uncertain points]

RELATIONSHIPS (3–10 significant connections only):
- [Source/process] --[directed relationship]--> [recipient/form]
- [Natural feature] --[crosses/interacts with]--> [human feature]
- [Activity] --[fed by / discharges to / serves]--> [source/destination]

SPATIAL CHECK: [upstream/downstream; high/low; shore/shelf/slope; near/far;
                overlaps or remains separate; actual crossings]
VISIBLE DIAGNOSTIC, IF NEEDED: [feature and location in the requested view;
  what stays in place across a section or sequence; observation on the finished image]
NEIGHBOR INTERACTIONS: [deposition, erosion, merging, drainage, plants, risks]
ADDITION EFFECTS: [new feature; affected upstream/downstream, material/ecology/infrastructure links; time/state; protected elements]
HUMAN-SITING CHECK: [opportunity, infrastructure, access, constraints, hazard]
CONNECTION CHECK: [all required endpoints and transitions visible]
VISUAL CHECK: [feature scale, clean illustration, no photoreal, no text]
UNCERTAIN POINT: [search / user file / safe conceptual simplification]
REVISION TARGET: [smallest scoped fix if any gate fails]
```

## Minimal hypothetical example — do not treat as fixed scenery

```text
SCENE: desert valley with a road and settlement; illustrative
CONTEXT: normally dry wadi, episodic storm event; lake spring-fed
RELATIONSHIPS:
- mountainous catchment --occasional runoff--> wadi
- wadi --crosses under bridge at aligned opening--> receiving plain
- settlement --road access--> main road
- well --water supply--> settlement
SPATIAL CHECK: channel and crossing align; no road-dead-end; lower outlet
HUMAN-SITING CHECK: housing on a stable terrace away from active channel
VISUAL CHECK: chosen 2D/profile view or agreed 3D-looking camera; clean landforms, no labels, preserve canvas
```

A particular scene can choose a **different** plausible flow destination, landscape age or human activity. The point is to check dependencies, not impose the above plot.

For complex scenes or durable handoff, optional structured notes can hold `features` (stable IDs), `spatial_relations` (from/relation/to), `process_links` (input/process/receiver), `states` (by feature), `protected_regions` (scope and lock), `style_reference` (role and identity), `source_evidence` (claim/support/limits) and `uncertainty`. The short worksheet above is sufficient for ordinary work.

## Structured entries for a scene that needs continuity

Use `entities` and `relations` in the scene contract. For each entity record `id`, `kind`, `role`, `certainty`, stage, seasonal state, location or relative placement, visibility priority and relevant scientific source. For each directed relation record `from`, `to`, `type`, `visibility` (required, optional or forbidden) and the condition, direction and visible diagnostic where applicable. Set `method` and `validity` only with a source review or geometry basis. Retain the same IDs when changing a camera or illustrating another stage. A contradicted relation is a preflight conflict.
