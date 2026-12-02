#!/usr/bin/env python3
"""Read local GIS inputs and return metadata plus bounded browser previews."""
import argparse
import json
import math
from pathlib import Path, PurePosixPath
import shutil
import stat
import tempfile
from zipfile import BadZipFile, ZipFile

try:
    from .inspect_scene_gis import DRIVERS, crs_info, raster_info, sources, vector_info
    from .prepare_scene_dem import prepare
except ImportError:
    from inspect_scene_gis import DRIVERS, crs_info, raster_info, sources, vector_info
    from prepare_scene_dem import prepare

MAX_UPLOAD = 64 * 1024 * 1024
VECTOR_FORMATS = {".geojson", ".gpkg", ".gdb", ".shp", ".zip"}
RASTER_FORMATS = {".tif", ".tiff"}
SHAPE_PARTS = {".shp", ".shx", ".dbf", ".prj", ".cpg"}
PREVIEW_POINTS = 8000
PREVIEW_FEATURES = 250


def unzip_shapes(path, folder):
    """Validate the archive, then copy supported components to generated paths."""
    with ZipFile(path) as archive:
        members = archive.infolist()
        if not members or len(members) > 256 or sum(item.file_size for item in members) > 256 * 1024 * 1024:
            raise ValueError("Shapefile archive exceeds the supported size or entry count.")
        groups = {}
        for item in members:
            name = PurePosixPath(item.filename)
            kind = stat.S_IFMT(item.external_attr >> 16)
            if (name.is_absolute() or not name.parts or "\\" in item.filename or ":" in item.filename
                    or any(part in (".", "..") for part in name.parts) or kind not in (0, stat.S_IFREG, stat.S_IFDIR)
                    or item.flag_bits & 1):
                raise ValueError("Unsafe member in shapefile archive.")
            suffix = name.suffix.casefold()
            if item.is_dir() or suffix not in SHAPE_PARTS or "__MACOSX" in name.parts or name.name.startswith("._"):
                continue
            group = groups.setdefault(str(name.with_suffix("")).casefold(), {})
            if suffix in group:
                raise ValueError("Shapefile archive contains duplicate components.")
            group[suffix] = item
        shape_groups = [parts for parts in groups.values() if ".shp" in parts]
        if not shape_groups or len(shape_groups) > 20:
            raise ValueError("ZIP must contain between one and twenty Shapefiles.")
        for index, parts in enumerate(shape_groups):
            if not {".shp", ".shx", ".dbf"} <= set(parts):
                raise ValueError("A Shapefile in the ZIP requires matching .shp, .shx and .dbf files.")
            stem = folder / f"layer-{index}"
            for suffix, item in parts.items():
                with archive.open(item) as source, stem.with_suffix(suffix).open("xb") as output:
                    shutil.copyfileobj(source, output)
            yield stem.with_suffix(".shp"), PurePosixPath(parts[".shp"].filename).name


def point_count(coordinates):
    if isinstance(coordinates, dict):
        if coordinates.get("type") == "GeometryCollection":
            return sum(point_count(item) for item in coordinates.get("geometries", []))
        return point_count(coordinates.get("coordinates"))
    if isinstance(coordinates, list):
        if coordinates and isinstance(coordinates[0], (int, float)):
            return 1
        return sum(point_count(item) for item in coordinates)
    return 0


def preview_layer(layer, osr, budget):
    srs = layer.GetSpatialRef()
    if not srs or budget[0] <= 0 or budget[1] <= 0:
        return [], True
    source = srs.Clone()
    target = osr.SpatialReference()
    target.ImportFromEPSG(4326)
    for ref in (source, target):
        ref.SetAxisMappingStrategy(osr.OAMS_TRADITIONAL_GIS_ORDER)
    transform = osr.CoordinateTransformation(source, target)
    geometries = []
    for feature in layer:
        geometry = feature.GetGeometryRef()
        if geometry is None or geometry.IsEmpty():
            continue
        if budget[0] <= 0 or budget[1] <= 0:
            return geometries, True
        shape = geometry.GetLinearGeometry()
        shape.SetCoordinateDimension(2)
        if shape.Transform(transform) != 0:
            return geometries, True
        # Export only simple geometry; attributes stay with the original dataset.
        body = json.loads(shape.ExportToJson())
        count = point_count(body)
        if not count or count > budget[1]:
            return geometries, True
        budget[0] -= 1
        budget[1] -= count
        geometries.append(body)
    return geometries, False


