# Execution, evidence and scoped repair

Use this reference for multi-step illustration work, camera changes, protected-map edits or a failed acceptance check. For a small reversible edit, keep the same logic in a brief checklist without creating working files. This protocol coordinates the existing drawing workflow and five quality gates; it does not add an input route or replace intake, scientific reasoning or style guidance.

## Scale the record

| Effort | Typical trigger | Useful record |
|---|---|---|
| Lite | One localized edit with settled requirements | Requested change, inherited locks, observed check and remaining uncertainty in a few lines |
| Standard | New composition with several requirements, related edits, or a camera change | Short acceptance checklist, selected source/candidate identities, evidence and any repair notes |
| Deep | Multiple map panels, exact preservation, or a long sequence of dependent edits | Persistent session record with panel/mask scope, checkpoints, decisions, evidence and next action |

Choose effort from the actual preservation and verification needs. CAMERA ONLY still means the same selected scene at every effort level. A conceptual new scene does not become a data-processing task because its record is longer. Use an existing project journal when available; avoid parallel PLAN/DECISIONS/EVIDENCE files that duplicate it. Keep execution notes outside the artwork and product-example gallery.

## Define the checks before the first render

1. Recover the chosen operation, source roles, settled drawing brief and applicable locks. Resolve only material unknowns under `intake-and-four-modes.md`; research-only and skill-maintenance requests need no image size or rendering.
2. Select a few concrete acceptance criteria from the brief and `quality-checklist.md`. Cover every binding request and lock, grouping related requirements where useful. State the check for each criterion before making a candidate. Track conditional checks only when applicable; explain exclusions that could otherwise hide a requirement.
3. Inspect the actual source and tool capabilities. Check native size feasibility using `image-models-and-sizing.md` before rendering. Keep the selected base identifiable through a path, attachment identifier or other stable reference. Record the chosen tool, renderer ID when exposed, requested size, sent sizing parameters and measured candidate/final sizes when files exist. Use hashes when needed to disambiguate versions or exact preservation, without making them a universal input requirement.
4. Reuse the relevant existing reasoning, map, camera and verification references. Scientific uncertainties call for appropriate scientific sources; a custom helper or integration may call for code/documentation research. Neither GitHub search nor Blender is a prerequisite for ordinary illustration. Use an actual 3D-model workflow only when that deliverable is requested.
5. For multi-pass work, state the next small step, its check and a modest attempt/time budget suited to the task and available tools. Inherit any user-set limit. No separate approval is needed for already authorized reversible steps; the record does not authorize extra cost, new external actions or wider edits.

## Render, inspect, repair, recheck

- Inspect the actual output at whole-image scale and at the detail needed for the critical relationships, text, boundaries and locks. A source named in a prompt is not proof that it was supplied as the edit target; record what was actually sent when the tool exposes it.
- Apply the five gates in `quality-checklist.md`. The chosen style guides treatment within the user contract and scientific limits. Every applicable gate must pass. Do not trade preservation or scientific logic for a prettier candidate.
- For a failed check, record the observed defect, one suspected cause and a small probe/comparison that could distinguish it. Change the smallest authorized part or rendering instruction that addresses that cause. Preserve the base and last acceptable checkpoint; verify a replacement by reading it back.
- After repair, repeat the failed check and the checks the repair could disturb. A full-frame rerender can affect the whole scene, so prior candidate results do not automatically apply to it. Recheck the artifact actually delivered, including each format for which preservation is claimed.
- If the same technique fails the same criterion twice, reassess the method, tool limits and evidence before another attempt. Changing adjectives alone is not a new method. Continue only with an evidence-based adjustment within the chosen budget. At a hard tool limit or an exhausted budget, report the failed criterion and useful options; retain the candidate as unaccepted where appropriate. Do not silently switch source, redesign the scene, relax locks or start an unbounded retry loop.

### Compare outputs when improving the skill

