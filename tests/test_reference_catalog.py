"""Reference-catalog integrity and variable source-size regression tests."""
import hashlib
import importlib.util
import json
from pathlib import Path
import tempfile
import unittest

from PIL import Image

SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "validate_skill.py"
SPEC = importlib.util.spec_from_file_location("reference_validation", SCRIPT)
VALIDATOR = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(VALIDATOR)


class ReferenceCatalogTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.assets = self.root / "assets" / "style-examples"
        self.assets.mkdir(parents=True)
        rows = [self.make_image("desert-environment.png", (13, 9)),
                self.make_image("environments-overview.png", (24, 8))]
        self.catalog = {"schema_version": "1.0", "expected_asset_count": 2, "images": rows}
        self.save()

    def make_image(self, file, size):
        path = self.assets / file
        path.parent.mkdir(parents=True, exist_ok=True)
        Image.new("RGB", size, (40, 100, 180)).save(path)
        return {
            "id": path.stem, "file": file, "width": size[0], "height": size[1],
            "sha256": hashlib.sha256(path.read_bytes()).hexdigest(),
            "bytes": path.stat().st_size, "original_name": "صورة.png",
            "status": "PRODUCT_EXAMPLE", "science_status": "NOT_INDEPENDENTLY_VALIDATED",
            "learn": ["Use illustrated contours"], "do_not_copy": ["Unrequested labels"],
            "tags": ["environment"],
        }

    def save(self):
        (self.assets / "catalog.json").write_text(json.dumps(self.catalog), encoding="utf-8")

    def problems(self):
        self.save()
        return VALIDATOR.validate_assets(self.root)[0]

    def test_distinct_aspects_are_preserved(self):
        self.assertEqual(self.problems(), [])

    def test_wrong_recorded_dimensions_fail(self):
        self.catalog["images"][0]["width"] += 1
        self.assertTrue(any("dimension" in p.lower() for p in self.problems()))

    def test_changed_source_bytes_fail(self):
        Image.new("RGB", (13, 9), (255, 0, 0)).save(self.assets / "desert-environment.png")
        self.assertTrue(any("SHA-256 mismatch" in p for p in self.problems()))

    def test_missing_original_fails(self):
        (self.assets / "desert-environment.png").unlink()
        self.assertTrue(any("Missing" in p or "absent" in p for p in self.problems()))

    def test_uncataloged_previous_example_fails(self):
        Image.new("RGB", (5, 5)).save(self.assets / "old-panorama.png")
        self.assertTrue(any("Uncataloged image" in p for p in self.problems()))

    def test_unsafe_path_is_rejected(self):
        self.catalog["images"][0]["file"] = "../outside.png"
        self.assertTrue(any("Invalid asset path" in p for p in self.problems()))

    def test_duplicate_asset_is_rejected(self):
        self.catalog["images"][1] = dict(self.catalog["images"][0])
        self.assertTrue(any("Duplicate asset path" in p for p in self.problems()))

    def test_preview_requires_correct_source_identity(self):
        preview = self.make_image("previews/world-map-preview.png", (6, 3))
        preview["derived_from_sha256"] = "0" * 64
        self.catalog["images"][0]["preview"] = preview
        self.assertTrue(any("Preview source mismatch" in p for p in self.problems()))
        preview["derived_from_sha256"] = self.catalog["images"][0]["sha256"]
        self.assertEqual(self.problems(), [])

    def test_corrupt_png_does_not_pass_a_matching_hash(self):
        path = self.assets / "desert-environment.png"
        path.write_bytes(b"not a PNG")
        self.catalog["images"][0]["sha256"] = hashlib.sha256(path.read_bytes()).hexdigest()
        self.catalog["images"][0]["bytes"] = path.stat().st_size
        self.assertTrue(any("Bad reference" in p for p in self.problems()))


if __name__ == "__main__":
    unittest.main()
