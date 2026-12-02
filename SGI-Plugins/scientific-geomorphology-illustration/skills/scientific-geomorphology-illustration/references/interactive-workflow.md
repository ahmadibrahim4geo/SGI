# SGI visual guide and conversation workflow

Resolve choices and perform the drawing in the conversation. Use [the visual guide](../interactive-workflow/index.html) to illustrate the questions. The [conversation fragment](../interactive-workflow/chat-preview.html) shows the same guide when an inline surface is available.

## Explain the camera

The plan map shows the island from above, with C at the observer, T at the aim point and a cone drawn to the selected forward range. The 3D preview follows the position, heading, height, tilt and field of view. Its cutaway removes the terrain in front of a perpendicular plane at the aim point. The cut face depicts the illustrative surface and a simple base.

The island and its coordinates are teaching material. The agent interprets what the user specifies in relation to the actual subject. In particular, a camera **from the west** stands west of the subject and normally looks east. Interpret a distance as horizontal distance to the aim unless the user specifies another measurement. Ask separately about height above the observer’s ground, downward or upward tilt, field of view and the forward extent they want shown. Forward range describes desired coverage. Occlusion depends on the actual scene.

For a fixed-view conversion or a protected map, preserve the original view. Apply a new camera only to the user's scene when the requested operation calls for framing or explicitly changes the viewpoint. Use the actual DEM or spatial reference when supplied.

## Explain style and representation

Use the common valley illustrations to compare styles. The representation cards use examples chosen to explain each form. When advising on a user’s request, describe the form and connect it to their subject.

| Form | Teaching example |
|---|---|
| Standard scientific drawing (2D) | Barchan and parabolic dunes from the [dune atlas](atlas/README.md) |
| Panorama | Coastal environment from the SGI project gallery |
| Plan view | An original conceptual delta with north up and distributaries entering the sea |
| Block diagram | An original terrain block with a volcanic cone and exposed sides |
| Cutaway | SGI’s karst illustration showing caves and surface features |
| Process sequence | The [oxbow plate](atlas/oxbow-illustrated.webp) showing the bend, neck cutoff and isolated lake |
| Shaded relief | An original synthetic glacial trough with directional illumination |
| Annotated panorama | The SGI valley plate with leaders for the headwater, rock bench and meander |

For a sequence, identify the actual process and its stages. The river example demonstrates sequence as a form. A different user subject may call for a different process. Ask about labels only when they affect the drawing.

## Keep the scene brief in the agent

Use the agent’s existing scene commands internally when helpful. The HTML is a guide to explain choices. The agent collects confirmed values from the conversation and binds the original sources to the request. This example specifies a west-side view for a coastal scene.

```json
{
  "operation": "new-scene",
  "brief": {"subject": "Sea arch and coastal cliff", "purpose": "Show the arch opening and wave-cut platform"},
  "observer_side": "west",
  "camera": {"horizontal_distance_m": 620, "height_agl_m": 75, "pitch_down_deg": 12, "left_offset_deg": 26, "right_offset_deg": 26, "view_range_m": 1400},
  "representation": {"type": "panorama"},
  "screen_size": "4K",
  "orientation": "landscape"
}
```

```powershell
node interactive-workflow/scene-session.mjs prepare intake.json > scene.json
node interactive-workflow/scene-session.mjs brief scene.json > drawing-brief.json
```

Use `camera_intent` to distinguish explicit choices from fallback values. The angle `azimuth_deg` is clockwise from north and records gaze direction. A positive `pitch_down_deg` aims below horizontal. In a style-only or protected-map operation, the brief preserves the established view.

Keep the original image or map as the authoritative source and preserve its measured canvas when needed. For artistic revisions, use the current rendition in the conversation or the authorized project path. Record real outputs with their measured dimensions and relevant source bindings. The [agent dialogue](../agents/drawing-dialogue.md) covers the viewpoint and protected-map review.

## GIS inputs for chat and local agents

Accept GeoTIFF, GeoJSON, zipped Shapefile and GeoPackage as original chat attachments. On a local agent, read the authorized file or project folder, including a File Geodatabase as a `.gdb` directory. Preserve the Shapefile sidecars and confirm only the roles or elevation units that matter for the drawing.

The agent can use GDAL to inventory or prepare actual data from the authorized path.

```powershell
python -B scripts/import_scene_gis.py "path/to/project/gis" --dem elevation.tif > gis-inventory.json
```

Pass the inventory to the intake as `gis_inventory`. Use `gis_roles` to select layer roles such as `{"boundary.geojson":"study-area"}`. Keep source CRS, layer names, coverage and NoData. Use `--confirm-meters` only when elevation units are known and absent from the metadata.

## Conversation contract

The Node helpers accept structured choices extracted by the drawing agent. The user can give an ordinary request in any supported conversation language. Keep the exact request in `user_request` and record each directive or prohibition as its own constraint. Preserve unusual directives under a meaningful path and use `user_reference` for their original wording. The [scene schema](../interactive-workflow/scene.schema.json) describes the v2 session. The helpers read v1 sessions and retain previously saved artwork as legacy records until explicitly selected or verified.

| Command | Purpose |
| --- | --- |
| `prepare intake.json` | Bind task, operation, input route, assets, full request, science graph and constraints. |
| `brief scene.json` | Inspect contract readiness, requested and resolved intent, and the separately identified preview. |
| `delta scene.json change.json` | Apply exact `allowed_paths`, a matching `base_revision`, an operation and any explicitly replaced constraint IDs. |
| `merge scene.json studio.json` | Apply approved guide choices from the matching revision, including camera provenance. |
| `preflight scene.json capability.json` | Compare with an active tool and its exact size result. |
| `review-mask scene.json reviewed-mask.json` | Bind inspected source and mask files to the current revision using the recorded authorization and registration. |
| `record scene.json rendition.json` | Measure a local candidate when given `file` and retain its evidence, including optional `source_file` and `mask_file`. |
| `reopen scene.json [--legacy]` | Use an accepted output or explicitly select the previously saved legacy artwork. |

Use `node interactive-workflow/scene-session.mjs` followed by a command. The optional `SGI_PYTHON` variable points to a Python executable with Pillow. A host adapter invokes `executeDrawing` with the real tool, passes its existing size-check output, and keeps the dispatch result for `recordRendition`. The CLI records candidates and file checks. For final programmatic acceptance, pass the live dispatch record or a trusted host checker for tool and geometry evidence. Visual and scientific verdicts still depend on inspection of the artwork by the specified reviewer. A host with neither local tools nor a programmatic adapter can follow the same [execution protocol](execution-protocol.md) in conversation.

For example, a prior ban on arrows can be revised with the same `text.arrows` path and `replaces` set to the earlier constraint ID. Set `operator` to `eq` and `value` to a single permitted arrow in a representation that also records total arrow count and contents. A separate rule excluding labels keeps its original strength and source.
