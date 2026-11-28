"""Verify the resource layout and prevent generated edits being overwritten."""
import json
from pathlib import Path
import tempfile
import unittest
from zipfile import ZipFile

from scripts import build_plugin

ROOT = Path(__file__).resolve().parents[1]


class PluginPackageTests(unittest.TestCase):
    def test_native_entries_share_a_complete_skill_and_current_logo(self):
        with tempfile.TemporaryDirectory() as folder:
            target = Path(folder) / build_plugin.NAME
            report = build_plugin.build(output=target)
            self.assertEqual(build_plugin.build(output=target, check=True), report)
            packed = target.parent / "artifacts" / f"sgi-plugin-{report['version']}.zip"
            with ZipFile(packed) as archive:
                self.assertIsNone(archive.testzip())
                for name in archive.namelist():
                    self.assertEqual(archive.read(name), (target / name).read_bytes())
                for name in ("sgi-icon-256.png", "sgi-logo-384.png"):
                    self.assertEqual(archive.read(f"assets/{name}"), (ROOT / "assets/branding" / name).read_bytes())
                for name in ("plugin.json", ".codex-plugin/plugin.json",
                             ".claude-plugin/plugin.json", "gemini-extension.json"):
                    entry = json.loads(archive.read(name))
                    self.assertEqual((entry["name"], entry["version"]),
                                     (build_plugin.NAME, report["version"]))
            standalone = target.parent / "artifacts" / f"sgi-skill-{report['version']}.zip"
            with ZipFile(standalone) as archive:
                self.assertIn("SKILL.md", archive.namelist())
                self.assertIn("references/atlas/valley-illustrated.webp", archive.namelist())
                for member in ("scene-constraints.mjs", "scene-execution.mjs", "scene.schema.json"):
                    name = f"interactive-workflow/{member}"
                    self.assertEqual(archive.read(name), (ROOT / name).read_bytes())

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
