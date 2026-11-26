"""Keep explicit lightweight artifacts separate from incomplete full packages."""
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import unittest
from zipfile import ZipFile

from scripts import build_lightweight, validate_skill

ROOT = Path(__file__).resolve().parents[1]


class PackageProfileTests(unittest.TestCase):
    def test_exported_lightweight_validates_only_in_its_own_profile(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder) / "skill"
            target = Path(folder) / "skill-lite.zip"
            build_lightweight.build(target)
            with ZipFile(target) as archive:
                self.assertIsNone(archive.testzip())
                archive.extractall(root)
            command = [sys.executable, "-B", str(root / "scripts/validate_skill.py")]
            light = subprocess.run(command + ["--assets", "lightweight"], capture_output=True, encoding="utf-8")
            full = subprocess.run(command, capture_output=True, encoding="utf-8")
            self.assertEqual(light.returncode, 0, light.stdout + light.stderr)
            self.assertIn("product images intentionally omitted", light.stdout)
            self.assertEqual(full.returncode, 1, full.stdout + full.stderr)
            self.assertIn("Missing required file: assets/style-examples/catalog.json", full.stdout)
            page = (root / "index.html").read_text(encoding="utf-8")
            self.assertEqual(page.count("data-category="), 28)
            self.assertIn(build_lightweight.LIGHTWEIGHT_NOTICE, page)
            self.assertNotIn('id="gallery-media-note" role="status" hidden', page)
            for file in ("README.md", "README_AR.md", "index.html"):
                content = (root / file).read_text(encoding="utf-8")
                with self.subTest(file=file):
                    self.assertIsNone(
                        re.search(r'(?:href="|src="|\]\()assets/(?:style-examples|gallery)/', content)
                    )
            self.assertEqual(validate_skill.profile_asset_problems(root, "lightweight"), [])
            for page_name in ("README.md", "README_AR.md", "index.html"):
                content = (root / page_name).read_text(encoding="utf-8")
                for plate in ("dunes-north", "wadi-crossing-detail", "valley-illustrated", "oxbow-illustrated"):
                    path = f"references/atlas/{plate}.webp"
                    with self.subTest(page=page_name, plate=plate):
                        self.assertRegex(content, rf'(?:src="|!\[[^\]]*\]\(){re.escape(path)}[")]')
                        self.assertTrue((root / path).is_file())
            atlas = root / "references/atlas"
            for link in re.findall(r'\]\(([^)]+)\)', (atlas / "README.md").read_text(encoding="utf-8")):
                if "://" not in link:
                    with self.subTest(atlas_link=link):
                        self.assertTrue((atlas / link).is_file())
                        self.assertEqual((atlas / link).read_bytes(), (ROOT / "references/atlas" / link).read_bytes())

    def test_lightweight_rejects_product_media_or_full_metadata(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            media = root / "assets/gallery/thumbs"
            media.mkdir(parents=True)
            (media / "present.webp").touch()
            (media.parent / "manifest.json").write_text("{}", encoding="utf-8")
            problems = validate_skill.profile_asset_problems(root, "lightweight")
            self.assertEqual(len(problems), 2)
            self.assertTrue(any("contains product media" in problem for problem in problems))
            self.assertTrue(any("contains full asset metadata" in problem for problem in problems))

    def test_full_profile_rejects_missing_metadata_without_inferring_lightweight(self):
        with tempfile.TemporaryDirectory() as folder:
            problems = validate_skill.profile_asset_problems(Path(folder), "full-assets")
            self.assertEqual(len(problems), len(validate_skill.EXAMPLE_METADATA))
            self.assertTrue(all("Missing required file" in problem for problem in problems))
