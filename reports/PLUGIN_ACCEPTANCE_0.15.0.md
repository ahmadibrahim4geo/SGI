# SGI 0.15.0 package acceptance

- **Date** 2026-12-02
- **Repository** `ahmadibrahim4geo/SGI`
- **Scope** Private GitHub distribution, local installation, installed skill discovery and one deterministic drawing sample.

## Package and compatibility results

| Client | Format | Observed result |
| --- | --- | --- |
| ChatGPT Desktop and managed workspace | OpenAI Agent Plugin | Package and catalog verified by the Codex loader. A separate ChatGPT Desktop installation and workspace-admin GitHub import were not run. |
| OpenAI Codex CLI 0.171.0-alpha.13.2 | OpenAI Agent Plugin with compatibility manifest | Local catalog registration and installation verified. Native App Server `plugin/read` and `skills/list` exposed the enabled skill from the 0.15.0 installation. The private GitHub test also installed successfully with exactly the two requested sparse paths. |
| Claude Code 2.1.332 | Claude Code plugin | Native manifest validation accepted the package. Registration from an absolute local repository path and installation succeeded. Local list showed the expected version and cache. The public directory profile requires a license declaration, which was outside the private release. |
| Cursor | Cursor plugin | Manifest, catalog and paths checked against the vendor format. Cursor client installation was not run. |
| Google Antigravity CLI 1.5.22 | Antigravity plugin | Native validation reported no findings and one skill. Local installation, installed listing and removal succeeded on retry after a transient Windows rename error. |
| Gemini CLI 0.71.1 | Gemini extension | Installed from the package directory with folder trust scoped to the test profile. Native extension list showed version 0.15.0, its context file and the bundled skill. |
| GitHub Copilot CLI 1.0.117 | Agent Plugin | Native CLI registered the local marketplace, installed the plugin and reported one skill. The plugin list showed version 0.15.0 enabled. The skill list resolved the packaged skill. |
| VS Code Copilot harness | Agent Plugin | The Copilot package and GitHub catalog are used by the documented integration. The VS Code interface and skill invocation were not run. |

The installation tests used isolated profiles or, for Antigravity, a temporary installation that was removed after testing. Native model invocation was only attempted in Codex. That separate headless session was blocked from reading the installed skill and writing the drawing. There was no rendered result from that session.

The native GitHub test fetched commit `75d72a5246733b631159f840bdb1be4fdf052153` from the verification branch, registered the OpenAI marketplace, and installed 0.15.0. Git confirmed the sparse paths `.agents/plugins` and `SGI-Plugins`. Gallery and scientific checks passed using the downloaded installation. The first Windows attempt hit Git's path length limit. The retry passed with process-scoped `core.longpaths`, and both installation guides document the setting.

## Drawing and constraint acceptance

A deterministic teaching drawing was executed with the helper in the **installed** Codex skill. The requested sample used the traced valley from the package, a western view looking east, upstream on the left, a continuous channel, mountains toward the source, PNG at 1536 × 1024, and no labels, titles, arrows or island scenery.

- The installed renderer checked the source plate hash and verified the longitudinal ordering, downhill flow, three upstream mountains, all 14 traced landmarks, and riverbank assignments.
- The actual output was decoded as PNG at 1536 × 1024. SHA-256 was `8329a7d71050a4b7e0040a8b3783c78e009d3fc03e6c7a46ada0286ec89d283b`. The input plate hash was unchanged.
- Independent visual inspection found the left-to-right channel and upstream relief, with the requested exclusions. It is an approximate reconstruction of a reference illustration. The sample establishes the installed tooling and selected constraints for this case.

## Independent review and automated evidence

- A separate reviewer checked the complete generated layout and skill parity. The reviewer independently ran installed-tree Python and Node suites and reviewed the resource and artwork metadata.
- Review findings corrected the visible release number, the sparse-checkout manifest assertions, and the installation guide's artifact link text. The reviewer rechecked all six directories, 268 identical shared skill files and seven ZIP archives. The SVG terrain guide's text line endings were then normalized for clean Git checkouts and rebuilt.
- The local unit run reported 67 Python tests with six optional skips, and 22 passing Node tests. The Node suite includes the locked scene revision rules, decoded image checks, and failure on out-of-mask pixel edits. The bundled file and scientific checks verified 56 gallery derivatives, 62 citations and 12 phenomenon cards.
- Chromium opened and exercised both guides, including mobile and Arabic and English layouts. The package scan inspected relative links, version identity, file hashes, credential patterns and sensitive local path patterns.
- The portable OpenAI and Copilot manifests and the Antigravity manifest passed validation against their published JSON schemas.
- The [pull request verification run](https://github.com/ahmadibrahim4geo/SGI/actions/runs/46873470577) built every archive and verified the marketplace in a real GitHub sparse checkout. Pull request runs build and verify archives. The main-branch run publishes the downloadable artifact.

The current run, artifact and sparse-checkout step results are recorded under [GitHub Actions](https://github.com/ahmadibrahim4geo/SGI/actions/workflows/verify.yml). For supported installation routes, see the [English guide](../SGI-Plugins/README.md) and the [Arabic guide](../SGI-Plugins/INSTALL_AR.md).
