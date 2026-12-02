#!/usr/bin/env python3
"""Validate the full, gallery, or text-only skill package and its local resources.
Full image verification requires Pillow.
"""
from pathlib import Path
import argparse
import hashlib
import json
import re
import sys

REQUIRED = [
    "interactive-workflow/index.html", "interactive-workflow/scene.mjs",
    "interactive-workflow/camera-model.mjs", "interactive-workflow/terrain.mjs", "interactive-workflow/reference-valley.mjs",
    "interactive-workflow/island-world.mjs", "interactive-workflow/island-detail.mjs", "interactive-workflow/palette.mjs",
    "interactive-workflow/scene.css", "interactive-workflow/stage.css",
    "interactive-workflow/build_standalone.cjs",
    "interactive-workflow/scene.bundle.js", "interactive-workflow/scene-brief.mjs",
    "interactive-workflow/scene-request.mjs", "interactive-workflow/scene-session.mjs",
    "interactive-workflow/scene-constraints.mjs", "interactive-workflow/scene-execution.mjs",
    "interactive-workflow/representation.mjs", "interactive-workflow/chat-preview.html", "agents/drawing-dialogue.md",
    "interactive-workflow/scene.schema.json", "interactive-workflow/chat.css",
    "scripts/build_interactive_chat.py", "scripts/inspect_scene_gis.py", "scripts/prepare_scene_dem.py",
    "scripts/import_scene_gis.py",
    "references/interactive-workflow.md",
    "references/illustration-style-system.md", "references/adaptive-drawing-dialogue.md",
    "references/styles/registry.json", "references/styles/trial-review.md", "references/styles/trial-prompts.json",
    "scripts/resolve_illustration_style.py", "web/styles.js", "agents/openai.yaml",
    "SKILL.md", "README.md", "GUIDE_AR.md", "requirements.txt", "requirements-terrain.txt",
    "references/visual-style.md",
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
    "references/execution-protocol.md", "references/session-capture-template.md",
    "references/source-registry.json", "references/phenomena/README.md",
    "references/source-research-rules.md", "references/scientific-regression-tests.md",
    "references/atlas/README.md", "references/atlas/dune-pair.svg", "references/atlas/dunes-west.webp",
    "references/atlas/dune-error.webp", "references/atlas/dunes-north.webp",
    "references/atlas/oxbow-sequence.svg", "references/atlas/terrain-section.svg",
    "references/atlas/dunes-south.webp", "references/atlas/valley-mesh.webp",
    "references/atlas/meanderpy-cutoff.webp",
    "references/atlas/valley-illustrated.webp", "references/atlas/oxbow-illustrated.webp",
    "references/atlas/wadi-crossing-detail.webp",
    "references/artwork-provenance.json",
    "scripts/build_plugin.py", "plugin-system/plugin.json", "SGI-Plugins/README.md",
    "references/phenomena/parabolic-dune.yaml", "references/phenomena/meander-cutoff.yaml",
    "scripts/draw_terrain_section.py", "scripts/model_cutoff_guide.py",
    "references/canvas-formats.md", "references/image-models-and-sizing.md", "references/image-model-capabilities.json",
    "reports/SOURCE_CHANGELOG.md",
    "scripts/verify_map_preservation.py", "tests/test_map_preservation.py",
    "scripts/validate_scientific_registry.py", "scripts/build_lightweight.py",
    "scripts/check_image_model_size.py", "scripts/check_dimensions.py", "tests/test_image_model_sizes.py",
    "scripts/resolve_canvas_size.py",
    "tests/test_reference_catalog.py", "tests/test_scientific_registry.py",
    "tests/test_package_profiles.py",
    "index.html", "web/site.js", "web/site.css", "web/i18n.js",
    "assets/branding/sgi-logo.png", "assets/branding/sgi-logo-384.png",
    "assets/branding/sgi-banner.png", "assets/branding/sgi-banner.webp",
    "assets/branding/sgi-icon.ico", "assets/branding/sgi-icon-64.png",
    "assets/branding/sgi-icon-256.png", "assets/branding/ahmad-logo.svg",
]
EXAMPLE_METADATA = (
    "assets/style-examples/manifest.md",
    "assets/style-examples/catalog.json",
    "assets/style-examples/source-name-translations.json",
    "assets/gallery/manifest.json",
)
PRODUCT_IMAGE_TYPES = {".png", ".webp", ".jpg", ".jpeg", ".avif", ".gif", ".svg", ".tif", ".tiff", ".bmp"}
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