def dem_preview(path, dataset, gdal, osr, folder, confirm_meters):
    try:
        return prepare(path, gdal, confirm_meters=confirm_meters)
    except ValueError as original_error:
        srs, transform = dataset.GetSpatialRef(), dataset.GetGeoTransform(can_return_null=True)
        if dataset.RasterCount != 1 or srs is None or transform is None or not srs.IsGeographic():
            raise
        band = dataset.GetRasterBand(1)
        unit = (band.GetUnitType() or "").lower().strip()
        if unit not in {"m", "meter", "metre", "meters", "metres"} and (unit or not confirm_meters):
            raise ValueError("Confirm the DEM's elevation unit before using it.") from original_error
        source = srs.Clone()
        wgs84 = osr.SpatialReference()
        wgs84.ImportFromEPSG(4326)
        for reference in (source, wgs84):
            reference.SetAxisMappingStrategy(osr.OAMS_TRADITIONAL_GIS_ORDER)
        center = gdal.ApplyGeoTransform(transform, dataset.RasterXSize/2, dataset.RasterYSize/2)
        lon, lat, _ = osr.CoordinateTransformation(source, wgs84).TransformPoint(*center)
        if not -180 <= lon <= 180 or not -80 <= lat <= 84:
            raise ValueError("This geographic DEM needs a project-specific metric preview CRS.") from original_error
        zone = min(60, max(1, math.floor((lon+180)/6)+1))
        epsg = (32600 if lat >= 0 else 32700) + zone
        utm = osr.SpatialReference()
        utm.ImportFromEPSG(epsg)
        vrt = gdal.AutoCreateWarpedVRT(dataset, None, utm.ExportToWkt())
        try:
            warped_extent = raster_info(vrt, gdal)["extent"]
            west, south, east, north = warped_extent
            span = min(east-west, north-south, 17000)
            x,y = (west+east)/2, (south+north)/2
            half = span/2
            target = folder / "metric-preview.tif"
            with gdal.Warp(str(target), vrt, format="GTiff", dstSRS=f"EPSG:{epsg}", outputBounds=(x-half,y-half,x+half,y+half),
                           width=129, height=129, outputType=gdal.GDT_Float64, dstNodata=-1.7e38, resampleAlg="near") as warped:
                output_band = warped.GetRasterBand(1)
                output_band.SetUnitType("metre")
                output_band.SetScale(band.GetScale() if band.GetScale() is not None else 1)
                output_band.SetOffset(band.GetOffset() if band.GetOffset() is not None else 0)
            grid = prepare(target, gdal)
            grid["vertical_reference"] = crs_info(srs)["vertical_reference"]
            grid["resampling"] = "nearest pixel, geographic source projected to local UTM for preview"
            return grid
        finally:
            vrt = None


def import_one(path, name, gdal, ogr, osr, *, elevation=False, confirm_meters=False):
    suffix = path.suffix.lower()
    if suffix not in VECTOR_FORMATS | RASTER_FORMATS:
        raise ValueError("Provide GeoTIFF, GeoJSON, Shapefile, ZIP, GeoPackage or File Geodatabase data.")
    result = {"name": name, "format": "Shapefile ZIP" if suffix == ".zip" else None, "layers": []}
    budget = [PREVIEW_FEATURES, PREVIEW_POINTS]
    with tempfile.TemporaryDirectory(prefix="sgi-gis-") as workspace:
        candidates = unzip_shapes(path, Path(workspace)) if suffix == ".zip" else [(path, None)]
        for source, layer_name in candidates:
            with gdal.OpenEx(str(source), gdal.OF_READONLY | gdal.OF_VECTOR | gdal.OF_RASTER,
                             allowed_drivers=DRIVERS[source.suffix.lower()]) as dataset:
                result["format"] = result["format"] or dataset.GetDriver().ShortName
                if dataset.RasterCount:
                    raster = raster_info(dataset, gdal)
                    result["raster"] = raster
                    if elevation and suffix in RASTER_FORMATS:
                        try:
                            grid = dem_preview(source, dataset, gdal, osr, Path(workspace), confirm_meters)
                            grid["source"] = name
                            result["terrain"] = grid
                        except (RuntimeError, ValueError) as error:
                            result["terrain_note"] = str(error)
                for index in range(min(dataset.GetLayerCount(), 100)):
                    layer = dataset.GetLayerByIndex(index)
                    record = vector_info(layer, ogr)
                    record["layer_name"] = layer_name or record["layer_name"]
                    try:
                        record["preview"], record["preview_limited"] = preview_layer(layer, osr, budget)
                    except (RuntimeError, ValueError, TypeError):
                        record["preview"], record["preview_limited"] = [], True
                    result["layers"].append(record)
                if dataset.GetLayerCount() > 100:
                    result["inventory_limited"] = True
    return result


def gis_modules():
    from osgeo import gdal, ogr, osr
    gdal.UseExceptions()
    gdal.SetConfigOption("PROJ_NETWORK", "OFF")
    return gdal, ogr, osr


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path, help="An authorized local file, File Geodatabase or project data folder")
    parser.add_argument("--dem", action="append", default=[], metavar="FILENAME",
                        help="Name a GeoTIFF selected as an elevation guide")
    parser.add_argument("--confirm-meters", action="store_true", help="Band units are known to be metres")
    args = parser.parse_args()
    try:
        modules = gis_modules()
        records = []
        for path, name in sources(args.input):
            if path.suffix.lower() not in VECTOR_FORMATS | RASTER_FORMATS:
                continue
            try:
                records.append(import_one(path, name, *modules, elevation=name in args.dem, confirm_meters=args.confirm_meters))
            except (BadZipFile, OSError, RuntimeError, ValueError) as error:
                records.append({"name": name, "status": "unreadable", "reason": str(error)})
        print(json.dumps({"gdal_version": modules[0].VersionInfo("RELEASE_NAME"), "datasets": records},
                         ensure_ascii=True, allow_nan=False, separators=(",", ":")))
    except (ImportError, OSError, RuntimeError, ValueError) as error:
        parser.exit(2, f"GIS import unavailable: {error}\n")


if __name__ == "__main__":
    main()
