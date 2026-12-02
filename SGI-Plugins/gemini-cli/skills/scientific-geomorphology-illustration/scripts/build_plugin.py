#!/usr/bin/env python3
"""Build SGI's portable plugin, native manifests and standalone skill archive."""
import argparse
import hashlib
import io
import json
from pathlib import Path, PurePosixPath
from posixpath import normpath
import re
import tempfile
from time import sleep
from urllib.parse import unquote, urlsplit
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

try:
    from . import build_lightweight
except ImportError:
    import build_lightweight

ROOT = Path(__file__).resolve().parents[1]
NAME = "scientific-geomorphology-illustration"
MARKER = ".sgi-generated.json"
SKILL_PREFIX = f"skills/{NAME}/"
PACKAGES = {
    "openai": (NAME, "plugin.json"),
    "claude-code": ("claude-code", ".claude-plugin/plugin.json"),
    "cursor": ("cursor", ".cursor-plugin/plugin.json"),
    "antigravity": ("antigravity", "plugin.json"),
    "gemini-cli": ("gemini-cli", "gemini-extension.json"),
    "github-copilot": ("github-copilot", "plugin.json"),
}
MARKETPLACES = {
    "openai": (".agents/plugins/marketplace.json", "sgi-local-plugins"),
    "claude-code": (".claude-plugin/marketplace.json", "sgi-local-plugins"),
    "cursor": (".cursor-plugin/marketplace.json", "sgi-cursor"),
    "github-copilot": (".github/plugin/marketplace.json", "sgi-copilot"),
}
REPO = "https://github.com/ahmadibrahim4geo/SGI"
ARTWORK = ("sgi-icon-256.png", "sgi-icon-512.png")
SECRET = re.compile(r"(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|sk-(?:proj-|ant-api\d+-)?[A-Za-z0-9_-]{28,}|AIza[A-Za-z0-9_-]{35}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----)")
PRIVATE_PATH = re.compile(r"(?:[A-Z]:[/\\]+(?:Users[/\\]+[^/\\\s]+|My Software)|/(?:home|Users)/[^/\s`]+/\.(?:codex|gemini|config))", re.I)
LOCAL_LINK = re.compile(r'''(?:\]\(|\b(?:href|src)=['"])([^\s)'"<>]+)''')


def json_bytes(value):
    return (json.dumps(value, ensure_ascii=False, indent=2) + "\n").encode("utf-8")


def digest(value):
    return hashlib.sha256(value).hexdigest()


def archive_bytes(files):
    """Stable timestamps make byte-for-byte readback useful across rebuilds."""
    stream = io.BytesIO()
    with ZipFile(stream, "w", compression=ZIP_DEFLATED) as archive:
        for name, data in sorted(files.items()):
            record = ZipInfo(name, date_time=(2026, 1, 1, 0, 0, 0))
            record.compress_type = ZIP_DEFLATED
            record.external_attr = 0o100644 << 16
            archive.writestr(record, data)
    return stream.getvalue()


def read_resource(path):
    if not path.is_file() or path.is_symlink():
        raise ValueError(f"Expected regular package resource: {path.name}")
    if path.suffix in build_lightweight.TEXT_EXTENSIONS | {".txt", ".svg"}:
        return path.read_text(encoding="utf-8").encode("utf-8")
    return path.read_bytes()


def safe_name(name):
    return isinstance(name, str) and all(re.fullmatch(r"[A-Za-z0-9_.-]+", part) and part not in {".", ".."}
                                         for part in name.split("/"))