Keep the brief, renderer, intended size and view comparable. For an edit, identify the actual edit target and state separately what each optional reference contributes to the edit. Inspect the baseline and candidate for the scientific relationships and visual qualities the change targets. When a trial changes several things together, record the observed differences for the combined change. Use this comparison for deliberate development trials. [Skill Creator evaluation workflow](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md) · [ImageGen prompt and image roles](https://github.com/openai/skills/blob/main/skills/.system/imagegen/references/prompting.md)

## Evidence belongs to a criterion and an artifact

Use the acceptance table in `session-capture-template.md` for longer work. Each row identifies a requirement, its actual check, the candidate/final artifact, the observed result and a status:

| Status | Meaning |
|---|---|
| VERIFIED | The applicable check was performed on the identified artifact and supports this criterion within the stated limits |
| PARTIAL | Only part of the requirement was checked or supported; name the gap |
| FAILED | An actual check contradicted the criterion |
| BLOCKED | A required check cannot proceed with available inputs/capabilities; name the blocker |
| NOT RUN | The check has not been performed |
| NOT APPLICABLE | A documented reason makes this check irrelevant to this contract |

Keep evidence types distinct:

- **File/metadata:** `scripts/check_dimensions.py` can establish pixel size, and relevant metadata can be read from the actual file. DPI tags and upscaling do not establish geographic detail.
- **Protected pixels:** `scripts/verify_map_preservation.py` checks an identified source/final pair using a visually reviewed authorization mask. It does not establish all interior geography or scene semantics.
- **Visual/scientific:** inspect actual form, style, drainage, crossings, camera consistency and other requested relationships. Record limitations such as occluded geometry or conceptual placement. Prompt angles alone do not prove a measured camera pose.
- **Skill/package:** validators and unit tests establish their own structural/helper invariants. They do not pass rendered-image cases; those remain NOT RUN until actual images are evaluated.

### Hypothetical camera-only application — not an executed test

For a request to view the same coast from the sea toward land while keeping a harbor entrance readable, check source identity and actual edit-target use, scene relationships and natural occlusion, the requested direction against the established scene frame, entrance readability, style and measured output size. A new attractive coastline fails the same-scene criterion. An entrance hidden by terrain needs a scoped resolution under the camera guide, not a silently relocated harbor. These are planned checks; no result is VERIFIED merely because this example describes it.

## Runtime and host evidence

The five gates use these identifiers in artifact records: A `visual` (style and composition), B `execution` (scope, actual inputs, and source preservation), C `spatial` (causal and functional placement, geometry), D `science` (morphology, process and state), E `delivery` (dimensions, output identity and final recheck). The contract adds a check for every binding constraint to the applicable gate. An approved exception updates the affected constraint and revision. Prior check results remain attached to their original artifact.

Use `candidate → reviewed → accepted` when the checks pass. Retain a rejected, partial or blocked rendition with its measurement and evidence when useful. The last accepted rendition remains available as the next source. A persisted report is a record of a prior check. Read back the actual file and compare its digest when reusing the evidence.

For visual inspection, record the normalized region (left, top, right, bottom), what you observed, the comparison with the selected source when relevant, and the scientific basis when relevant. Whole-image exclusions require an inventory derived from inspecting the whole artifact. A numeric camera value in the prompt or in a reviewer field is a requested setting. Geometry evidence is needed for measured camera claims. For geographic exports check CRS and pixel-to-world transform with an appropriate checker such as GDAL. Hash the source, authorized mask and final map, and keep mask presence, registration review, pixel-check execution and pixel-check result as distinct evidence.

On a host without local tools, retain the attachment/artifact identity, inspect it when visible and link observations to the current revision. State which measurements or protection checks could not run. Send a partial result only when within the request and identify the unresolved criterion.

## Deliver and retain useful learning

Report the result and actual artifact, the significant changes, what was verified, and any material gap. Claim full acceptance only when every applicable criterion is VERIFIED; a draft or partially verified result must be identified as such. Do not claim to have generated an image when the deliverable is only a plan or instruction update.

For interrupted work retain the selected source, latest candidate, completed checks, remaining failures, decisions and next action in the existing session record. Capture reusable lessons under `learning-log.md` only when user-approved or independently grounded; a failed attempt or passing package test alone does not approve an image or establish a universal scene rule.

Design input: the user-supplied AEO v2.0 document, titled `Skill Argon.md`. Execution sizing, acceptance evidence and repair ideas are adapted here to this skill's illustration contracts; that external file is not a runtime dependency.
