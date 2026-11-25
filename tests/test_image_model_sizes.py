"""Exercise native size decisions and final raster measurement without provider calls."""

import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

from PIL import Image


SCRIPTS = Path(__file__).resolve().parents[1] / "scripts"


def run_script(name, *args):
    return subprocess.run([sys.executable, "-B", str(SCRIPTS / name), *args],
                          capture_output=True, encoding="utf-8")


class ImageModelSizeTests(unittest.TestCase):
    def check(self, model, surface, size, expected, *args):
        model_arg = ["--model", model] if model else []
        result = run_script("check_image_model_size.py", *model_arg, "--surface", surface,
                            "--size", size, *args)
        self.assertEqual(result.returncode, expected, result.stdout + result.stderr)
        return json.loads(result.stdout)

    def test_openai_exact_landscape_and_alignment_limit(self):
        model = "gpt-image-2.6-sunburst"
        result = self.check(model, "openai-images", "1536x1024", 0)
        self.assertEqual(result["settings"], {"size": "1536x1024"})
        result = self.check(model, "openai-images", "1537x1024", 1)
        self.assertEqual(result["limits"]["multiple"], 16)
        self.assertIn("1536x1024", result["examples"])

    def test_same_nominal_ratio_does_not_supply_same_pixels(self):
        model = "gemini-nano-banana-2.1"
        incompatible = self.check(model, "gemini-interactions", "1536x1024", 1)
        self.assertEqual(incompatible["closest_nominal_ratio"], "3:2")
        self.assertEqual(incompatible["sizes"], {"1K": "1264x848", "2K": "2528x1696", "4K": "5056x3392"})
        self.assertNotIn("settings", incompatible)
        exact = self.check(model, "gemini-interactions", "2528x1696", 0)
        self.assertEqual(exact["settings"], {"response_format.aspect_ratio": "3:2",
                                             "response_format.image_size": "2K"})

    def test_tool_can_expose_only_a_subset_of_model_presets(self):
        result = self.check("gemini-nano-banana-2.1", "gemini-interactions", "2528x1696", 1,
                            "--tool-size", "1264x848")
        self.assertEqual(result["sizes"], {"1K": "1264x848"})
        self.check("gemini-3-pro-image", "gemini-interactions", "3072x384", 1)

    def test_hidden_renderer_uses_verified_tool_schema_only(self):
        self.check(None, "built-in-imagegen", "1536x1024", 2)
        self.check("gpt-image-2.6-sunburst", "built-in-imagegen", "1536x1024", 2)
        self.check(None, "built-in-imagegen", "1536x1024", 1, "--tool-size", "1024x1024")
        result = self.check(None, "built-in-imagegen", "1024x1024", 0, "--tool-size", "1024x1024")
        self.assertIsNone(result["model"])

    def test_same_flux_model_has_distinct_tool_controls(self):
        native = self.check("flux-3-image", "bfl-api", "1536x1024", 0)
        self.assertEqual(native["settings"], {"width": 1536, "height": 1024})
        limited = self.check("flux3_image", "bfl-mcp", "1536x1024", 2)
        self.assertEqual(limited["nominal_ratios"][0], "3:2")
        self.assertIn("2k", limited["resolution_tiers"])
        self.check("flux-3-image", "bfl-api", "4096x4096", 1, "--references")
        self.check("flux-3-image", "bfl-api", "4096x4096", 1, "--operation", "edit")

    def test_edit_size_uses_source_and_quality(self):
        model = "ideogram-4-6"
        self.check(model, "ideogram-generate", "4096x4096", 1, "--quality", "very_low")
        workflow = ["--operation", "edit", "--source-size", "1477x1065"]
        native = self.check(model, "ideogram-precise-edit", "1477x1065", 0, *workflow)
        self.assertEqual(native["settings"], {})
        self.check(model, "ideogram-generate-masked", "1477x1065", 0, *workflow)
        wrong_size = self.check(model, "ideogram-precise-edit", "1536x1024", 1, *workflow)
        self.assertEqual(wrong_size["source_size"], "1477x1065")
        self.check(model, "ideogram-precise-edit", "8192x8192", 2,
                   "--operation", "edit", "--source-size", "8192x8192")

    def test_remaining_provider_parameters_and_operation_limits(self):
        seedream = "dola-seedream-5-5-261028"
        self.check(seedream, "byteplus-modelark", "1536x1024", 0, "--operation", "edit")
        self.check(seedream, "byteplus-modelark", "960x540", 1)
        qwen = "qwen-image-3.0-pro"
        qwen_result = self.check(qwen, "dashscope", "1536x1024", 0)
        self.assertEqual(qwen_result["settings"], {"parameters.size": "1536*1024"})
        qwen_result = self.check(qwen, "qwen-openai-compatible", "1536x1024", 0)
        self.assertEqual(qwen_result["settings"], {"size": "1536x1024"})
        grok = "grok-imagine-image-2.0"
        self.assertEqual(self.check(grok, "xai-api", "1536x1024", 2)["resolution_tiers"], ["1k", "2k"])
        self.assertEqual(self.check(grok, "xai-api", "1536x1024", 2,
                                    "--operation", "edit")["resolution_tiers"], [])

    def test_final_measurement_catches_silent_substitution(self):
        with tempfile.TemporaryDirectory() as folder:
            candidate = str(Path(folder) / "candidate.png")
            intended = str(Path(folder) / "intended.png")
            Image.new("RGB", (1264, 848)).save(candidate)
            Image.new("RGB", (1536, 1024)).save(intended)
            incorrect = run_script("check_dimensions.py", candidate, "--expected", "1536x1024")
            self.assertEqual(incorrect.returncode, 1)
            self.assertIn("Actual: 1264 x 848 pixels", incorrect.stdout)
            self.assertEqual(run_script("check_dimensions.py", candidate, "--expected", "1264x848").returncode, 0)
            self.assertEqual(run_script("check_dimensions.py", intended, candidate).returncode, 1)
            self.assertEqual(run_script("check_dimensions.py", candidate, candidate).returncode, 0)

    def test_chosen_uhd_target_is_checked_against_active_renderer(self):
        resolved = run_script("resolve_canvas_size.py", "4K UHD")
        self.assertEqual(resolved.returncode, 0, resolved.stderr)
        size = json.loads(resolved.stdout)["size"]
        self.assertEqual(size, "3840x2160")
        result = self.check("gpt-image-2.6-sunburst", "openai-images", size, 0)
        self.assertEqual(result["settings"], {"size": "3840x2160"})
        result = self.check("gemini-nano-banana-2.1", "gemini-interactions", size, 1)
        self.assertEqual(result["closest_nominal_ratio"], "16:9")
        self.assertEqual(result["sizes"]["4K"], "5504x3072")