def skill_payload(root):
    """Keep the authoring workflow and the offline visual resources in every host package."""
    build_lightweight.check_designer(root)
    skill = {path.relative_to(root).as_posix(): read_resource(path) for path in build_lightweight.resource_paths(root)}
    manifest_path = "assets/gallery/manifest.json"
    gallery = json.loads(read_resource(root / manifest_path))
    derivatives = {}
    for row in gallery["images"]:
        for field, file in (("display", f"{row['id']}.webp"), ("thumbnail", f"thumbs/{row['id']}.webp")):
            record = row[field]
            if record["file"] != file or not safe_name(file):
                raise ValueError(f"Invalid gallery derivative path: {file}")
            data = read_resource(root / "assets/gallery" / file)
            if digest(data) != record["sha256"] or f"assets/gallery/{file}" in skill:
                raise ValueError(f"Duplicate or changed gallery derivative: {file}")
            skill[f"assets/gallery/{file}"] = data
        derivatives[PurePosixPath(row["source"]).name] = row["display"]["file"]
    for name in (manifest_path, "assets/style-examples/catalog.json", "assets/style-examples/source-name-translations.json",
                 "assets/style-examples/previews/natural-environments-world-map-preview.png",
                 "SGI-Plugins/INSTALL_AR.md"):
        skill[name] = read_resource(root / name)
    for name in ("README.md", "GUIDE_AR.md", "index.html", "assets/style-examples/manifest.md"):
        content = read_resource(root / name).decode("utf-8")
        for original, derivative in derivatives.items():
            if name == "assets/style-examples/manifest.md":
                content = content.replace(f"]({original})", f"](../gallery/{derivative})")
            else:
                content = content.replace(f"assets/style-examples/{original}", f"assets/gallery/{derivative}")
        if name == "assets/style-examples/manifest.md":
            content += ("\nIn an installed bundle, these links open the bundled WebP viewing copies. "
                        f"The PNG masters and their recorded hashes are maintained in the [source repository]({REPO}/tree/main/assets/style-examples).\n")
        # Repo-only evidence stays accessible without shipping the authoring workspace.
        content = re.sub(r'''(?P<start>\]\(|href=["'])(?P<path>(?:experiments|reports)/[^\s)'"<>]+)''',
                         lambda match: match[0] if match["path"].split("#")[0] in skill else
                         f"{match['start']}{REPO}/tree/main/{match['path']}", content)
        skill[name] = content.encode("utf-8")
    return skill


def marketplaces(manifest):
    for platform, (file, key) in MARKETPLACES.items():
        target = f"./SGI-Plugins/{PACKAGES[platform][0]}"
        entry = {"name": NAME, "source": target, "description": manifest["description"], "version": manifest["version"]}
        catalog = {"name": key, "owner": {"name": "SGI"},
                   "metadata": {"description": "Scientific Geomorphology Illustration plugins"}, "plugins": [entry]}
        if platform == "openai":
            catalog = {"name": key, "interface": {"displayName": "SGI"}, "plugins": [{
                "name": NAME, "source": {"source": "local", "path": target},
                "policy": {"installation": "AVAILABLE", "authentication": "ON_INSTALL"}, "category": "Productivity",
            }]}
        yield file, json_bytes(catalog)


def package_payloads(root=ROOT):
    skill = skill_payload(root)
    version = re.search(r"^# Scientific Geomorphology Illustration — v(\d+\.\d+\.\d+)$", skill["SKILL.md"].decode(), re.M)
    manifest = json.loads(read_resource(root / "plugin-system/plugin.json"))
    if not version or manifest["name"] != NAME or "version" in manifest:
        raise ValueError("Set the package version in the canonical SKILL.md heading only.")
    version = version[1]
    manifest = dict(manifest, version=version)
    compat = {key: manifest[key] for key in ("name", "version", "description", "author", "homepage", "repository", "keywords")}
    interface = manifest["extensions"]["com.openai"]["interface"]
    identity = {key: manifest[key] for key in ("name", "version", "description")}
    package_manifests = {
        "openai": manifest,
        "claude-code": dict(compat, displayName=interface["displayName"], icon=f"assets/{ARTWORK[1]}"),
        "cursor": dict(compat, displayName=interface["displayName"], logo=f"assets/{ARTWORK[0]}"),
        "antigravity": dict(compat, **{"$schema": "https://antigravity.google/schemas/v1/plugin.json"},
                            displayName=interface["displayName"], logo=f"assets/{ARTWORK[0]}",
                            suggestedPrompts=interface["defaultPrompt"]),
        "gemini-cli": dict(identity, contextFileName="GEMINI.md"),
        "github-copilot": dict(compat, **{"$schema": manifest["$schema"]}),
    }
    common = {SKILL_PREFIX + name: data for name, data in skill.items()}
    common.update({f"assets/{name}": read_resource(root / "assets/branding" / name) for name in ARTWORK})
    packages = {}
    for platform, (_, manifest_file) in PACKAGES.items():
        files = dict(common)
        files[manifest_file] = json_bytes(package_manifests[platform])
        files["README.md"] = (f"# Scientific Geomorphology Illustration for {platform}\n\n"
                              f"SGI {version} bundles the [drawing skill]({SKILL_PREFIX}SKILL.md) and its offline visual guides. "
                              "Describe the terrain, input source, camera and output constraints in a new chat. The agent checks "
                              "the active host's image and GIS capabilities and reviews the resulting artwork against the scene contract. "
                              f"See the [installation guide]({REPO}/tree/main/SGI-Plugins) for setup and available host tests.\n").encode()
        if platform == "openai":
            files[".codex-plugin/plugin.json"] = json_bytes(dict(compat, skills="./skills/", interface=interface))
        if platform == "gemini-cli":
            files["GEMINI.md"] = (f"# SGI\n\nFor applicable landform illustration tasks, activate the bundled "
                                  f"`{NAME}` skill ({SKILL_PREFIX}SKILL.md).\n").encode()
        packages[platform] = files
    validate_files(packages, skill, version)
    return version, packages, skill, dict(marketplaces(manifest))


