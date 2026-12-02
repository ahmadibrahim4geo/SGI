"""Exercise profile selection and actual portable artwork, not prose wording."""
import json
from pathlib import Path
import tempfile
import unittest
from zipfile import ZipFile

from scripts.resolve_illustration_style import normalize, resolve
from scripts import build_lightweight, validate_skill

ROOT = Path(__file__).resolve().parents[1]


class IllustrationStyleTests(unittest.TestCase):
    def test_unqualified_realism_and_explicit_levels(self):
        for name in ["realistic", "رياليستيك", "واقعي", "Adjustable Realism"]:
            with self.subTest(name=name):
                self.assertEqual(resolve(name)["realism_level"], 60)
                self.assertTrue(resolve(name)["used_realism_default"])
        for query, value in [("واقعية ٨٠٪", 80), ("realism 100%", 100), ("10%", 10)]:
            self.assertEqual(resolve(query)["realism_level"], value)
            self.assertFalse(resolve(query)["used_realism_default"])

    def test_house_foundation_and_other_styles(self):
        self.assertEqual(resolve()["style_id"], "sgi-hybrid-illustration")
        for name, expected in [("هجين", "sgi-hybrid-illustration"), ("classic cartoon", "classic-cartoon"), ("أنمي", "japanese-anime")]:
            value = resolve(name)
            self.assertEqual(value["style_id"], expected)
            self.assertIsNone(value["realism_level"])

    def test_conflicting_or_unsupported_requests_are_not_substituted(self):
        for query, level in [("realism", 65), ("realistic", 60.5), ("anime", 70), ("realism 80%", 60), ("unregistered style", None)]:
            with self.subTest(query=query, level=level), self.assertRaises(ValueError):
                resolve(query, level)

    def test_registry_aliases_are_unambiguous(self):
        data = json.loads((ROOT / "references/styles/registry.json").read_text(encoding="utf-8"))
        seen = {}
        for profile in data["profiles"]:
            for alias in [profile["id"], profile["name_en"], profile["name_ar"], *profile["aliases"]]:
                key = normalize(alias)
                self.assertIn(seen.get(key), [None, profile["id"]])
                seen[key] = profile["id"]
                self.assertEqual(resolve(alias)["style_id"], profile["id"])

    def test_portable_package_has_working_profiles_and_all_style_images(self):
        with tempfile.TemporaryDirectory() as directory:
            archive = Path(directory) / "style-skill.zip"
            target = Path(directory) / "skill"
            build_lightweight.build(archive)
            with ZipFile(archive) as bundle:
                bundle.extractall(target)
            self.assertEqual(validate_skill.validate_styles(target), [])
            data = json.loads((target / "references/styles/registry.json").read_text(encoding="utf-8"))
            self.assertEqual(resolve("رياليستيك", registry=data)["realism_level"], 60)
            self.assertTrue((target / "agents/openai.yaml").is_file())


if __name__ == "__main__":
    unittest.main()