class CanvasFormatTests(unittest.TestCase):
    def resolve(self, *args):
        result = run_script("resolve_canvas_size.py", *args)
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        return json.loads(result.stdout)

    def test_named_print_sizes_use_orientation_and_selected_density(self):
        a4 = self.resolve("A4", "--orientation", "portrait", "--ppi", "300")
        self.assertEqual(a4["paper_mm"], [210, 297])
        self.assertEqual(a4["size"], "2480x3508")
        a3 = self.resolve("A3", "--orientation", "landscape", "--dpi", "300")
        self.assertEqual(a3["paper_mm"], [420, 297])
        self.assertEqual(a3["size"], "4961x3508")
        self.assertEqual(self.resolve("A4", "--orientation", "portrait", "--ppi", "150")["size"], "1240x1754")

    def test_custom_dimensions_preserve_axis_order_and_units(self):
        self.assertEqual(self.resolve("21x29.7", "--unit", "cm", "--ppi", "300")["size"], "2480x3508")
        self.assertEqual(self.resolve("8.5x11", "--unit", "in", "--ppi", "300")["size"], "2550x3300")
        self.assertEqual(self.resolve("1080x1600")["size"], "1080x1600")
        result = run_script("resolve_canvas_size.py", "1600x1080", "--orientation", "portrait")
        self.assertEqual(result.returncode, 2)
        self.assertIn("conflict", result.stderr)

    def test_screen_and_cinema_labels_resolve_to_distinct_dimensions(self):
        self.assertEqual(self.resolve("QHD")["size"], "2560x1440")
        self.assertEqual(self.resolve("DCI 2K")["size"], "2048x1080")
        self.assertEqual(self.resolve("DCI 4K")["size"], "4096x2160")
        self.assertEqual(self.resolve("FHD", "--orientation", "portrait")["size"], "1080x1920")

    def test_unresolved_labels_and_print_settings_are_not_guessed(self):
        for label in ("2K", "4K", "16:9"):
            with self.subTest(label=label):
                result = run_script("resolve_canvas_size.py", label)
                self.assertEqual(result.returncode, 2)
                self.assertIn("confirm an exact width", result.stderr)
        result = run_script("resolve_canvas_size.py", "A4", "--ppi", "300")
        self.assertEqual(result.returncode, 2)
        self.assertIn("choose portrait or landscape", result.stderr)
        result = run_script("resolve_canvas_size.py", "A3", "--orientation", "landscape")
        self.assertEqual(result.returncode, 2)
        self.assertIn("specify the intended print density", result.stderr)


if __name__ == "__main__":
    unittest.main()