def validate_files(packages, skill, version):
    """Check the bytes that will be written or archived, without copying host configuration."""
    expected = {SKILL_PREFIX + name: data for name, data in skill.items()}
    for platform, files in packages.items():
        manifest_file = PACKAGES[platform][1]
        names = [manifest_file, ".codex-plugin/plugin.json"] if platform == "openai" else [manifest_file]
        for name in names:
            manifest = json.loads(files[name])
            if (manifest["name"], manifest["version"]) != (NAME, version):
                raise ValueError(f"Identity or version mismatch in {platform}/{name}")
            presentation = manifest.get("extensions", {}).get("com.openai", {}).get("interface", manifest.get("interface", manifest))
            for key in ("logo", "composerIcon", "icon"):
                if key in presentation and presentation[key].removeprefix("./") not in files:
                    raise ValueError(f"Missing icon in {platform}/{name}: {key}")
            if "contextFileName" in manifest and manifest["contextFileName"] not in files:
                raise ValueError(f"Missing context file in {platform}/{name}")
        if {key: data for key, data in files.items() if key.startswith(SKILL_PREFIX)} != expected:
            raise ValueError(f"Skill payload differs for {platform}")
        if len({name.casefold() for name in files}) != len(files):
            raise ValueError(f"Case-insensitive path collision in {platform}")
        for name in files:
            if not safe_name(name):
                raise ValueError(f"Unsafe package path: {name}")
    # Files shared across hosts are scanned once. Artwork is a fixed allowlist of existing assets.
    text_files = dict(expected)
    for platform, files in packages.items():
        text_files.update({f"{platform}/{name}": data for name, data in files.items() if not name.startswith(SKILL_PREFIX)})
    for name, data in text_files.items():
        if PurePosixPath(name).suffix in build_lightweight.TEXT_EXTENSIONS | {".txt", ".svg"}:
            content = data.decode("utf-8-sig")
            if SECRET.search(content) or PRIVATE_PATH.search(content):
                raise ValueError(f"Potential credential or private path in {name}")
    validate_links(skill)


def validate_links(files):
    directories = {parent.as_posix() for name in files for parent in PurePosixPath(name).parents}
    for name, data in files.items():
        if PurePosixPath(name).suffix not in {".md", ".html"}:
            continue
        for link in LOCAL_LINK.findall(data.decode("utf-8")):
            url = urlsplit(link)
            if url.scheme or url.netloc or not url.path:
                continue
            target = normpath((PurePosixPath(name).parent / unquote(url.path)).as_posix())
            if target not in files and target not in directories:
                raise ValueError(f"Broken packaged link in {name}: {link}")


def rename_generated(source, target):
    # An indexer or virus scanner may briefly keep freshly written files open on Windows.
    for delay in (0.1, 0.2, 0.4, 0.8, 0):
        try:
            source.rename(target)
            return
        except OSError as error:
            if not delay or getattr(error, "winerror", None) not in {5, 32, 33}:
                raise
            sleep(delay)


