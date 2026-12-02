#!/usr/bin/env python3
"""Inventory local scene inputs with read-only GDAL metadata. No reprojection or editing."""
import argparse
import json
import math
from pathlib import Path

DRIVERS = {
    ".tif": ["GTiff"], ".tiff": ["GTiff"], ".img": ["HFA"], ".asc": ["AAIGrid"],
    ".gpkg": ["GPKG"], ".shp": ["ESRI Shapefile"], ".geojson": ["GeoJSON"],
    ".gdb": ["OpenFileGDB"], ".kml": ["LIBKML", "KML"],
    ".png": ["PNG"], ".jpg": ["JPEG"], ".jpeg": ["JPEG"],
}
SIDECARS = {".dbf", ".shx", ".prj", ".cpg", ".sbn", ".sbx", ".ovr", ".aux", ".tfw", ".jgw", ".pgw", ".msk"}


def sources(path):
    if path.is_symlink():
        raise ValueError("Supply the actual local file or directory, not a symlink.")
    if path.is_file() or path.suffix.lower() == ".gdb":
        yield path, path.name
        return
    if not path.is_dir():
        raise ValueError("Input is not an available local file or folder.")
    # Keep the scope to direct children of the specified folder. A FileGDB is one dataset.
    for child in sorted(path.iterdir(), key=lambda item: item.name.casefold()):
        if child.is_symlink() or (hasattr(child, "is_junction") and child.is_junction()):
            continue
        if child.suffix.lower() not in SIDECARS and (child.is_file() or child.suffix.lower() == ".gdb"):
            yield child, child.name


def crs_info(srs):
    if not srs:
        return None
    authority = srs.GetAuthorityName(None)
    code = srs.GetAuthorityCode(None)
    return {
        "name": srs.GetName(), "authority": f"{authority}:{code}" if authority and code else None,
        "projected": bool(srs.IsProjected()),
        "horizontal_units": srs.GetLinearUnitsName() if srs.IsProjected() else srs.GetAngularUnitsName() if srs.IsGeographic() else None,
        "vertical_reference": srs.GetAttrValue("VERT_CS") or srs.GetAttrValue("VERTCRS"),
        "wkt": srs.ExportToWkt(),
    }


def raster_info(dataset, gdal):
    width, height = dataset.RasterXSize, dataset.RasterYSize
    transform = dataset.GetGeoTransform(can_return_null=True)
    extent = None
    resolution = None
    if transform:
        corners = [gdal.ApplyGeoTransform(transform, x, y) for x, y in [(0, 0), (width, 0), (width, height), (0, height)]]
        extent = [min(p[0] for p in corners), min(p[1] for p in corners), max(p[0] for p in corners), max(p[1] for p in corners)]
        resolution = [math.hypot(transform[1], transform[4]), math.hypot(transform[2], transform[5])]
    bands = []
    for index in range(1, dataset.RasterCount + 1):
        band = dataset.GetRasterBand(index)
        nodata = band.GetNoDataValue()
        if isinstance(nodata, float) and not math.isfinite(nodata):
            nodata = str(nodata)
        bands.append({"band": index, "type": gdal.GetDataTypeName(band.DataType), "nodata": nodata,
                      "units": band.GetUnitType() or None, "scale": band.GetScale(), "offset": band.GetOffset(),
                      "mask_flags": band.GetMaskFlags()})
    return {"shape": [height, width], "crs": crs_info(dataset.GetSpatialRef()), "extent": extent,
            "resolution": resolution, "bands": bands, "terrain_role": "unconfirmed"}


def vector_info(layer, ogr):
    definition = layer.GetLayerDefn()
    extent = layer.GetExtent(force=0)
    return {"layer_name": layer.GetName(), "geometry": ogr.GeometryTypeToName(layer.GetGeomType()),
            "crs": crs_info(layer.GetSpatialRef()), "extent": [extent[0], extent[2], extent[1], extent[3]] if extent else None,
            "fields": [{"name": field.GetName(), "type": field.GetTypeName()} for field in
                       (definition.GetFieldDefn(index) for index in range(definition.GetFieldCount()))]}


def inspect(path, gdal, ogr):
    records = []
    for source, name in sources(path):
        record = {"id": f"source-{len(records)+1}", "path_or_reference": name, "status": "unsupported", "limitations": []}
        records.append(record)
        drivers = DRIVERS.get(source.suffix.lower())
        if not drivers:
            continue
        try:
            dataset = gdal.OpenEx(str(source), gdal.OF_READONLY | gdal.OF_RASTER | gdal.OF_VECTOR, allowed_drivers=drivers)
            if dataset is None:
                raise ValueError("No allowed driver opened this input.")
            record["format"] = dataset.GetDriver().ShortName
            if dataset.RasterCount:
                record["raster"] = raster_info(dataset, gdal)
                if not record["raster"]["crs"]:
                    record["limitations"].append("Raster CRS unknown. Do not use for georeferenced measurement.")
                record["limitations"].append("Confirm raster role and vertical reference before using it as a DEM.")
            if dataset.GetLayerCount():
                record["layers"] = [vector_info(dataset.GetLayerByIndex(i), ogr) for i in range(dataset.GetLayerCount())]
                if any(not layer["crs"] for layer in record["layers"]):
                    record["limitations"].append("At least one layer has unknown CRS.")
            dataset = None
            record["status"] = "inspected"
        except (RuntimeError, ValueError, OSError):
            record["status"] = "unreadable"
            record["limitations"].append("GDAL did not return readable metadata for an allowed driver.")
    return {"gdal_version": gdal.VersionInfo("RELEASE_NAME"), "extent_order": ["min_x", "min_y", "max_x", "max_y"],
            "provenance": "User-supplied local input. Paths are relative names.", "sources": records}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path, help="A local file or folder explicitly supplied for inspection")
    args = parser.parse_args()
    try:
        from osgeo import gdal, ogr
        gdal.UseExceptions()
        result = inspect(args.input, gdal, ogr)
    except (ImportError, OSError, ValueError, RuntimeError) as exc:
        parser.exit(2, f"GIS inventory unavailable: {exc}\n")
    print(json.dumps(result, ensure_ascii=True, indent=2, allow_nan=False))


if __name__ == "__main__":
    main()
