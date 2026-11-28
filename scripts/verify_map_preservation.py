#!/usr/bin/env python3
"""Read-only raster-map preservation check; requires Pillow.

Usage: python verify_map_preservation.py source.png final.png edit-mask.png
The binary grayscale mask uses 255=editable and 0=protected.
Exit codes: 0=checks passed, 1=checks failed, 2=invalid inputs/tool error.
No image is written. An optional JSON report is created exclusively.
"""
from __future__ import annotations

import argparse
from contextlib import ExitStack
import hashlib
import json
import math
from pathlib import Path
import re
import sys
import warnings

from PIL import Image, ImageChops


SUPPORTED_MODES = {"1", "L", "LA", "P", "RGB", "RGBA"}
DPI_TOLERANCE = 0.02


def mask_pixel_counts(mask: Image.Image) -> tuple[int, int]:
    if mask.mode not in {"1", "L"}:
        raise ValueError("authorization mask must be 1-bit or 8-bit grayscale")
    histogram = mask.convert("L").histogram()
    if sum(histogram[1:255]):
        raise ValueError("authorization mask must contain only 0 and 255")
    protected, editable = histogram[0], histogram[255]
    if not protected or not editable:
        raise ValueError("mask must contain both protected and editable pixels")
    return protected, editable


def sha256(path: Path) -> str:
    result = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            result.update(chunk)
    return result.hexdigest()


def raster_grid(path):
    from osgeo import gdal

    with gdal.ExceptionMgr(), gdal.Open(str(path)) as raster:
        crs = raster.GetSpatialRef()
        transform = raster.GetGeoTransform(can_return_null=True)
        if crs is None or transform is None:
            raise ValueError("The raster needs an affine grid and CRS.")
        return {
            "crs": crs,
            "transform": list(transform),
            "pixel_reference": raster.GetMetadataItem("AREA_OR_POINT"),
            "files": {str(Path(file).resolve()): sha256(Path(file)) for file in raster.GetFileList()},
        }


def verify_grid(source, edited):
    original, delivered = raster_grid(source), raster_grid(edited)
    crs, delivered_crs = original.pop("crs"), delivered.pop("crs")
    same_crs = bool(delivered_crs.IsSame(crs))
    same_grid = original["transform"] == delivered["transform"]
    same_reference = original["pixel_reference"] == delivered["pixel_reference"]
    authority = delivered_crs.GetAuthorityName(None), delivered_crs.GetAuthorityCode(None)
    return {
        "status": "passed" if same_crs and same_grid and same_reference else "failed",
        "checks": {"crs": same_crs, "transform": same_grid, "pixel_reference": same_reference},
        "source": original,
        "delivered": {**delivered, "crs": ":".join(authority) if all(authority) else delivered_crs.ExportToWkt()},
    }


def _positive_int(value: str) -> int:
    number = int(value)
    if number <= 0:
        raise argparse.ArgumentTypeError("must be a positive integer")
    return number


def _positive_float(value: str) -> float:
    number = float(value)
    if not math.isfinite(number) or number <= 0:
        raise argparse.ArgumentTypeError("must be a finite positive number")
    return number


def _dpi(image: Image.Image) -> list[float] | None:
    value = image.info.get("dpi")
    if not isinstance(value, (list, tuple)) or len(value) != 2:
        return None
    try:
        values = [float(number) for number in value]
    except (TypeError, ValueError):
        return None
    return values if all(math.isfinite(n) and n > 0 for n in values) else None