def validate_gallery(root):
    """Verify each website derivative against the manifest and original catalog."""
    from PIL import Image

    gallery = root / "assets/gallery"
    try:
        manifest = json.loads((gallery / "manifest.json").read_text(encoding="utf-8"))
        catalog = json.loads((root / "assets/style-examples/catalog.json").read_text(encoding="utf-8"))
        originals = {entry["id"]: entry for entry in catalog["images"]}
        rows = manifest["images"]
        if manifest["schema_version"] != "1.0" or manifest["source_catalog"] != "../style-examples/catalog.json":
            raise ValueError("invalid gallery schema or original catalog reference")
        if not isinstance(rows, list) or not all(isinstance(row, dict) for row in rows):
            raise ValueError("gallery images must be a list of objects")
        if len(rows) != len(originals) or {row["id"] for row in rows} != originals.keys():
            raise ValueError("gallery IDs differ from original catalog")
    except (OSError, ValueError, KeyError, TypeError) as exc:
        return [f"Invalid gallery manifest: {exc}"], 0

    problems = []
    files = set()
    for row in rows:
        identifier = row["id"]
        if not isinstance(identifier, str) or not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", identifier):
            problems.append(f"Invalid gallery id: {identifier}")
            continue
        original = originals[identifier]
        if (row.get("source"), row.get("source_sha256"), row.get("source_width"), row.get("source_height")) != (
            f"../style-examples/{original['file']}", original["sha256"], original["width"], original["height"]
        ):
            problems.append(f"Gallery source mismatch: {identifier}")
        for kind, file, maximum in (
            ("display", f"{identifier}.webp", 1600),
            ("thumbnail", f"thumbs/{identifier}.webp", 640),
        ):
            files.add(file)
            path = gallery / file
            try:
                record = row[kind]
                if record["file"] != file or path.is_symlink() or not path.is_file():
                    raise ValueError("invalid path, symlink or missing derivative")
                if path.stat().st_size != record["bytes"] or _sha256(path) != record["sha256"]:
                    raise ValueError("size or SHA-256 mismatch")
                with Image.open(path) as picture:
                    expected = (record["width"], record["height"])
                    if picture.format != "WEBP" or picture.size != expected or max(expected) > maximum:
                        raise ValueError("format, dimensions or size limit mismatch")
                    picture.load()
            except (OSError, ValueError, KeyError, TypeError, Image.DecompressionBombError) as exc:
                problems.append(f"Bad gallery derivative {file}: {exc}")
    extra = {path.relative_to(gallery).as_posix() for path in gallery.rglob("*.webp")} - files
    problems.extend(f"Uncataloged gallery derivative: {file}" for file in sorted(extra))
    return problems, len(files)


def profile_asset_problems(root, profile):
    if profile in {"full-assets", "gallery"}:
        return [f"Missing required file: {file}" for file in EXAMPLE_METADATA if not (root / file).is_file()]
    problems = [f"Lightweight package contains full asset metadata: {file}"
                for file in EXAMPLE_METADATA if (root / file).exists()]
    for directory in ("assets/style-examples", "assets/gallery"):
        for path in sorted((root / directory).rglob("*")):
            if path.suffix.lower() in PRODUCT_IMAGE_TYPES:
                problems.append(f"Lightweight package contains product media: {path.relative_to(root).as_posix()}")
    return problems


