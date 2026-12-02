"""Verify the resource layout and prevent generated edits being overwritten."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
from zipfile import ZipFile

from scripts import build_plugin

ROOT = Path(__file__).resolve().parents[1]


class PluginPackageTests(unittest.TestCase):
    def test_native_entries_share_a_complete_skill_and_current_logo(self):
        with tempfile.TemporaryDirectory() as folder:
            output = Path(folder)
            report = build_plugin.build(output=output)
            self.assertEqual(build_plugin.build(output=output, check=True), report)
            artifacts = output / "artifacts"
            version = report["version"]
            for host, (directory, manifest) in build_plugin.PACKAGES.items():
                with self.subTest(host=host):
                    target = output / directory
                    archive_id = "plugin" if host == "openai" else host
                    with ZipFile(artifacts / f"sgi-{archive_id}-{version}.zip") as archive:
                        entry = json.loads(archive.read(manifest))
                        self.assertEqual((entry["name"], entry["version"]), (build_plugin.NAME, version))
                        for name in archive.namelist():
                            self.assertEqual(archive.read(name), (target / name).read_bytes())
                        for name in build_plugin.ARTWORK:
                            self.assertEqual(archive.read(f"assets/{name}"), (ROOT / "assets/branding" / name).read_bytes())
            standalone = artifacts / f"sgi-skill-{version}.zip"
            with ZipFile(standalone) as archive:
                self.assertIn("SKILL.md", archive.namelist())
                self.assertIn("references/atlas/valley-illustrated.webp", archive.namelist())
                for member in ("scene-constraints.mjs", "scene-execution.mjs", "scene.schema.json"):
                    name = f"interactive-workflow/{member}"
                    self.assertEqual(archive.read(name), build_plugin.read_resource(ROOT / name))
            skill = output / build_plugin.NAME / build_plugin.SKILL_PREFIX
            check = subprocess.run([sys.executable, "-B", str(skill / "scripts/validate_skill.py"),
                                    "--assets", "gallery"], capture_output=True, encoding="utf-8")
            self.assertEqual(check.returncode, 0, check.stdout + check.stderr)

    def test_invalid_contained_link_is_rejected(self):
        with self.assertRaisesRegex(ValueError, "Broken packaged link"):
            build_plugin.validate_links({"SKILL.md": b"[reference](%2e%2e/outside.md)"})

    def test_rebuild_preserves_an_edited_generated_file(self):
        with tempfile.TemporaryDirectory() as folder:
            target = Path(folder) / "plugin"
            build_plugin.synchronize(target, {"file.md": b"original"})
            (target / "file.md").write_bytes(b"local edit")
            with self.assertRaisesRegex(ValueError, "were edited"):
                build_plugin.synchronize(target, {"file.md": b"new source"})
            self.assertEqual((target / "file.md").read_bytes(), b"local edit")

    def test_check_detects_stale_source_then_rebuild_removes_old_outputs(self):
        with tempfile.TemporaryDirectory() as folder:
            target = Path(folder) / "plugin"
            build_plugin.synchronize(target, {"old.md": b"old"})
            with self.assertRaisesRegex(ValueError, "stale"):
                build_plugin.synchronize(target, {"new.md": b"new"}, check=True)
            build_plugin.synchronize(target, {"new.md": b"new"})
            self.assertFalse((target / "old.md").exists())
            self.assertEqual((target / "new.md").read_bytes(), b"new")
