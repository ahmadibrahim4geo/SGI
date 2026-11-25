# Baseline for the scientific sources upgrade

Recorded on 2026-11-21 from the local v0.6.7 working tree on `main`, at Git commit `e023a7b8a3434300fca59b2b09e75ba912ccce68`. The change is local. Upload and publication await a separate user instruction.

Pre-existing working-tree edits covered `CHANGELOG.md`, `README.md`, `README_AR.md`, `SKILL.md`, `references/learning-log.md`, `references/quality-checklist.md`, `references/session-capture-template.md` and `scripts/validate_skill.py`. `references/execution-protocol.md` was already present as an untracked file. The upgrade builds on that state.

| Area | Direct local observation |
|---|---|
| Workflow | Three operations, four input routes, 2D/3D-looking output, geographic bounds, existing-map locks, viewpoint handling, style-first guidance and a five-gate QA process |
| Science | Fifteen source entries, a proportional research procedure and a minimum phenomenon-card template |
| Product media | All three metadata files, 20 original PNGs, one optional PNG preview, 20 gallery WebPs and 20 WebP thumbnails |
| Package validator | PASS using Python 3.14 and Pillow. Validated 20 original files and one preview against the existing catalog, including PNG integrity, dimensions and SHA-256 |
| Unit tests | PASS. 27 tests, covering protected-pixel map edits and product-catalog integrity |
| JavaScript syntax | PASS. `node --check web/i18n.js` and `node --check web/site.js` |
| Visual and scientific fidelity | NOT RUN for the baseline. Script results establish file and helper behavior |

The archive discussed in the proposal is a separate snapshot. Its reported missing catalog files are present locally. The lightweight distribution is an explicit profile so omitted assets cannot silently downgrade a broken full package.
