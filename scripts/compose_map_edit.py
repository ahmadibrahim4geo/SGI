#!/usr/bin/env python3
"""Composite a registered illustration into a protected raster map's reviewed mask."""
import argparse
from io import BytesIO
from pathlib import Path
from tempfile import TemporaryDirectory

from PIL import Image

try:
    from .verify_map_preservation import SUPPORTED_MODES, sha256, verify
except ImportError:
    from verify_map_preservation import SUPPORTED_MODES, sha256, verify


def preserve_grid(source, staged):
    from osgeo import gdal

    # PNG uses a GDAL PAM sidecar for its affine grid and CRS.
    with gdal.ExceptionMgr():
        with gdal.Open(str(source)) as original:
            transform = original.GetGeoTransform(can_return_null=True)
            crs = original.GetSpatialRef()
            pixel_reference = original.GetMetadataItem("AREA_OR_POINT")
        if transform is None or crs is None:
            raise ValueError("A georeferenced export needs the original map's affine grid and CRS.")
        with gdal.Open(str(staged)) as raster:
            raster.SetGeoTransform(transform)
            raster.SetSpatialRef(crs)
            if pixel_reference:
                raster.SetMetadataItem("AREA_OR_POINT", pixel_reference)
        with gdal.Open(str(staged)) as restored:
            restored_crs = restored.GetSpatialRef()
            if (restored.GetGeoTransform() != transform or restored_crs is None or not restored_crs.IsSame(crs)
                    or restored.GetMetadataItem("AREA_OR_POINT") != pixel_reference):
                raise ValueError("Export readback changed the original map grid.")
    return staged.with_name(staged.name + ".aux.xml").read_bytes()


def compose(source, candidate, mask, output, source_digest=None, georeferenced=False):
    if output.suffix.lower() != ".png":
        raise ValueError("Use a lossless PNG master.")
    before = sha256(source)
    if source_digest and before != source_digest.lower():
        raise ValueError("The original map does not match the recorded digest.")
    with Image.open(source) as base, Image.open(candidate) as paint, Image.open(mask) as allowed:
        if base.size != paint.size or base.size != allowed.size:
            raise ValueError("The baseline, candidate and mask must share the exact pixel grid.")
        if base.mode not in SUPPORTED_MODES or paint.mode not in SUPPORTED_MODES or allowed.mode not in {"1", "L"}:
            raise ValueError("Use an 8-bit baseline and candidate and a binary grayscale mask.")
        if any(getattr(image, "n_frames", 1) != 1 or image.getexif().get(274, 1) != 1 for image in (base, paint, allowed)):
            raise ValueError("The source, candidate and mask must have the same normalized orientation.")
        mask_gray = allowed.convert("L")
        histogram = mask_gray.histogram()
        if sum(histogram[1:255]) or not histogram[0] or not histogram[255]:
            raise ValueError("The mask must contain both protected black and editable white pixels only.")
        options = {key: base.info[key] for key in ("dpi", "icc_profile") if key in base.info}
        encoded = BytesIO()
        Image.composite(paint.convert("RGBA"), base.convert("RGBA"), mask_gray).save(encoded, format="PNG", **options)
    with TemporaryDirectory(prefix="sgi-map-") as folder:
        staged = Path(folder) / "map.png"
        staged.write_bytes(encoded.getvalue())
        sidecar = preserve_grid(source, staged) if georeferenced else None
        report = verify(source, staged, mask, expected_source_sha256=before)
        if report["status"] != "passed":
            raise ValueError("The composited image failed the map preservation check.")
    if sidecar is None:
        with output.open("xb") as stream:
            stream.write(encoded.getbuffer())
    else:
        companion = output.with_name(output.name + ".aux.xml")
        created = []
        try:
            with companion.open("xb") as metadata_stream:
                created.append(companion)
                metadata_stream.write(sidecar)
            with output.open("xb") as image_stream:
                created.append(output)
                image_stream.write(encoded.getbuffer())
        except OSError:
            for path in created:
                path.unlink(missing_ok=True)
            raise
    return report


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for field in ("source", "candidate", "mask", "output"):
        parser.add_argument(field, type=Path)
    parser.add_argument("--source-sha256")
    parser.add_argument("--georeferenced", action="store_true", help="retain the original affine grid and CRS in a GDAL sidecar")
    args = parser.parse_args()
    try:
        result = compose(args.source, args.candidate, args.mask, args.output, args.source_sha256, args.georeferenced)
    except (OSError, ValueError, RuntimeError, ImportError) as error:
        parser.exit(2, f"{error}\n")
    print(f"Verified {result['pixels']['protected']} protected pixels and {result['pixels']['changed_editable']} changed editable pixels.")
