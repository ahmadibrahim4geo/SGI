# Local development

[English README](README.md) · [Arabic usage guide](GUIDE_AR.md)

The showcase and camera guide are static. Open [the showcase](index.html) or [the visual guide](interactive-workflow/index.html) in a browser. The showcase opens in Arabic with right-to-left layout and an English option at `index.html?lang=en`. The repository README is in English. Both HTML pages have a language toggle. Use the visual guide to explain the options and handle the actual drawing and GIS inputs in the agent conversation.

## Requirements

| Work | Requirements |
|---|---|
| View the HTML guides | A browser such as Chrome or Chromium. The guides can open from local files. |
| Build and validate the portable packages | Python 3.12+ and [requirements.txt](requirements.txt). Use a Pillow build with WebP support. |
| Run the JavaScript tests or use the internal scene brief CLI | Node.js 22.12+. |
| Run browser tests | Node.js and npm. Run `npm ci` and `npx playwright install chromium`, or set `SGI_CHROME` to an installed Chrome executable. |
| Regenerate optional terrain and scientific plots | [requirements-terrain.txt](requirements-terrain.txt). Add PyVista for the optional mesh or MeanderPy 0.2.0 and h5py for the optional cutoff guide. |
| Read native GIS datasets | A GDAL-enabled Python with matching native libraries. A QGIS Python environment is one option on Windows. |

Install the core dependencies in a virtual environment. The optional terrain file also installs the core dependencies.

```sh
python -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
```

On Windows use `.venv\Scripts\python.exe` for the install command. Activate the environment before running the remaining Python examples. For the full original artwork after cloning, install Git LFS and run `git lfs pull`. The full-resolution world map uses LFS and requires the actual image for the full asset checks.

## Contract and execution tests

The scene contract is versioned separately from the plugin. The v2 schema and runtime modules live in `interactive-workflow/`. Keep request options, invariant checks and portable text guidance aligned with the [conversation contract](references/interactive-workflow.md#conversation-contract). The deterministic Node tests exercise scoped revisions, simulated tool dispatch and actual Pillow measurements. For Node integration tests on Windows, set `SGI_PYTHON` to a working Python executable with the existing requirements installed if the Python alias points to the Store. Run GIS cases with a GDAL-enabled Python when available.

## Local preview and checks

For a local HTTP preview of the static pages, run this command from the checkout and open the loopback address.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

```sh
python -B scripts/validate_skill.py
python -B scripts/validate_scientific_registry.py
python -B -m unittest discover -s tests -v
node interactive-workflow/build_standalone.cjs --check
npm test
npm run test:browser
npm run test:showcase
```

For the native GIS tests, run `python -B -m unittest discover -s tests -p test_scene_gis.py` from a GDAL-enabled environment. Inspect scientific and viewpoint accuracy on actual rendered artwork.

## Rebuild the guide and packages

Edit the source files and rebuild the browser outputs before packaging. Rebuild the representation assets after changing their sources or generator.

```sh
python -B scripts/build_representation_cards.py
node interactive-workflow/build_standalone.cjs
python -B scripts/build_interactive_chat.py interactive-workflow/chat-preview.html
python -B scripts/build_plugin.py
python -B scripts/build_plugin.py --check
```

The [plugin guide](SGI-Plugins/README.md) documents the installable packages and ZIPs. `SKILL.md` supplies the shared version. The builder reads the canonical instructions and resources, then produces the host-specific manifests, marketplaces and self-contained package directories. Commit its updated directories and catalogs together with any canonical source change. `python -B scripts/build_plugin.py --check --directories-only` checks the tracked directories without rebuilding or requiring ZIPs. GitHub Actions runs that check before producing archives and tests a separate sparse checkout with the OpenAI marketplace paths.

The installed skill contains all 28 gallery works in WebP viewing sizes and an additional map preview. Run `python -B scripts/validate_skill.py --root path/to/installed/skill --assets gallery` to check an installed skill. Contributions that change published package content should update the canonical version in `SKILL.md` and the changelog. To add a host, register its directory and manifest in `scripts/build_plugin.py`, generate any required marketplace, and exercise an actual install where available.

To build a standalone lightweight ZIP locally, create `dist/` and run:

```sh
python -B scripts/build_lightweight.py dist/sgi-lightweight.zip
python -B scripts/validate_skill.py --root path/to/extracted/skill --assets lightweight
python -B scripts/validate_scientific_registry.py --root path/to/extracted/skill
```

The lightweight package keeps the local guide, compact illustrations, and teaching plates. The large gallery is text-only there. Its source variant uses the full asset profile.

## Contributing changes

Keep README files in English and keep Arabic usage material in [GUIDE_AR.md](GUIDE_AR.md). Update both language variants in `web/i18n.js` when you change showcase copy. Record scientific source changes in `reports/SOURCE_CHANGELOG.md`.

Edit `references/styles/registry.json` for style descriptions and aliases. Run `python -B scripts/build_style_showcase.py` to rebuild the main style comparison and its compact images. The generator can use the selected trial PNGs or the existing compact files. See the [trial review](references/styles/trial-review.md) for limitations.

Review the checked-out repository, intended changes and Git LFS state before publishing to [SGI](https://github.com/ahmadibrahim4geo/SGI).
