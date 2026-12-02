#!/usr/bin/env python3
"""Sample a local, projected metric DEM as a finite square preview grid."""
import argparse
import json
import math
from pathlib import Path
import struct


def prepare(path, gdal, size=65, center=None, span=None, confirm_meters=False):
    if not path.is_file() or path.is_symlink():
        raise ValueError("Supply a local GeoTIFF file.")
    if not 3 <= size <= 129:
        raise ValueError("Grid size must be 3–129 samples per side.")
    ds = gdal.OpenEx(str(path), gdal.OF_RASTER | gdal.OF_READONLY, allowed_drivers=["GTiff"])
    if ds is None or ds.RasterCount != 1:
        raise ValueError("Supply a single-band GeoTIFF representing elevations.")
    srs = ds.GetSpatialRef()
    if not srs or not srs.IsProjected() or not math.isclose(srs.GetLinearUnits(), 1):
        raise ValueError("Supply a DEM in a projected coordinate reference system with metre units.")
    transform = ds.GetGeoTransform(can_return_null=True)
    if not transform or transform[1] <= 0 or transform[2] or transform[4] or transform[5] >= 0:
        raise ValueError("Supply a north-up raster with an affine transform.")
    band = ds.GetRasterBand(1)
    unit = (band.GetUnitType() or "").lower().strip()
    if unit not in {"m", "meter", "metre", "meters", "metres"} and (unit or not confirm_meters):
        raise ValueError("This preview expects elevation in metres. Confirm known metres with --confirm-meters when the band has no unit metadata.")
    west, north = transform[0], transform[3]
    dx, dy = transform[1], -transform[5]
    east, south = west + ds.RasterXSize * dx, north - ds.RasterYSize * dy
    x, y = center or ((west + east) / 2, (south + north) / 2)
    available = 2 * min(x - west - dx / 2, east - dx / 2 - x, y - south - dy / 2, north - dy / 2 - y)
    span = min(available, 17000) if span is None else span
    if not all(map(math.isfinite, (x, y, span))) or not 100 <= span <= min(available, 17000):
        raise ValueError("Use a square window of 100–17000 m contained within the source grid.")
    mask = band.GetMaskBand()
    all_valid = band.GetMaskFlags() == gdal.GMF_ALL_VALID
    scale, offset = band.GetScale(), band.GetOffset()
    scale = 1 if scale is None else scale
    offset = 0 if offset is None else offset
    elevations = []
    cache = {}
    for row in range(size):
        py = y + span * (.5 - row / (size - 1))
        iy = math.floor((north - py) / dy)
        for col in range(size):
            px = x + span * (col / (size - 1) - .5)
            ix = math.floor((px - west) / dx)
            if (ix, iy) not in cache:
                elevation = None
                if all_valid or mask.ReadRaster(ix, iy, 1, 1) != b"\x00":
                    value, = struct.unpack("=d", band.ReadRaster(ix, iy, 1, 1, buf_type=gdal.GDT_Float64))
                    transformed = value * scale + offset
                    if math.isfinite(transformed):
                        elevation = round(transformed, 3)
                cache[ix, iy] = elevation
            elevations.append(cache[ix, iy])
    if not any(value is not None for value in elevations):
        raise ValueError("The selected DEM window contains no usable elevation samples.")
    authority, code = srs.GetAuthorityName(None), srs.GetAuthorityCode(None)
    return {"schema": "sgi-dem-grid-1", "source": path.name, "crs": f"{authority}:{code}" if authority and code else srs.GetName(),
            "crs_wkt": srs.ExportToWkt(), "vertical_reference": srs.GetAttrValue("VERT_CS") or srs.GetAttrValue("VERTCRS"),
            "origin_m": [x, y], "span_m": span, "size": size, "elevations_m": elevations,
            "source_resolution_m": [dx, dy], "preview_spacing_m": span / (size - 1), "resampling": "nearest source pixel, with mask"}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--center", type=float, nargs=2, metavar=("EAST", "NORTH"))
    parser.add_argument("--span", type=float, help="Window side in metres")
    parser.add_argument("--size", type=int, default=65, help="Samples per side")
    parser.add_argument("--confirm-meters", action="store_true", help="Use when the verified unit is metres and band unit metadata is empty")
    args = parser.parse_args()
    try:
        from osgeo import gdal
        gdal.UseExceptions()
        grid = prepare(args.input, gdal, args.size, args.center, args.span, args.confirm_meters)
        with args.output.open("x", encoding="utf-8") as stream:
            json.dump(grid, stream, ensure_ascii=False, allow_nan=False)
            stream.write("\n")
    except (ImportError, OSError, RuntimeError, ValueError) as exc:
        parser.exit(2, f"DEM preview unavailable: {exc}\n")


if __name__ == "__main__":
    main()
