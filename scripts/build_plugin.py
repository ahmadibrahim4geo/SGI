#!/usr/bin/env python3
"""Build SGI's portable plugin, native manifests and standalone skill archive."""
import argparse
import hashlib
import io
import json
from pathlib import Path, PurePosixPath
import re
import tempfile
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

try:
    from . import build_lightweight
except ImportError:
    import build_lightweight

ROOT = Path(__file__).resolve().parents[1]
NAME = "scientific-geomorphology-illustration"
MARKER = ".sgi-generated.json"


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


def payload(root=ROOT):
    manifest = json.loads((root / "plugin-system/plugin.json").read_text(encoding="utf-8"))
    version = manifest["version"]
    skill_text = (root / "SKILL.md").read_text(encoding="utf-8")
    if manifest["name"] != NAME or not re.search(rf" — v{re.escape(version)}\b", skill_text):
        raise ValueError("Plugin name/version must match the canonical skill.")
    # Reuse the tested skill export and retain its relative resource layout.
    with tempfile.TemporaryDirectory(prefix="sgi-plugin-") as folder:
        target = Path(folder) / "skill.zip"
        prior_root = build_lightweight.ROOT
        try:
            build_lightweight.ROOT = root
            build_lightweight.build(target)
        finally:
            build_lightweight.ROOT = prior_root
        with ZipFile(target) as archive:
            skill = {name: archive.read(name) for name in archive.namelist()}
    files = {f"skills/{NAME}/{name}": data for name, data in skill.items()}
    files["plugin.json"] = json_bytes(manifest)
    extension = manifest["extensions"]["com.openai"]
    compatibility = {key: manifest[key] for key in
                     ("name", "version", "description", "author", "homepage", "repository", "keywords")}
    files[".codex-plugin/plugin.json"] = json_bytes(
        dict(compatibility, skills="./skills/", **extension))
    files[".claude-plugin/plugin.json"] = json_bytes(compatibility)
    files["gemini-extension.json"] = json_bytes(
        {"name": NAME, "version": version, "description": manifest["description"], "contextFileName": "GEMINI.md"})
    files["GEMINI.md"] = (
        "# Scientific Geomorphology Illustration\n\n"
        f"For landform illustration requests, use skills/{NAME}/SKILL.md. "
        "Read the references relevant to the requested operation and use the host's available image tools.\n"
    ).encode()
    files["README.md"] = (root / "SGI-Plugins/README.md").read_bytes()
    for name in ("sgi-icon-256.png", "sgi-logo-384.png"):
        files[f"assets/{name}"] = (root / "assets/branding" / name).read_bytes()
    validate_payload(files)
    return version, files, skill


def validate_payload(files):
    for name in files:
        path = PurePosixPath(name)
        if path.is_absolute() or ".." in path.parts or "\\" in name:
            raise ValueError(f"Unsafe package path: {name}")
    main = json.loads(files["plugin.json"])
    for name in (".codex-plugin/plugin.json", ".claude-plugin/plugin.json", "gemini-extension.json"):
        other = json.loads(files[name])
        if (other["name"], other["version"]) != (main["name"], main["version"]):
            raise ValueError(f"Identity mismatch in {name}")
    for field in ("logo", "composerIcon"):
        value = main["extensions"]["com.openai"]["interface"][field]
        if not value.startswith("./") or value[2:] not in files:
            raise ValueError(f"Missing plugin artwork: {value}")
    skill_root = f"skills/{NAME}/"
    for name in ("SKILL.md", "references/atlas/README.md", "references/artwork-provenance.json",
                 "references/atlas/valley-illustrated.webp", "scripts/draw_terrain_section.py",
                 "references/styles/registry.json", "references/illustration-style-system.md",
                 "references/adaptive-drawing-dialogue.md", "agents/openai.yaml",
                 "agents/drawing-dialogue.md", "interactive-workflow/index.html",
                 "interactive-workflow/chat-preview.html", "interactive-workflow/scene.bundle.js",
                 "interactive-workflow/scene-constraints.mjs", "interactive-workflow/scene-execution.mjs",
                 "interactive-workflow/scene.schema.json",
                 "interactive-workflow/representation.mjs", "interactive-workflow/reference-valley.mjs",
                 "references/valley-viewpoint-anchors.json",
                 "scripts/import_scene_gis.py",
                 "references/representations/block-diagram.webp", "references/representations/process-sequence.webp",
                 "references/styles/examples/sgi-hybrid-illustration.webp", "web/styles.js"):
        if skill_root + name not in files:
            raise ValueError(f"Missing skill resource: {name}")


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
            folder.rename(previous)
        try:
            staging.rename(folder)
        except OSError:
            if previous.exists():
                previous.rename(folder)
            raise


def build(root=ROOT, output=None, check=False):
    version, plugin, skill = payload(root)
    target = output or root / "SGI-Plugins" / NAME
    synchronize(target, plugin, check)
    artifacts = target.parent / "artifacts"
    archives = {f"sgi-plugin-{version}.zip": archive_bytes(plugin),
                f"sgi-skill-{version}.zip": archive_bytes(skill)}
    report = {
        "version": version, "plugin": NAME,
        "files": len(plugin),
        "sha256": {name: digest(data) for name, data in archives.items()},
        "package_validation": "VERIFIED",
        "host_installation": {"codex": "NOT RUN", "claude-code": "NOT RUN", "gemini-cli": "NOT RUN"}
    }
    if not check:
        artifacts.mkdir(parents=True, exist_ok=True)
    for name, data in dict(archives, **{"build-report.json": json_bytes(report)}).items():
        destination = artifacts / name
        if check:
            if not destination.is_file() or destination.read_bytes() != data:
                raise ValueError(f"Stale or missing artifact: {name}")
        else:
            destination.write_bytes(data)
    return report


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, help="new managed plugin folder")
    parser.add_argument("--check", action="store_true", help="verify generated files without replacing them")
    args = parser.parse_args()
    try:
        report = build(output=args.output, check=args.check)
    except (OSError, ValueError, KeyError) as exc:
        parser.exit(1, f"Plugin build failed: {exc}\n")
    print(f"SGI {report['version']}: {report['files']} plugin files and two archives verified.")


if __name__ == "__main__":
    main()
