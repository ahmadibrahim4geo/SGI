# SGI plugin build plan

The canonical skill stays at the repository root. The builder exports its current resources into one shared payload under `skills/scientific-geomorphology-illustration/`. The native manifests share one name and version so the hosts load the same development.

1. Record platform attribution in the artwork registry. Keep the ChatGPT gallery and Gemini trials discoverable from the English and Arabic interfaces.
2. Copy the current SGI icon and logo into the plugin's assets. Use the same brand files as the repository and showcase.
3. Build the portable manifest and Codex/Claude compatibility manifests, plus the Gemini CLI extension entry point.
4. Export plugin and standalone-skill archives. Verify their paths, file hashes, skill resources and identity. Check that edits to a generated tree are detected before rebuilding it.
5. Load each native package in its target host and verify skill discovery and a drawing request. The build report marks this step NOT RUN until an actual target-host session establishes it.

`plugin.json` is the source manifest. The version must match the canonical SKILL.md. Build the generated directory and ZIPs locally or download the ZIPs from a successful [GitHub Actions run](https://github.com/ahmadibrahim4geo/SGI/actions/workflows/verify.yml). Use the [package guide](../SGI-Plugins/README.md) for commands and installation steps.