def validate_styles(root):
    """Read back every selected compact style image in full and portable packages."""
    try:
        from PIL import Image
        registry = json.loads((root / "references/styles/registry.json").read_text(encoding="utf-8"))
        examples = registry["examples"]
        if len(registry["levels"]) != 10 or len(examples) != 23:
            raise ValueError("Expected 23 valley style examples and ten realism profiles")
        if registry["defaults"]["realism_level"] != 60:
            raise ValueError("Realism default differs from the reviewed 60% profile")
        profiles = [item["id"] for item in registry["profiles"]]
        if set(profiles) != {item["style_id"] for item in examples}:
            raise ValueError("Every style profile needs a valley example")
        if profiles[profiles.index("japanese-anime") + 1] != "cartoon-3d":
            raise ValueError("3D Cartoon must directly follow Japanese Anime")
        if any("lab-previews/" in item["image"] for item in examples):
            raise ValueError("Style selection uses valley images only")
        seen = set()
        for item in examples:
            if item["id"] in seen:
                raise ValueError("Duplicate style example ID")
            seen.add(item["id"])
            for field in ("image", "thumbnail"):
                path = root / item[field]
                if path.is_symlink() or not path.resolve().is_relative_to(root.resolve() / "references/styles"):
                    raise ValueError("Unsafe style image path")
                with Image.open(path) as picture:
                    picture.verify()
            if _sha256(root / item["image"]) != item["sha256"]:
                raise ValueError(f"Style image hash mismatch: {item['id']}")
        for name in ("comparison.webp", "hybrid-comparison.webp"):
            with Image.open(root / "references/styles" / name) as picture:
                picture.verify()
    except (ImportError, OSError, ValueError, KeyError, TypeError) as exc:
        return [f"Style system validation failed: {exc}"]
    return []


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument("--assets", choices=("full-assets", "gallery", "lightweight"), default="full-assets",
                        help="explicit package profile (default: full-assets)")
    args = parser.parse_args()
    root = args.root.resolve()
    problems = [f"Missing required file: {file}" for file in REQUIRED if not (root / file).is_file()]
    problems.extend(validate_styles(root))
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
            "references/canvas-formats.md",
            "references/image-models-and-sizing.md",
            "references/scientific-sources.md",
            "references/phenomena/README.md",
            "references/atlas/README.md",
            "references/viewpoint-reframing.md",
            "references/viewpoint-regression-tests.md",
            "references/execution-protocol.md",
            "references/session-capture-template.md",
        ):
            if reference not in body:
                problems.append(f"Critical module not routed: {reference}")
        for reference in ("agents/drawing-dialogue.md", "references/quality-checklist.md"):
            if reference not in body:
                problems.append(f"Critical module not routed: {reference}")
        for reference in re.findall(r"(?:\x60|\]\()((?:references|assets|agents)/[^\x60)\s]+\.md)(?:#[^\s)]*)?", body):
            if args.assets == "lightweight" and reference in EXAMPLE_METADATA:
                continue
            if not (root / reference).is_file():
                problems.append(f"Broken inline reference: {reference}")
    asset_problems = profile_asset_problems(root, args.assets)
    problems.extend(asset_problems)
    if not asset_problems and args.assets == "full-assets":
        asset_problems, originals, previews = validate_assets(root)
        problems.extend(asset_problems)
        if not asset_problems:
            gallery_problems, derivatives = validate_gallery(root)
            problems.extend(gallery_problems)
    if not asset_problems and args.assets == "gallery":
        gallery_problems, derivatives = validate_gallery(root)
        problems.extend(gallery_problems)
    if args.assets == "lightweight" and (root / "index.html").is_file():
        html = (root / "index.html").read_text(encoding="utf-8")
        if re.search(r'(?:src|href)="assets/(?:style-examples|gallery)/', html):
            problems.append("Lightweight showcase still links to omitted example assets")
    if problems:
        for problem in problems:
            print("FAIL:", problem)
        return 1
    if args.assets == "lightweight":
        print("PASS: lightweight skill resources and text-only showcase; product images intentionally omitted")
    elif args.assets == "gallery":
        print(f"PASS: installed skill resources and {derivatives} gallery derivatives; format, dimensions and SHA-256 checked")
    else:
        print(f"PASS: full-assets skill resources, {originals} product examples, {previews} PNG preview(s) "
              f"and {derivatives} gallery derivatives; format, dimensions and SHA-256 checked")
    print("NOTE: style, scientific plausibility and geographic accuracy require separate visual/domain review")
    return 0


if __name__ == "__main__":
    sys.exit(main())