def verify(
    original: Path,
    edited: Path,
    mask: Path,
    *,
    expected_source_sha256: str | None = None,
    expected_dpi: float | None = None,
    max_pixels: int | None = None,
) -> dict:
    """Compare decoded RGBA pixels; do not certify geography or mask selection."""
    paths = [Path(value).resolve(strict=True) for value in (original, edited, mask)]
    if any(paths[i].samefile(paths[j]) for i in range(3) for j in range(i)):
        raise ValueError("source, edited image and mask must be distinct files")
    if expected_source_sha256 is not None and not re.fullmatch(
        r"[0-9a-fA-F]{64}", expected_source_sha256
    ):
        raise ValueError("expected source SHA-256 must contain 64 hex characters")
    if expected_dpi is not None and (
        not math.isfinite(expected_dpi) or expected_dpi <= 0
    ):
        raise ValueError("expected DPI must be finite and positive")
    if max_pixels is not None and max_pixels <= 0:
        raise ValueError("max_pixels must be positive")

    hashes = dict(zip(("source", "edited", "mask"), map(sha256, paths)))
    checks = {
        "dimensions_match": None,
        "source_matches_recorded_hash": (
            hashes["source"] == expected_source_sha256.lower()
            if expected_source_sha256 is not None else None
        ),
        "orientation_is_baseline": None,
        "icc_profile_unchanged": None,
        "requested_dpi_matches": None,
        "protected_pixels_unchanged": None,
        "authorized_pixels_changed": None,
    }
    report = {
        "schema_version": "1.0",
        "status": "failed",
        "comparison": "exact decoded 8-bit RGBA, including alpha",
        "mask_convention": "255=editable; 0=protected",
        "sha256": hashes,
        "checks": checks,
        "limits": [
            "Mask selection, projection, geography, science and style need separate review.",
            "A null check is not run, not a verified claim.",
            "Source hash is a pre-edit identity check only when an expected hash is supplied.",
        ],
    }
    previous_limit = Image.MAX_IMAGE_PIXELS
    try:
        if max_pixels is not None:
            Image.MAX_IMAGE_PIXELS = max_pixels
        with warnings.catch_warnings(), ExitStack() as stack:
            warnings.simplefilter("error", Image.DecompressionBombWarning)
            source, output, authorized = [
                stack.enter_context(Image.open(path)) for path in paths
            ]
            for picture in (source, output, authorized):
                if getattr(picture, "n_frames", 1) != 1:
                    raise ValueError("multi-frame images need an explicit single-frame baseline")
                if picture.getexif().get(274, 1) != 1:
                    raise ValueError("EXIF orientation must be normalized in an agreed baseline")
            if source.mode not in SUPPORTED_MODES or output.mode not in SUPPORTED_MODES:
                raise ValueError("establish an 8-bit RGB/RGBA/grayscale/palette baseline first")
            checks["orientation_is_baseline"] = True
            checks["icc_profile_unchanged"] = (
                source.info.get("icc_profile", b"") == output.info.get("icc_profile", b"")
            )
            report["dimensions"] = {
                "source": list(source.size),
                "edited": list(output.size),
                "mask": list(authorized.size),
            }
            report["dpi"] = {"source": _dpi(source), "edited": _dpi(output)}
            if expected_dpi is not None:
                found = _dpi(output)
                checks["requested_dpi_matches"] = found is not None and all(
                    abs(value - expected_dpi) <= DPI_TOLERANCE for value in found
                )
            checks["dimensions_match"] = source.size == output.size == authorized.size
            if not checks["dimensions_match"]:
                return report

            protected, editable = mask_pixel_counts(authorized)

            changed_total = changed_protected = changed_editable = 0
            protected_bbox = None
            width, height = source.size
            # Tile the differences to avoid an additional full-canvas RGBA diff.
            # Pillow may still decode complete source images; this is not a GDAL
            # windowed reader or a guaranteed low-memory pipeline.
            for top in range(0, height, 512):
                for left in range(0, width, 512):
                    box = (left, top, min(left + 512, width), min(top + 512, height))
                    difference = ImageChops.difference(
                        source.crop(box).convert("RGBA"), output.crop(box).convert("RGBA")
                    )
                    bands = difference.split()
                    largest = bands[0]
                    for band in bands[1:]:
                        largest = ImageChops.lighter(largest, band)
                    changed = largest.point([0] + [255] * 255)
                    allowed = authorized.crop(box).convert("L")
                    outside = ImageChops.multiply(changed, ImageChops.invert(allowed))
                    inside = ImageChops.multiply(changed, allowed)
                    changed_total += changed.histogram()[255]
                    changed_protected += outside.histogram()[255]
                    changed_editable += inside.histogram()[255]
                    bounds = outside.getbbox()
                    if bounds:
                        current = [
                            left + bounds[0], top + bounds[1],
                            left + bounds[2], top + bounds[3],
                        ]
                        if protected_bbox is None:
                            protected_bbox = current
                        else:
                            protected_bbox = [
                                min(protected_bbox[0], current[0]),
                                min(protected_bbox[1], current[1]),
                                max(protected_bbox[2], current[2]),
                                max(protected_bbox[3], current[3]),
                            ]
            report["pixels"] = {
                "protected": protected,
                "editable": editable,
                "changed_total": changed_total,
                "changed_protected": changed_protected,
                "changed_editable": changed_editable,
                "changed_protected_bbox": protected_bbox,
            }
            checks["protected_pixels_unchanged"] = changed_protected == 0
            checks["authorized_pixels_changed"] = changed_editable > 0
            required = [
                "dimensions_match", "orientation_is_baseline", "icc_profile_unchanged",
                "protected_pixels_unchanged", "authorized_pixels_changed",
            ]
            if expected_source_sha256 is not None:
                required.append("source_matches_recorded_hash")
            if expected_dpi is not None:
                required.append("requested_dpi_matches")
            report["status"] = "passed" if all(checks[key] is True for key in required) else "failed"
            if hashes != dict(zip(("source", "edited", "mask"), map(sha256, paths))):
                raise ValueError("image bytes changed during verification")
            return report
    finally:
        Image.MAX_IMAGE_PIXELS = previous_limit


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("original", type=Path)
    parser.add_argument("edited", type=Path)
    parser.add_argument("mask", type=Path)
    parser.add_argument("--report", type=Path, help="create a new JSON report; never overwrite")
    parser.add_argument("--expected-source-sha256")
    parser.add_argument("--expected-dpi", type=_positive_float)
    parser.add_argument("--max-pixels", type=_positive_int, help="bounded per-image pixel allowance")
    parser.add_argument("--georeferenced", action="store_true", help="verify the source and delivered CRS, affine grid and sidecar identities with GDAL")
    args = parser.parse_args(argv)
    if args.report is not None and args.report.exists():
        parser.error("report already exists; choose a new report path")
    try:
        result = verify(
            args.original, args.edited, args.mask,
            expected_source_sha256=args.expected_source_sha256,
            expected_dpi=args.expected_dpi,
            max_pixels=args.max_pixels,
        )
        if args.georeferenced:
            try:
                result["georeferencing"] = verify_grid(args.original, args.edited)
            except (ImportError, ValueError, OSError, RuntimeError) as error:
                result["georeferencing"] = {"status": "blocked", "reason": str(error)}
        payload = json.dumps(result, indent=2, ensure_ascii=False) + "\n"
        if args.report is not None:
            with args.report.open("x", encoding="utf-8", newline="\n") as stream:
                stream.write(payload)
            print(f'{result["status"].upper()}: report saved to {args.report}')
        else:
            print(payload, end="")
        return 0 if result["status"] == "passed" and result.get("georeferencing", {"status": "passed"})["status"] == "passed" else 1
    except (ValueError, OSError, Image.DecompressionBombError, Image.DecompressionBombWarning) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