def synchronize(folder, files, check=False):
    """Replace only a verified generated tree, retaining edited trees for review."""
    if folder.is_symlink():
        raise ValueError(f"Symlinked output folder: {folder}")
    folder = folder.resolve()
    expected = {name: digest(data) for name, data in files.items()}
    marker = folder / MARKER
    if folder.exists():
        if folder.is_symlink() or not marker.is_file():
            raise ValueError(f"Unmanaged output folder: {folder}")
        prior = json.loads(marker.read_text(encoding="utf-8"))
        actual = {}
        for path in folder.rglob("*"):
            if path.is_symlink():
                raise ValueError(f"Symlink in generated output: {path}")
            if path.is_file() and path != marker:
                actual[path.relative_to(folder).as_posix()] = digest(path.read_bytes())
        if actual != prior:
            raise ValueError("Generated files were edited. Move those edits to the canonical source first.")
        if actual == expected:
            return
        if check:
            raise ValueError("Generated plugin is stale. Run scripts/build_plugin.py.")
    elif check:
        raise ValueError("Plugin has not been built.")
    folder.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="sgi-build-", dir=folder.parent) as temporary:
        staging = Path(temporary) / "next"
        staging.mkdir()
        for name, data in files.items():
            target = staging / name
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(data)
        (staging / MARKER).write_bytes(json_bytes(expected))
        previous = Path(temporary) / "previous"
        if folder.exists():
            rename_generated(folder, previous)
        try:
            rename_generated(staging, folder)
        except OSError:
            if previous.exists():
                rename_generated(previous, folder)
            raise


def verify_catalogs(root, catalogs, targets, check):
    for platform, (name, _) in MARKETPLACES.items():
        catalog = json.loads(catalogs[name])
        source = catalog["plugins"][0]["source"]
        path = source["path"] if platform == "openai" else source
        if not path.startswith("./") or not safe_name(path[2:]):
            raise ValueError(f"Unsafe marketplace path in {name}")
        manifest = targets[platform] / PACKAGES[platform][1]
        if (root / path).resolve() != targets[platform].resolve() or not manifest.is_file():
            raise ValueError(f"Marketplace target is missing or incorrect in {name}: {path}")
        destination = root / name
        if destination.is_symlink():
            raise ValueError(f"Symlinked marketplace: {name}")
        if destination.is_file() and read_resource(destination) == catalogs[name]:
            continue
        if check:
            raise ValueError(f"Stale marketplace: {name}. Run scripts/build_plugin.py.")
        destination.parent.mkdir(parents=True, exist_ok=True)
        destination.write_bytes(catalogs[name])


def build(root=ROOT, output=None, check=False, directories_only=False):
    root = root.resolve()
    version, packages, skill, catalogs = package_payloads(root)
    targets = {platform: (output or root / "SGI-Plugins") / folder
               for platform, (folder, _) in PACKAGES.items()}
    for platform, folder in targets.items():
        synchronize(folder, packages[platform], check)
    if output is None:
        verify_catalogs(root, catalogs, targets, check)
    report = {"version": version, "plugin": NAME, "files_per_skill": len(skill),
              "packages": {platform: {"manifest": PACKAGES[platform][1], "files": len(files)}
                           for platform, files in packages.items()},
              "skill_sha256": digest(json_bytes({name: digest(data) for name, data in sorted(skill.items())}))}
    if directories_only:
        return report
    artifacts = (output or root / "SGI-Plugins") / "artifacts"
    if not check:
        artifacts.mkdir(parents=True, exist_ok=True)
    archives = {f"sgi-{platform if platform != 'openai' else 'plugin'}-{version}.zip": files
                for platform, files in packages.items()}
    archives[f"sgi-skill-{version}.zip"] = skill
    report["archives"] = {}
    for name, files in archives.items():
        destination = artifacts / name
        if check:
            # Compare members rather than compressed bytes across different zlib builds.
            with ZipFile(destination) as archive:
                if archive.namelist() != sorted(files) or any(archive.read(path) != data for path, data in files.items()):
                    raise ValueError(f"Stale or invalid archive: {name}")
        else:
            destination.write_bytes(archive_bytes(files))
        report["archives"][name] = digest(destination.read_bytes())
    destination = artifacts / "build-report.json"
    if check:
        if read_resource(destination) != json_bytes(report):
            raise ValueError("Stale or missing archive build report.")
    else:
        destination.write_bytes(json_bytes(report))
    return report


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, help="alternate directory containing the generated packages")
    parser.add_argument("--check", action="store_true", help="verify generated files without replacing them")
    parser.add_argument("--directories-only", action="store_true", help="skip local ZIP artifacts")
    args = parser.parse_args()
    try:
        report = build(output=args.output, check=args.check, directories_only=args.directories_only)
    except (OSError, ValueError, KeyError) as exc:
        parser.exit(1, f"Plugin build failed: {exc}\n")
    print(f"SGI {report['version']}: {len(report['packages'])} package directories, "
          f"{report['files_per_skill']} shared skill files, and {len(report.get('archives', {}))} archives checked.")


if __name__ == "__main__":
    main()
