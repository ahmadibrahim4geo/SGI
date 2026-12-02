"""A misplaced or silently filled A–B cut gives a misleading teaching picture."""
import importlib.util
from pathlib import Path
import tempfile
import unittest

from scripts import draw_terrain_section as section


@unittest.skipUnless(all(importlib.util.find_spec(m) for m in ("numpy", "rasterio", "matplotlib")),
                     "optional terrain drawing dependencies")
class TerrainSectionTests(unittest.TestCase):
    def test_reverse_endpoints_reverses_scaled_heights_and_gap(self):
        import numpy as np
        from rasterio.io import MemoryFile
        from rasterio.transform import from_origin

        with tempfile.TemporaryDirectory() as folder, MemoryFile() as mem:
            with mem.open(driver="GTiff", width=6, height=3, count=1, dtype="int16",
                          transform=from_origin(100, 230, 10, 10), crs="EPSG:32636", nodata=-999) as ds:
                ds.write(np.tile([24, 18, -999, 4, 1, 7], (3, 1)).astype("int16"), 1)
                ds.scales, ds.offsets = (2,), (10,)
                a, b = (105, 215), (155, 215)
                dest = Path(folder)
                xy, forward = section.draw(ds, a, b, dest / "forward.svg")
                yx, reverse = section.draw(ds, b, a, dest / "reverse.svg")
                np.testing.assert_allclose(xy, yx[::-1])
                np.testing.assert_allclose(forward.filled(np.nan), reverse[::-1].filled(np.nan), equal_nan=True)
                self.assertTrue(forward.mask.any())
                self.assertEqual((forward[0], forward[-1], forward.min()), (58, 24, 12))
                self.assertGreater(xy[int(forward.argmin()), 0], (a[0] + b[0]) / 2)
                with self.assertRaisesRegex(ValueError, "inside"):
                    section.draw(ds, a, (40, 50), dest / "outside.svg")

    def test_demo_low_is_nearer_b_and_svg_is_readable(self):
        import xml.etree.ElementTree as ET
        with tempfile.TemporaryDirectory() as folder:
            out = Path(folder) / "demo.svg"
            xy, values = section.demo(out)
            self.assertGreater(xy[int(values.argmin()), 0], (xy[0, 0] + xy[-1, 0]) / 2)
            self.assertTrue(ET.parse(out).getroot().tag.endswith("svg"))

    @unittest.skipUnless(importlib.util.find_spec("pyvista"), "optional PyVista mesh dependency")
    def test_oblique_cut_stops_at_both_endpoints(self):
        import matplotlib.pyplot as plt
        import numpy as np
        from rasterio.io import MemoryFile
        from rasterio.transform import from_origin

        with MemoryFile() as mem:
            with mem.open(driver="GTiff", width=7, height=5, count=1, dtype="float32",
                          transform=from_origin(100, 250, 10, 10), crs="EPSG:32636") as ds:
                ds.write(np.tile([16, 9, 4, 1, 0, 1, 4], (5, 1)).astype("float32"), 1)
                fig = plt.figure()
                try:
                    cut = section.plot_mesh_cut(fig.add_subplot(projection="3d"), ds,
                                                (118, 223), (152, 223), "copper")
                    points = cut.points
                    np.testing.assert_allclose(points[:, 1], 223)
                    np.testing.assert_allclose([points[:, 0].min(), points[:, 0].max()], [118, 152])
                    self.assertAlmostEqual(points[points[:, 2].argmin(), 0], 145)
                finally:
                    plt.close(fig)
