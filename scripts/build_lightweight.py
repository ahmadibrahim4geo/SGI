#!/usr/bin/env python3
"""Build a local ZIP with the complete skill and text-only gallery."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import sys
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parents[1]
TOP_LEVEL = ("SKILL.md", "CHANGELOG.md", "DEVELOPMENT.md", "reports/SOURCE_CHANGELOG.md",
             "SGI-Plugins/README.md", "requirements.txt", "requirements-terrain.txt", "package.json", "package-lock.json")
TEXT_DIRECTORIES = ("references", "scripts", "tests", "web", "plugin-system", "agents", "interactive-workflow")
TEXT_EXTENSIONS = {".md", ".json", ".yaml", ".py", ".js", ".css", ".mjs", ".cjs", ".html"}
PARTIAL_NOTICE = "بعض صور المعرض غير متاحة في هذه الحزمة. يمكنك تصفّح أوصاف الأعمال."
LIGHTWEIGHT_NOTICE = "هذه حزمة خفيفة تعرض أوصاف الأعمال. صور المعرض متاحة في الحزمة الكاملة."
BROWSER_SOURCES = tuple(f"interactive-workflow/{name}" for name in
                        ("scene-constraints.mjs", "scene-request.mjs", "camera-model.mjs", "island-world.mjs", "terrain.mjs", "palette.mjs", "island-detail.mjs", "reference-valley.mjs", "representation.mjs", "scene.mjs")) + ("references/valley-viewpoint-anchors.json", "references/styles/registry.json")


def source_hash(root, files, binary=()):
    digest = hashlib.sha256()
    for name in files:
        digest.update((root / name).read_text(encoding="utf-8").encode("utf-8") + b"\0")
    for name in binary:
        digest.update((root / name).read_bytes() + b"\0")
    return digest.hexdigest()


def representation_images(root):
    schema = json.loads((root / "interactive-workflow/scene.schema.json").read_text(encoding="utf-8"))
    modes = schema["properties"]["representation"]["properties"]["type"]["enum"]
    return {mode: f"references/representations/{mode}.webp" for mode in modes}


def chat_source_hash(root):
    registry = json.loads((root / BROWSER_SOURCES[-1]).read_text(encoding="utf-8"))
    return source_hash(root, ("interactive-workflow/index.html", "interactive-workflow/scene.css", "interactive-workflow/stage.css",
                              "interactive-workflow/chat.css", "interactive-workflow/scene.bundle.js", "scripts/build_interactive_chat.py"),
                       [*(entry["thumbnail"] for entry in registry["examples"]), *representation_images(root).values()])


def check_designer(root):
    bundle = (root / "interactive-workflow/scene.bundle.js").read_text(encoding="utf-8")
    if not bundle.startswith(f"/* SGI browser sources: {source_hash(root, BROWSER_SOURCES)} */"):
        raise ValueError("Studio browser bundle is stale. Run node interactive-workflow/build_standalone.cjs.")
    chat = (root / "interactive-workflow/chat-preview.html").read_text(encoding="utf-8")
    if not chat.startswith(f"<!-- SGI conversation sources: {chat_source_hash(root)} -->"):
        raise ValueError("Packaged conversation view is stale. Run scripts/build_interactive_chat.py interactive-workflow/chat-preview.html.")


def text_only_gallery(html):
    """Keep the source gallery's descriptions, translations, and filters."""
    html = re.sub(r'<a href="assets/gallery/[^"]+"[^>]*>.*?</a>', "", html, flags=re.DOTALL)
    html = re.sub(r'<a href="assets/style-examples/[^"]+"[^>]*>[^\n]*?</a>', "", html)
    html = re.sub(r'<noscript><p class="gallery-note">[^\n]*?</p></noscript>', "", html)
    html = html.replace(f'role="status" hidden>{PARTIAL_NOTICE}', f'role="status">{LIGHTWEIGHT_NOTICE}')
    html = html.replace('id="hero-media-note" hidden', 'id="hero-media-note"')
    if LIGHTWEIGHT_NOTICE not in html or re.search(r'(?:src|href)="assets/(?:gallery|style-examples)/', html):
        raise ValueError("Showcase layout changed. Update the lightweight gallery transformation.")
    return html


BRANDING_FILES = (
    "sgi-logo.png",
    "sgi-logo-384.png",
    "sgi-banner.png",
    "sgi-banner.webp",
    "sgi-icon.ico",
    "sgi-icon-64.png",
    "sgi-icon-256.png",
    "sgi-icon-512.png",
    "ahmad-logo.svg",
)


def resource_paths(root):
    members = [root / name for name in TOP_LEVEL]
    members += [root / "assets/branding" / file for file in BRANDING_FILES]
    for directory in TEXT_DIRECTORIES:
        members.extend(path for path in (root / directory).rglob("*")
                       if path.is_file() and path.suffix in TEXT_EXTENSIONS)
    # Teaching plates belong to the skill, including the deliberately failed review detail.
    members.extend(path for path in (root / "references/atlas").iterdir()
                   if path.is_file() and path.suffix in {".svg", ".webp"})
    # Style examples stay available in the portable skill, independent of the large gallery.
    members.extend(path for path in (root / "references/styles").rglob("*.webp") if path.is_file() and "lab-previews" not in path.parts)
    members.extend(root / image for image in representation_images(root).values())
    for path in members:
        if not path.is_file() or any(item.is_symlink() for item in (path, *path.parents) if item != root and item.is_relative_to(root)):
            raise ValueError(f"Expected a regular package resource: {path.relative_to(root)}")
    return sorted(members)


def build(output):
    check_designer(ROOT)
    html = text_only_gallery((ROOT / "index.html").read_text(encoding="utf-8"))
    members = resource_paths(ROOT)
    with ZipFile(output, "x", compression=ZIP_DEFLATED) as archive:
        archive.writestr("index.html", html)
        for file in ("README.md", "GUIDE_AR.md"):
            readme = (ROOT / file).read_text(encoding="utf-8")
            readme = re.sub(
                r"<!-- gallery-preview:start -->.*?<!-- gallery-preview:end -->\s*",
                "",
                readme,
                flags=re.DOTALL,
            )
            readme = readme.replace("assets/style-examples/manifest.md", "index.html#gallery")
            archive.writestr(file, readme)
        for path in sorted(members):
            archive.write(path, path.relative_to(ROOT).as_posix())


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="new output ZIP path")
    args = parser.parse_args()
    try:
        build(args.output)
    except (OSError, ValueError) as exc:
        print(f"FAIL: {exc}", file=sys.stderr)
        return 1
    print(f"Created lightweight package: {args.output}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
