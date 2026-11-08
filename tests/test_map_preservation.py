"""Synthetic evidence for the read-only checker, not image-model evaluation."""
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

from PIL import Image


SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "verify_map_preservation.py"
SPEC = importlib.util.spec_from_file_location("map_preservation", SCRIPT)
CHECKER = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(CHECKER)


class MapPreservationTests(unittest.TestCase):
    def setUp(self):
        self.directory = tempfile.TemporaryDirectory()
        self.addCleanup(self.directory.cleanup)
        self.root = Path(self.directory.name)
        self.source = self.root / "source.png"
        self.edited = self.root / "edited.png"
        self.mask = self.root / "mask.png"
        self.base = Image.new("RGBA", (8, 6), (30, 70, 120, 255))
        self.base.save(self.source)
        mask = Image.new("L", self.base.size, 0)
        mask.putpixel((3, 2), 255)
        mask.save(self.mask)
        self.save_edit()

    def save_edit(self, **save_options):
        edited = self.base.copy()
        edited.putpixel((3, 2), (180, 140, 60, 255))
        edited.save(self.edited, **save_options)

    def check(self, **options):
        return CHECKER.verify(self.source, self.edited, self.mask, **options)

    def test_local_edit_passes_and_inputs_are_unchanged(self):
        before = [path.read_bytes() for path in (self.source, self.edited, self.mask)]
        result = self.check(expected_source_sha256=CHECKER.sha256(self.source))
        self.assertEqual(result["status"], "passed")
        self.assertEqual(result["pixels"]["changed_protected"], 0)
        self.assertEqual(result["pixels"]["changed_editable"], 1)
        self.assertEqual(before, [p.read_bytes() for p in (self.source, self.edited, self.mask)])

    def test_one_protected_rgb_change_fails(self):
        with Image.open(self.edited) as picture:
            picture.putpixel((0, 0), (31, 70, 120, 255))
            picture.save(self.edited)
        result = self.check()
        self.assertEqual(result["status"], "failed")
        self.assertEqual(result["pixels"]["changed_protected"], 1)
        self.assertEqual(result["pixels"]["changed_protected_bbox"], [0, 0, 1, 1])

    def test_alpha_only_change_is_detected(self):
        with Image.open(self.edited) as picture:
            picture.putpixel((7, 5), (30, 70, 120, 254))
            picture.save(self.edited)
        result = self.check()
        self.assertEqual(result["status"], "failed")
        self.assertEqual(result["pixels"]["changed_protected"], 1)

    def test_changes_across_tile_boundaries_use_full_canvas_coordinates(self):
        original = Image.new("RGBA", (520, 514), (30, 70, 120, 255))
        original.save(self.source)
        original.putpixel((513, 513), (180, 140, 60, 255))
        original.putpixel((519, 513), (30, 70, 121, 255))
        original.save(self.edited)
        mask = Image.new("L", original.size, 0)
        mask.putpixel((513, 513), 255)
        mask.save(self.mask)
        result = self.check()
        self.assertEqual(result["pixels"]["changed_editable"], 1)
        self.assertEqual(result["pixels"]["changed_protected"], 1)
        self.assertEqual(result["pixels"]["changed_protected_bbox"], [519, 513, 520, 514])

    def test_unchanged_copy_does_not_count_as_artwork(self):
        self.edited.write_bytes(self.source.read_bytes())
        result = self.check()
        self.assertFalse(result["checks"]["authorized_pixels_changed"])
        self.assertEqual(result["status"], "failed")

    def test_all_editable_or_all_protected_mask_rejected(self):
        for value in (0, 255):
            with self.subTest(value=value):
                Image.new("L", self.base.size, value).save(self.mask)
                with self.assertRaises(ValueError):
                    self.check()

    def test_soft_mask_rejected(self):
        with Image.open(self.mask) as picture:
            picture.putpixel((0, 0), 128)
            picture.save(self.mask)
        with self.assertRaises(ValueError):
            self.check()

    def test_rgb_mask_requires_explicit_conversion(self):
        with Image.open(self.mask) as picture:
            picture.convert("RGB").save(self.mask)
        with self.assertRaises(ValueError):
            self.check()

    def test_different_canvas_fails_without_pixel_claim(self):
        Image.new("RGBA", (7, 6)).save(self.edited)
        result = self.check()
        self.assertEqual(result["status"], "failed")
        self.assertFalse(result["checks"]["dimensions_match"])
        self.assertIsNone(result["checks"]["protected_pixels_unchanged"])

    def test_png_dpi_rounding_is_accepted(self):
        self.save_edit(dpi=(300, 300))
        self.assertEqual(self.check(expected_dpi=300)["status"], "passed")
        self.assertEqual(self.check(expected_dpi=600)["status"], "failed")

    def test_missing_dpi_is_not_passed(self):
        self.assertIsNone(self.check()["checks"]["requested_dpi_matches"])
        self.assertFalse(self.check(expected_dpi=300)["checks"]["requested_dpi_matches"])

    def test_wrong_pre_edit_hash_fails(self):
        result = self.check(expected_source_sha256="0" * 64)
        self.assertFalse(result["checks"]["source_matches_recorded_hash"])
        self.assertEqual(result["status"], "failed")

    def test_non_normalized_exif_is_rejected(self):
        exif = Image.Exif()
        exif[274] = 6
        self.base.save(self.source, exif=exif)
        with self.assertRaises(ValueError):
            self.check()

    def test_changed_icc_profile_fails(self):
        self.base.save(self.source, icc_profile=b"test-profile")
        result = self.check()
        self.assertFalse(result["checks"]["icc_profile_unchanged"])
        self.assertEqual(result["status"], "failed")

    def test_same_source_and_output_rejected(self):
        with self.assertRaises(ValueError):
            CHECKER.verify(self.source, self.source, self.mask)

    def test_large_image_limit_is_bounded_and_restored(self):
        limit_before = Image.MAX_IMAGE_PIXELS
        with self.assertRaises((Image.DecompressionBombError, Image.DecompressionBombWarning)):
            self.check(max_pixels=10)
        self.assertEqual(Image.MAX_IMAGE_PIXELS, limit_before)
        self.assertEqual(self.check(max_pixels=48)["status"], "passed")

    def test_jpeg_reencoding_does_not_inherit_png_protection(self):
        picture = Image.new("RGB", self.base.size)
        picture.putdata([
            ((x * 41) % 256, (y * 53) % 256, ((x + y) * 71) % 256)
            for y in range(6) for x in range(8)
        ])
        picture.save(self.source)
        picture.putpixel((3, 2), (255, 0, 0))
        jpeg = self.root / "edited.jpg"
        picture.save(jpeg, quality=85)
        result = CHECKER.verify(self.source, jpeg, self.mask)
        self.assertEqual(result["status"], "failed")
        self.assertGreater(result["pixels"]["changed_protected"], 0)

    def test_cli_report_is_created_once(self):
        report = self.root / "verification.json"
        command = [
            sys.executable, "-B", str(SCRIPT), str(self.source),
            str(self.edited), str(self.mask), "--report", str(report),
        ]
        first = subprocess.run(command, capture_output=True, text=True, check=False)
        self.assertEqual(first.returncode, 0, first.stderr)
        self.assertEqual(json.loads(report.read_text())["status"], "passed")
        saved = report.read_bytes()
        second = subprocess.run(command, capture_output=True, text=True, check=False)
        self.assertEqual(second.returncode, 2)
        self.assertEqual(saved, report.read_bytes())


if __name__ == "__main__":
    unittest.main()
