#!/usr/bin/env python3
"""Build the offline visual guide or embeddable conversation guide."""
import argparse
import base64
import io
import json
import re
from pathlib import Path

from PIL import Image

try:
    from .build_lightweight import chat_source_hash, representation_images
except ImportError:
    from build_lightweight import chat_source_hash, representation_images

ROOT = Path(__file__).resolve().parents[1]
GUIDE = ROOT / "interactive-workflow"


def preview_data(path, width):
    with Image.open(ROOT / path) as image:
        image.thumbnail((width, round(width * 2 / 3)), Image.Resampling.LANCZOS)
        stream = io.BytesIO()
        image.save(stream, "WEBP", quality=80)
    return "data:image/webp;base64," + base64.b64encode(stream.getvalue()).decode("ascii")


def render(local=False):
    page = (GUIDE / "index.html").read_text(encoding="utf-8")
    body = page.split('<body class="guide-page">', 1)[1].split("</body>", 1)[0]
    bundle = (GUIDE / "scene.bundle.js").read_text(encoding="utf-8")
    styles = "\n".join((GUIDE / name).read_text(encoding="utf-8")
                       for name in ("scene.css", "stage.css"))
    if not local:
        styles += "\n" + (GUIDE / "chat.css").read_text(encoding="utf-8")
    for width in (360, 300, 260, 220, 180):
        registry = json.loads((ROOT / "references/styles/registry.json").read_text(encoding="utf-8"))
        for example in registry["examples"]:
            example["preview_data"] = preview_data(example["thumbnail"], width)
        catalog = "globalThis.SGI_STYLE_CATALOG=" + json.dumps(registry, ensure_ascii=False, separators=(",", ":")) + ";"
        assets = {mode: preview_data(path, width) for mode, path in representation_images(ROOT).items()}
        previews = "globalThis.SGI_REPRESENTATION_PREVIEWS=" + json.dumps(assets, separators=(",", ":")) + ";"
        script = re.sub(r"^globalThis\.SGI_STYLE_CATALOG=.*$", lambda _: previews + "\n" + catalog, bundle, flags=re.MULTILINE)
        document = f'<!-- SGI conversation sources: {chat_source_hash(ROOT)} -->\n{body}\n<style>{styles}</style>\n<script>{script}</script>\n'
        if local:
            return f'<!doctype html>\n<html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>SGI</title><body class="guide-page">{document}</body></html>'
        if len(document.encode("utf-8")) <= 1_000_000:
            return document
    raise ValueError("Conversation guide exceeds 1 MB.")


def build(output, local=False):
    document = render(local)
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(document, encoding="utf-8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    parser.add_argument("--local", action="store_true", help="Wrap the guide as a standalone local HTML file")
    args = parser.parse_args()
    build(args.output, args.local)
