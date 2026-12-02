# Install and maintain SGI plugins

SGI runs inside the agent conversation. The included local HTML guides explain the compass, camera, style, and representation choices. A drawing or GIS operation requires the tools available to the selected host. Read the [acceptance report](https://github.com/ahmadibrahim4geo/SGI/blob/main/reports/PLUGIN_ACCEPTANCE_0.15.0.md) for the routes exercised.

| Host | Installable directory under `SGI-Plugins/` | Format |
| --- | --- | --- |
| ChatGPT desktop and workspace import | `scientific-geomorphology-illustration/` | Agent Plugin |
| Codex | `scientific-geomorphology-illustration/` | Agent Plugin with Codex compatibility manifest |
| Claude Code | `claude-code/` | Claude Code plugin |
| Cursor | `cursor/` | Cursor plugin |
| Google Antigravity | `antigravity/` | Antigravity plugin |
| Gemini CLI | `gemini-cli/` | Gemini CLI extension |
| GitHub Copilot CLI | `github-copilot/` | Agent Plugin |
| VS Code with the Copilot harness | `github-copilot/` | Agent Plugin discovered through the Copilot integration |

Each directory is self-contained and carries the same versioned SGI skill. The two OpenAI clients and the two Copilot surfaces share their respective format. A standalone Agent Skill ZIP is also available for hosts that import skills. The original full-resolution product artwork stays in the source repository. Installed packages carry the 28 gallery works as offline viewing images, the science atlas, and the individual valley style and representation examples.

## Download

Use a GitHub account authorized for the private repository. From a Git terminal, run the following and enter the checkout before running any command below that uses a relative path.

```sh
git clone -c core.longpaths=true --filter=blob:none --sparse --branch main https://github.com/ahmadibrahim4geo/SGI.git SGI
cd SGI
git sparse-checkout set .agents/plugins .claude-plugin .cursor-plugin .github/plugin SGI-Plugins
```

For OpenAI only, use `git sparse-checkout set .agents/plugins SGI-Plugins`. The clone command stores Git's long-path setting in this checkout for later updates. The most recent successful [GitHub Actions run on main](https://github.com/ahmadibrahim4geo/SGI/actions/workflows/verify.yml) also provides the ZIPs in `sgi-build`. To build them locally, install Python 3.12 or newer with Pillow WebP support, then use the [development instructions](../DEVELOPMENT.md).

## OpenAI ChatGPT

For your own desktop session, open the SGI checkout in ChatGPT desktop, restart the app if needed, and open **Plugins Directory → SGI → Scientific Geomorphology Illustration → Install**. Start a new chat to use the skill. To update a local checkout, run `git pull --ff-only` and reload the app and plugin. For removal, open the installed plugin's Manage page and uninstall it.

For a workspace that supports GitHub import, an administrator opens **Admin Console → Plugins → Add → Import marketplace**. Use **Source** `https://github.com/ahmadibrahim4geo/SGI`, leave **Path** empty and enter `main` under **Branch, tag, or commit**. Authorize repository access, review the import results, and apply the intended workspace installation policy. Use the marketplace's **Sync now** action to update and its management settings to disable the imported plugin. Private repository access and workspace policy apply to this flow. [Workspace GitHub import](https://help.openai.com/en/articles/20001504-importing-and-syncing-plugin-marketplaces-from-github) · [OpenAI plugin packaging](https://developers.openai.com/plugins/build/plugins)

## OpenAI Codex

Use these values in the Git-backed marketplace form if the client displays it.

| Field | Value |
| --- | --- |
| Source | `https://github.com/ahmadibrahim4geo/SGI.git` |
| Git ref | `main` |
| Sparse paths | `.agents/plugins` and `SGI-Plugins` |
| Marketplace | `SGI` (ID `sgi-local-plugins`) |
| Plugin | `scientific-geomorphology-illustration` |

```sh
codex plugin marketplace add https://github.com/ahmadibrahim4geo/SGI.git --ref main --sparse .agents/plugins --sparse SGI-Plugins
codex plugin add scientific-geomorphology-illustration@sgi-local-plugins
```

On Windows, Git can hit its path length limit when the Codex profile is nested deeply. If Git reports `Filename too long`, set these in a fresh PowerShell window before running the commands above. They apply to Git started from that window, including Codex's Git subprocess.

```powershell
$env:GIT_CONFIG_COUNT = '1'
$env:GIT_CONFIG_KEY_0 = 'core.longpaths'
$env:GIT_CONFIG_VALUE_0 = 'true'
```

For a local checkout, replace the marketplace add line with `codex plugin marketplace add .` or supply its absolute path. Open a fresh conversation and select the SGI skill from the `$` menu. Update the Git-backed catalog with `codex plugin marketplace upgrade sgi-local-plugins` and refresh the plugin. For a local checkout, pull the changes then reload the plugin. Remove the plugin with `codex plugin remove scientific-geomorphology-illustration@sgi-local-plugins`. To remove the source too, run `codex plugin marketplace remove sgi-local-plugins`. [OpenAI installation and packaging](https://developers.openai.com/plugins/build/plugins)

## Claude Code

```sh
claude plugin marketplace add ahmadibrahim4geo/SGI
claude plugin install scientific-geomorphology-illustration@sgi-local-plugins
```

Use `claude plugin marketplace add /absolute/path/to/SGI` from a checkout for a local catalog, or `claude --plugin-dir ./SGI-Plugins/claude-code` for a one-session load. Start a new session and select the namespaced SGI skill from the slash menu. Update with `claude plugin marketplace update sgi-local-plugins` followed by `claude plugin update scientific-geomorphology-illustration@sgi-local-plugins`. Uninstall with `claude plugin uninstall scientific-geomorphology-illustration@sgi-local-plugins`, then remove the catalog with `claude plugin marketplace remove sgi-local-plugins` if wanted. [Claude plugin commands](https://code.claude.com/docs/en/plugins/cli-reference) · [Claude marketplaces](https://code.claude.com/docs/en/plugins/create-marketplace)

## Cursor

In **Customize**, choose **From GitHub Repository** where available. Enter `https://github.com/ahmadibrahim4geo/SGI` and use branch `main` when offered. Select `sgi-cursor`, then install `scientific-geomorphology-illustration` at project or user scope. If using a Team Marketplace, the admin can use **Dashboard → Plugins & MCPs → Add Marketplace → Import from Repo** with the same URL. GitHub access and Cursor account policy govern import and refresh.

For a local install, copy the entire `SGI-Plugins/cursor` folder into `~/.cursor/plugins/local/scientific-geomorphology-illustration/`, reload Cursor and check the skill in **Customize**. For GitHub installs use **Refresh** or the team's auto-refresh option, then update from **Customize**. For local builds replace that specific plugin folder with the new package and reload. Use **Customize** to uninstall an installed plugin. Remove the manually copied folder to stop a local development load. [Cursor plugins](https://prod.cursor.com/docs/plugins) · [Cursor manifest reference](https://prod.cursor.com/docs/reference/plugins)

## Google Antigravity

Download or update the private checkout, then use the plugin folder with the CLI.

```sh
agy plugin validate ./SGI-Plugins/antigravity
agy plugin install ./SGI-Plugins/antigravity
agy plugin list --json
```

The App exposes local installation in its Marketplace and customization UI where available. The standalone IDE also discovers a copy at `<workspace>/.agents/plugins/scientific-geomorphology-illustration/` or `~/.gemini/config/plugins/scientific-geomorphology-illustration/`. Invoke the installed skill in a fresh chat with `/scientific-geomorphology-illustration`. For a copied local plugin, replace the plugin directory and reload. For a CLI-managed local package, uninstall and reinstall from the updated checkout. Remove it with `agy plugin uninstall scientific-geomorphology-illustration` or use the App plugin controls. The download-and-install route uses the subdirectory containing the Antigravity manifest. [Antigravity plugins](https://antigravity.google/docs/plugins) · [Antigravity authoring](https://antigravity.google/docs/build-plugins)

## Gemini CLI

Download or update the private checkout before running the commands. Gemini's extension manifest is at the root of its package directory.

```sh
gemini extensions install ./SGI-Plugins/gemini-cli
gemini extensions list
```

Start a new session and check `/skills list`. Invoke the SGI skill for the drawing task. For a development link, use `gemini extensions link ./SGI-Plugins/gemini-cli` in place of install. For a copied local installation, uninstall the old version and install from the updated checkout. A linked install follows the working files after restarting Gemini CLI. Remove the extension with `gemini extensions uninstall scientific-geomorphology-illustration`. [Gemini CLI extension reference](https://geminicli.com/docs/extensions/reference/)

## GitHub Copilot CLI

```sh
copilot plugin marketplace add ahmadibrahim4geo/SGI
copilot plugin install scientific-geomorphology-illustration@sgi-copilot
copilot plugin list
```

You can install the folder directly with `copilot plugin install ./SGI-Plugins/github-copilot`. In a fresh session, use `/skills list` and select or request SGI. Update a marketplace install with `copilot plugin marketplace update sgi-copilot` and `copilot plugin update scientific-geomorphology-illustration`. For a local install, repeat installation from the updated path. Remove it with `copilot plugin uninstall scientific-geomorphology-illustration` and optionally remove the catalog with `copilot plugin marketplace remove sgi-copilot`. [Copilot CLI plugin reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference)

## VS Code

Use the Copilot harness in a VS Code release that includes **Agent Customizations → Plugins**. If SGI is already installed through Copilot CLI, check the Plugins page for it. For a marketplace install, open **Agent Customizations → Browse → Configure Marketplaces → Add Marketplace**. Use `https://github.com/ahmadibrahim4geo/SGI.git` or the local repository URI. Select the `sgi-copilot` source and install `scientific-geomorphology-illustration`. Verify it in a fresh session and use the **Update** or **Uninstall** controls for that plugin. The integration is an Agent Plugin for the Copilot harness. It does not require a VSIX. [VS Code Agent Plugins](https://code.visualstudio.com/docs/agent-customization/agent-plugins)

## Use the skill

Invoke SGI in a fresh agent conversation. For a first check, ask for a dry wadi plan view with mountains upstream, a connected channel aligned to the road opening, no text, and an explicit canvas size. Review any clarifications and check the actual artifact for the upstream direction, drainage continuity, style and requested dimensions. The image tool and the GIS runtime depend on the selected host. If a tool is unavailable, the skill asks for a supported route or reports that limit.
