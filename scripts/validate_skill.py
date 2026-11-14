#!/usr/bin/env python3
"""Validate skill resources and the user-selected reference catalog (requires Pillow).
Asset integrity is independent from style quality and scientific correctness.
"""
from pathlib import Path
import argparse
import hashlib
import json
import re
import sys

REQUIRED = [
    "SKILL.md", "README_AR.md", "references/visual-style.md",
    "references/reference-library.md", "references/phenomenon-research.md",
    "references/data-and-terrain.md", "references/composition-and-scale.md",
    "references/causal-spatial-reasoning.md", "references/scene-logic-template.md",
    "references/causal-regression-tests.md", "references/environment-catalog.md",
    "references/scientific-accuracy.md", "references/quality-checklist.md",
    "references/regression-tests.md", "references/agent-handoff.md",
    "references/uploaded-map-workflow.md", "references/map-edit-contract-template.md",
    "references/learning-from-product-examples.md",
    "references/intake-and-four-modes.md", "references/scientific-sources.md",
    "references/camera-and-framing.md", "references/viewpoint-reframing.md",
    "references/viewpoint-regression-tests.md",
    "assets/style-examples/manifest.md", "assets/style-examples/catalog.json",
    "assets/style-examples/source-name-translations.json",
    "scripts/verify_map_preservation.py", "tests/test_map_preservation.py",
    "tests/test_reference_catalog.py",
]
MAX_REFERENCE_PIXELS = 250_000_000


def _sha256(path):
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for block in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(block)
    return digest.hexdigest()


