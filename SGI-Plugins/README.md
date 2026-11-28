# Scientific Geomorphology Illustration plugin

Build from the repository root with Python 3.12 or later and a Pillow build with WebP support.

```sh
python -m pip install -r requirements.txt
python -B scripts/build_plugin.py
```

The output is `SGI-Plugins/scientific-geomorphology-illustration/`. It contains the portable Agent Plugins manifest, Codex and Claude compatibility manifests, a Gemini CLI extension manifest, the current SGI logo, and one self-contained skill under `skills/scientific-geomorphology-illustration/`. Its teaching plates are included. The product gallery retains the descriptions of the full repository's examples.

ZIP archives are in `SGI-Plugins/artifacts/`. Use `sgi-plugin-<version>.zip` for a host that imports plugin packages. Use `sgi-skill-<version>.zip` for a host that imports standalone Agent Skills. Each archive has the appropriate manifest or SKILL.md at its root.

Successful [GitHub Actions runs](https://github.com/ahmadibrahim4geo/SGI/actions/workflows/verify.yml) also provide both archives in the `sgi-build` artifact.

In SGI 0.14.0, open `interactive-workflow/index.html` inside the packaged skill to see the island camera guide, eight illustrated scientific representations, and the valley style examples offline. Use the agent chat to describe the scene, confirm the drawing choices, and supply authorized GIS data or a protected source image.

| Host | Load the built package |
|---|---|
| Codex desktop | Build first, then open the Plugins Directory and choose the repository marketplace **SGI**. Install the plugin and verify skill discovery in a new chat. |
| Codex CLI | Register this repository with `codex plugin marketplace add .`, then list the available entries with `codex plugin list --marketplace sgi-local-plugins --available --json`. |
| Claude Code | Run `claude --plugin-dir ./SGI-Plugins/scientific-geomorphology-illustration` from the repository root. |
| Gemini CLI | Run `gemini extensions link ./SGI-Plugins/scientific-geomorphology-illustration` from the repository root. |
| Other Agent Skills hosts | Import the standalone skill ZIP through the host's supported skill installation flow. |

The image tool comes from the active host. Example credits identify where that artwork was created. The package includes local construction helpers for projected DEMs and optional MeanderPy and PyVista workflows.

After editing the canonical skill, run the builder again. The guide illustrates choices for the conversation. To update its artwork or browser views, run these commands from the source repository:

```sh
node interactive-workflow/build_standalone.cjs
python -B scripts/build_representation_cards.py
python -B scripts/build_interactive_chat.py interactive-workflow/chat-preview.html
python -B scripts/build_plugin.py
```

The builder checks the sources of both browser views and the recorded hashes of the previously generated package. Edits inside the generated package cause a conflict so they can be moved back to the canonical source. `python -B scripts/build_plugin.py --check` checks the generated payload and archives.

Package tests and archive readback establish the files and entry points. Installation and image generation in each target host need a host session. The report at `artifacts/build-report.json` records those outcomes.

The folder layout follows the GIS Development Skills packaging approach. SGI maintains its own manifests and source list. Format references are the [OpenAI packaging guide](https://developers.openai.com/plugins/build/plugins), [Claude manifest reference](https://code.claude.com/docs/en/plugins/manifest-reference) and [Gemini extension reference](https://geminicli.com/docs/extensions/reference/).
