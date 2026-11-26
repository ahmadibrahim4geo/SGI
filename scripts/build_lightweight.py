#!/usr/bin/env python3
"""Build a local ZIP with the complete skill and text-only gallery."""
import argparse
from pathlib import Path
import re
import sys
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parents[1]
TOP_LEVEL = ("SKILL.md", "CHANGELOG.md", "DEVELOPMENT.md", "reports/SOURCE_CHANGELOG.md",
             "SGI-Plugins/README.md")
TEXT_DIRECTORIES = ("references", "scripts", "tests", "web", "plugin-system")
TEXT_EXTENSIONS = {".md", ".json", ".yaml", ".py", ".js", ".css"}
PARTIAL_NOTICE = "Some gallery images are unavailable in this package. You can browse the work descriptions."
LIGHTWEIGHT_NOTICE = "This lightweight package contains work descriptions. Gallery images are available in the full package."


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
    "ahmad-logo.svg",
)


def build(output):
    html = text_only_gallery((ROOT / "index.html").read_text(encoding="utf-8"))
    members = [ROOT / name for name in TOP_LEVEL]
    members += [ROOT / "assets/branding" / file for file in BRANDING_FILES]
    for directory in TEXT_DIRECTORIES:
        members.extend(path for path in (ROOT / directory).rglob("*")
                       if path.is_file() and path.suffix in TEXT_EXTENSIONS)
    # Teaching plates belong to the skill, including the deliberately failed review detail.
    members.extend(path for path in (ROOT / "references/atlas").iterdir()
                   if path.is_file() and path.suffix in {".svg", ".webp"})
    if not all(path.is_file() and not path.is_symlink() for path in members):
        raise ValueError("An expected package resource is missing or symlinked.")
    with ZipFile(output, "x", compression=ZIP_DEFLATED) as archive:
        archive.writestr("index.html", html)
        for file in ("README.md", "README_AR.md"):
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
