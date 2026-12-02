# SGI plugin source

The canonical skill and its version stay in `SKILL.md`. The builder exports its instructions and resources into the same `skills/scientific-geomorphology-illustration/` layout in every package. `plugin.json` here supplies shared metadata and OpenAI presentation. The builder derives the output version and creates each platform's manifest and marketplace.

1. Record platform attribution in the artwork registry. Keep the ChatGPT gallery and Gemini trials discoverable from the English and Arabic interfaces.
2. Copy the current SGI icon and logo into the plugin's assets. Use the same brand files as the repository and showcase.
3. Build the portable manifest and Codex/Claude compatibility manifests, plus the Gemini CLI extension entry point.
4. Export plugin and standalone-skill archives. Verify their paths, file hashes, skill resources and identity. Check that edits to a generated tree are detected before rebuilding it.
5. Load each native package in its target host and verify skill discovery and a drawing request. The build report marks this step NOT RUN until an actual target-host session establishes it.

The generated `SGI-Plugins` directories and the marketplace JSON files are tracked for direct installation. Local ZIPs are generated separately. Use the [package guide](../SGI-Plugins/README.md) for installation and the [GitHub Actions runs](https://github.com/ahmadibrahim4geo/SGI/actions/workflows/verify.yml) for the latest build artifacts.
