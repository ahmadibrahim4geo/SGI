"""Read actual GDAL raster and vector fixtures, including absent CRS and NoData."""
from pathlib import Path
import json
import os
import shutil
import struct
import tempfile
import unittest
from zipfile import ZipFile

try:
    from osgeo import gdal, ogr, osr
except ImportError:
    gdal = ogr = osr = None

from scripts.inspect_scene_gis import inspect
from scripts.prepare_scene_dem import prepare
from scripts.compose_map_edit import compose
from scripts.import_scene_gis import import_one


@unittest.skipIf(gdal is None, "GDAL bindings unavailable in this Python environment")
class SceneGIS(unittest.TestCase):
    def test_native_format_inventory_and_bounded_previews(self):
        gdal.UseExceptions()
        with tempfile.TemporaryDirectory() as directory:
            root=Path(directory)
            srs=osr.SpatialReference()
            srs.ImportFromEPSG(32636)
            path=root/"channels.shp"
            for driver, target in (("ESRI Shapefile",path),("GPKG",root/"region.gpkg"),("OpenFileGDB",root/"region.gdb")):
                ds=ogr.GetDriverByName(driver).CreateDataSource(str(target))
                for name in (["channels"] if target==path else ["channels","tributaries"]):
                    layer=ds.CreateLayer(name,srs=srs,geom_type=ogr.wkbLineString)
                    feature=ogr.Feature(layer.GetLayerDefn())
                    geom=ogr.CreateGeometryFromWkt("LINESTRING (500000 2999950, 500100 2999850, 500150 2999750)")
                    feature.SetGeometry(geom)
                    self.assertEqual(layer.CreateFeature(feature),0)
                    feature=layer=None
                ds=None
            archive=root/"channels.zip"
            with ZipFile(archive,"w") as bundle:
                for part in root.glob("channels.*"):
                    if part!=archive:
                        bundle.write(part,f"nested/{part.name}")
            geojson=root/"boundary.geojson"
            geojson.write_text(json.dumps({"type":"Polygon","coordinates":[[[33,27],[33.002,27],[33.002,27.002],[33,27]]]}))
            raster=root/"height.tif"
            with gdal.GetDriverByName("GTiff").Create(str(raster),21,21,1,gdal.GDT_Int16) as dataset:
                dataset.SetGeoTransform((33,.0002,0,27.0042,0,-.0002))
                wgs=osr.SpatialReference()
                wgs.ImportFromEPSG(4326)
                dataset.SetSpatialRef(wgs)
                band=dataset.GetRasterBand(1)
                band.SetUnitType("metre")
                band.SetNoDataValue(-9999)
                band.Fill(150)
                band.WriteRaster(9,9,3,3,struct.pack("9h",*([-9999]*9)))
                band=None
            for document,count in ((archive,1),(root/"region.gpkg",2),(root/"region.gdb",2)):
                result=import_one(document,document.name,gdal,ogr,osr)
                self.assertEqual(len(result["layers"]),count)
                for layer in result["layers"]:
                    self.assertEqual(layer["crs"]["authority"],"EPSG:32636")
                    coordinates=layer["preview"][0]["coordinates"]
                    while isinstance(coordinates[0],list):
                        coordinates=coordinates[0]
                    self.assertAlmostEqual(coordinates[0],33,places=5)
            before=raster.read_bytes()
            result=import_one(raster,raster.name,gdal,ogr,osr,elevation=True)
            self.assertEqual(result["raster"]["crs"]["authority"],"EPSG:4326")
            self.assertEqual(result["terrain"]["crs"],"EPSG:32636")
            self.assertIn(None,result["terrain"]["elevations_m"])
            self.assertEqual({value for value in result["terrain"]["elevations_m"] if value is not None},{150.0})
            self.assertEqual(before,raster.read_bytes())
            bad=root/"invalid.zip"
            with ZipFile(bad,"w") as bundle:
                bundle.writestr("../unsafe.shp",b"invalid fixture")
            with self.assertRaisesRegex(ValueError,"Unsafe member"):
                import_one(bad,bad.name,gdal,ogr,osr)
            evidence=os.environ.get("SGI_QA_NATIVE_GIS")
            if evidence:
                folder=Path(evidence)
                folder.mkdir(parents=True,exist_ok=True)
                for fixture in (archive,root/"region.gpkg",geojson,raster,bad):
                    shutil.copyfile(fixture,folder/fixture.name)
                shutil.copytree(root/"region.gdb",folder/"region.gdb",dirs_exist_ok=True)

    def test_protected_png_roundtrips_original_affine_grid_and_crs(self):
        from PIL import Image
        from scripts.verify_map_preservation import verify_grid

        with tempfile.TemporaryDirectory() as directory:
            folder = Path(directory)
            source = folder / "original.tif"
            candidate = folder / "registered.png"
            mask = folder / "edit-mask.png"
            output = folder / "protected.png"
            srs = osr.SpatialReference()
            srs.ImportFromEPSG(32636)
            transform = (500000.0, 20.0, 1.25, 3000000.0, 0.5, -20.0)
            with gdal.GetDriverByName("GTiff").Create(str(source), 80, 40, 3, gdal.GDT_Byte) as grid:
                grid.SetGeoTransform(transform)
                grid.SetSpatialRef(srs)
                grid.SetMetadataItem("AREA_OR_POINT", "Point")
                grid.GetRasterBand(1).Fill(224)
            before = source.read_bytes()
            Image.new("RGB", (80, 40), (47, 163, 118)).save(candidate)
            selection = Image.new("L", (80, 40))
            selection.paste(255, (10, 10, 70, 28))
            selection.save(mask)
            report = compose(source, candidate, mask, output, georeferenced=True)
            with gdal.Open(str(output)) as raster:
                self.assertEqual(raster.GetGeoTransform(), transform)
                self.assertTrue(raster.GetSpatialRef().IsSame(srs))
                self.assertEqual(raster.GetMetadataItem("AREA_OR_POINT"), "Point")
            self.assertEqual(report["pixels"]["changed_protected"], 0)
            self.assertEqual(report["pixels"]["changed_editable"], 1080)
            self.assertEqual(source.read_bytes(), before)
            sidecar = output.with_name(output.name + ".aux.xml")
            self.assertTrue(sidecar.is_file())
            verified = verify_grid(source, output)
            self.assertEqual(verified["status"], "passed")
            self.assertIn(str(sidecar.resolve()), verified["delivered"]["files"])
            with gdal.Open(str(output)) as edited:
                edited.SetGeoTransform((500020.0, *transform[1:]))
            failed = verify_grid(source, output)
            self.assertEqual(failed["status"], "failed")
            self.assertFalse(failed["checks"]["transform"])
            self.assertNotEqual(verified["delivered"]["files"][str(sidecar.resolve())],
                                failed["delivered"]["files"][str(sidecar.resolve())])

    def test_prepare_metric_window_keeps_mask_and_scale(self):
        gdal.UseExceptions()
        with tempfile.TemporaryDirectory() as directory:
            path=Path(directory)/"synthetic-metric-dem.tif"
            ds=gdal.GetDriverByName("GTiff").Create(str(path), 21, 21, 1, gdal.GDT_Int16)
            srs=osr.SpatialReference()
            srs.ImportFromEPSG(32636)
            ds.SetSpatialRef(srs)
            ds.SetGeoTransform((500000,20,0,3000000,0,-20))
            band=ds.GetRasterBand(1)
            band.SetUnitType("metre")
            band.SetNoDataValue(-9999)
            band.SetScale(.5)
            band.SetOffset(10)
            values=[row*row+col*5 for row in range(21) for col in range(21)]
            values[0]=-9999
            band.WriteRaster(0,0,21,21,struct.pack("441h",*values))
            band=ds=None
            before=path.read_bytes()
            grid=prepare(path,gdal,21)
            self.assertEqual(grid["origin_m"],[500210,2999790])
            self.assertEqual(grid["span_m"],400)
            self.assertIsNone(grid["elevations_m"][0])
            self.assertEqual(grid["elevations_m"][220],85)
            self.assertEqual(before,path.read_bytes())
            with self.assertRaisesRegex(ValueError,"contained within"):
                prepare(path,gdal,21,span=500)
            output=os.environ.get("SGI_QA_DEM_GRID")
            if output:
                Path(output).write_text(json.dumps(grid),encoding="utf-8")

    def test_read_only_metadata(self):
        gdal.UseExceptions()
        with tempfile.TemporaryDirectory() as directory:
            folder = Path(directory)
            srs = osr.SpatialReference()
            srs.ImportFromEPSG(32636)
            dem = folder / "dem.tif"
            ds = gdal.GetDriverByName("GTiff").Create(str(dem), 4, 3, 1, gdal.GDT_Int16)
            ds.SetGeoTransform((500000, 30, 0, 3000000, 0, -30))
            ds.SetSpatialRef(srs)
            band = ds.GetRasterBand(1)
            band.SetNoDataValue(-9999)
            band.SetUnitType("m")
            band.WriteRaster(0, 0, 4, 3, struct.pack("12h", -9999, *range(100, 111)))
            band = ds = None
            ds = gdal.GetDriverByName("GTiff").Create(str(folder / "unknown.tif"), 4, 3, 1)
            ds = None
            ds = ogr.GetDriverByName("GPKG").CreateDataSource(str(folder / "rivers.gpkg"))
            layer = ds.CreateLayer("streams", srs=srs, geom_type=ogr.wkbLineString)
            layer.CreateField(ogr.FieldDefn("name", ogr.OFTString))
            feature = ogr.Feature(layer.GetLayerDefn())
            feature.SetGeometry(ogr.CreateGeometryFromWkt("LINESTRING (500000 2999910,500120 3000000)"))
            layer.CreateFeature(feature)
            feature = layer = ds = None
            (folder / "notes.txt").write_text("field notes", encoding="utf-8")
            before = {p.name: p.read_bytes() for p in folder.iterdir()}
            records = {entry["path_or_reference"]: entry for entry in inspect(folder, gdal, ogr)["sources"]}
            raster = records["dem.tif"]["raster"]
            self.assertEqual(raster["crs"]["authority"], "EPSG:32636")
            self.assertEqual(raster["extent"], [500000, 2999910, 500120, 3000000])
            self.assertEqual(raster["resolution"], [30, 30])
            self.assertEqual(raster["bands"][0]["nodata"], -9999)
            self.assertEqual(raster["bands"][0]["units"], "m")
            self.assertIsNone(records["unknown.tif"]["raster"]["crs"])
            vector = records["rivers.gpkg"]["layers"][0]
            self.assertEqual(vector["layer_name"], "streams")
            self.assertEqual(vector["fields"][0]["name"], "name")
            self.assertEqual(records["notes.txt"]["status"], "unsupported")
            self.assertEqual(before, {p.name: p.read_bytes() for p in folder.iterdir()})
