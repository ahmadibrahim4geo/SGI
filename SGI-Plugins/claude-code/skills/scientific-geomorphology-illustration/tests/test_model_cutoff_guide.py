"""Keep the optional computed guide consistent with MeanderPy's retained loop."""
import importlib.util
from pathlib import Path
import tempfile
import unittest
from xml.etree import ElementTree

from scripts import model_cutoff_guide


@unittest.skipUnless(importlib.util.find_spec("meanderpy") and importlib.util.find_spec("h5py"),
                     "optional MeanderPy dependencies")
class ModelCutoffTests(unittest.TestCase):
    def test_removed_loop_and_retained_centerline_share_two_endpoints(self):
        with tempfile.TemporaryDirectory() as folder:
            output = Path(folder) / "cutoff.svg"
            before, after, abandoned = model_cutoff_guide.draw(output)
            self.assertLess(after, before)
            self.assertEqual(after + abandoned - 2, before)
            self.assertTrue(ElementTree.parse(output).getroot().tag.endswith("svg"))