def validate_assets(root):
    """Check the catalog without editing any image; return problems and counts."""
    style_root = Path(root) / "assets" / "style-examples"
    try:
        catalog = json.loads((style_root / "catalog.json").read_text(encoding="utf-8"))
        images = catalog["images"]
        if not isinstance(images, list) or not images:
            raise ValueError("images must be a nonempty list")
    except (OSError, ValueError, KeyError, TypeError) as exc:
        return [f"Invalid reference catalog: {exc}"], 0, 0
    problems = []
    if catalog.get("schema_version") != "1.0":
        problems.append("Unsupported reference catalog schema")
    if type(catalog.get("expected_asset_count")) is not int or catalog["expected_asset_count"] != len(images):
        problems.append("Catalog original count differs from expected_asset_count")
    try:
        from PIL import Image
    except ImportError:
        return ["Pillow is required to validate reference images"], len(images), 0

    expected = set()
    ids = set()
    previews = 0

    def check_image(record, *, preview=False):
        file = record.get("file") if isinstance(record, dict) else None
        pattern = r"previews/[a-z0-9]+(?:-[a-z0-9]+)*\.png" if preview else r"[a-z0-9]+(?:-[a-z0-9]+)*\.png"
        if not isinstance(file, str) or not re.fullmatch(pattern, file):
            problems.append(f"Invalid asset path: {file}")
            return
        if file in expected:
            problems.append(f"Duplicate asset path: {file}")
            return
        expected.add(file)
        path = style_root / file
        width, height = record.get("width"), record.get("height")
        if type(width) is not int or type(height) is not int or min(width, height) <= 0 or width * height > MAX_REFERENCE_PIXELS:
            problems.append(f"Invalid/beyond-limit dimensions: {file}")
            return
        digest = record.get("sha256")
        if not isinstance(digest, str) or not re.fullmatch(r"[0-9a-f]{64}", digest):
            problems.append(f"Invalid SHA-256: {file}")
            return
        if path.is_symlink() or not path.is_file():
            problems.append(f"Missing or symlinked reference: {file}")
            return
        try:
            if _sha256(path) != digest:
                problems.append(f"SHA-256 mismatch: {file}")
            if "bytes" in record and path.stat().st_size != record["bytes"]:
                problems.append(f"File-size mismatch: {file}")
            with Image.open(path) as picture:
                if picture.format != "PNG" or picture.size != (width, height):
                    problems.append(f"Format/dimension mismatch: {file}")
                picture.verify()
        except (OSError, ValueError, Image.DecompressionBombError) as exc:
            problems.append(f"Bad reference {file}: {exc}")

    prior_limit = Image.MAX_IMAGE_PIXELS
    try:
        Image.MAX_IMAGE_PIXELS = MAX_REFERENCE_PIXELS
        for row in images:
            if not isinstance(row, dict):
                problems.append("Catalog image entry is not an object")
                continue
            file = row.get("file")
            identifier = row.get("id")
            if not isinstance(identifier, str) or identifier in ids:
                problems.append(f"Missing/duplicate reference id: {identifier}")
            if isinstance(identifier, str):
                ids.add(identifier)
            if row.get("science_status") != "NOT_INDEPENDENTLY_VALIDATED":
                problems.append(f"Scientific status must remain separate from style approval: {file}")
            for field in ("learn", "do_not_copy", "tags"):
                value = row.get(field)
                if not isinstance(value, list) or not value or not all(isinstance(v, str) and v.strip() for v in value):
                    problems.append(f"Missing/invalid {field}: {file}")
            if not isinstance(row.get("original_name"), str) or not row["original_name"].endswith(".png"):
                problems.append(f"Missing original filename: {file}")
            check_image(row)
            if "preview" in row:
                previews += 1
                variant = row["preview"]
                if not isinstance(variant, dict):
                    problems.append(f"Invalid preview object: {file}")
                else:
                    if variant.get("derived_from_sha256") != row.get("sha256"):
                        problems.append(f"Preview source mismatch: {file}")
                    check_image(variant, preview=True)
    finally:
        Image.MAX_IMAGE_PIXELS = prior_limit

    actual = {path.relative_to(style_root).as_posix() for path in style_root.rglob("*.png")}
    for file in sorted(actual - expected):
        problems.append(f"Uncataloged image: {file}")
    for file in sorted(expected - actual):
        problems.append(f"Catalog image absent: {file}")
    return problems, len(images), previews


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[1])
    root = parser.parse_args().root.resolve()
    problems = [f"Missing required file: {file}" for file in REQUIRED if not (root / file).is_file()]
    entry = root / "SKILL.md"
    if entry.is_file():
        body = entry.read_text(encoding="utf-8")
        if not body.startswith("---\n") or "name: scientific-geomorphology-illustration" not in body[:500]:
            problems.append("Skill frontmatter missing or name differs")
        for reference in (
            "references/causal-spatial-reasoning.md",
            "references/scene-logic-template.md",
            "references/causal-regression-tests.md",
            "references/uploaded-map-workflow.md",
            "references/map-edit-contract-template.md",
            "references/learning-from-product-examples.md",
            "references/intake-and-four-modes.md",
            "references/scientific-sources.md",
            "references/viewpoint-reframing.md",
            "references/viewpoint-regression-tests.md",
        ):
            if reference not in body:
                problems.append(f"Critical module not routed: {reference}")
        if "REQUIRED" not in body or "STYLE FIRST" not in body:
            problems.append("Missing mandatory reasoning or style-first instruction")
        # \x60 is a Markdown inline-code backtick.
        for reference in re.findall(r"\x60((?:references|assets)/[^\x60]+\.md)\x60", body):
            if not (root / reference).is_file():
                problems.append(f"Broken inline reference: {reference}")
    asset_problems, originals, previews = validate_assets(root)
    problems.extend(asset_problems)
    if problems:
        for problem in problems:
            print("FAIL:", problem)
        return 1
    print(f"PASS: skill resources, {originals} product-example copies and {previews} preview variant(s); dimensions, PNG integrity and SHA-256 checked")
    print("NOTE: style, scientific plausibility and geographic accuracy require separate visual/domain review")
    return 0


if __name__ == "__main__":
    sys.exit(main())
