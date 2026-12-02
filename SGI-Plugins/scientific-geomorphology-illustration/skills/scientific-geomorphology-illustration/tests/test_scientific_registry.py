"""Offline structural and evidence routing tests for the scientific library."""
import copy
import json
from pathlib import Path
import tempfile
import unittest

import yaml

from scripts import validate_scientific_registry as checks

ROOT = Path(__file__).resolve().parents[1]
REGISTRY = ROOT / "references/source-registry.json"
FAN = ROOT / "references/phenomena/alluvial-fan.yaml"
INITIAL_CARDS = {
    "alluvial-fan", "dry-wadi", "barchan-dune", "longitudinal-dune", "star-dune",
    "karst-system", "coastal-spit-tombolo", "submarine-canyon", "mid-ocean-ridge", "glacier-valley",
}


class ScientificRegistryTests(unittest.TestCase):
    def setUp(self):
        self.document = json.loads(REGISTRY.read_text(encoding="utf-8"))

    def test_actual_library_loads_and_initial_cards_are_present(self):
        problems, sources, cards = checks.validate(ROOT)
        self.assertEqual(problems, [])
        self.assertGreater(sources, 15)
        self.assertGreaterEqual(cards, len(INITIAL_CARDS))
        self.assertGreaterEqual(sum(s["origin"] == "existing" for s in self.document["sources"]), 15)
        names = {path.stem for path in FAN.parent.glob("*.yaml")}
        self.assertTrue(INITIAL_CARDS <= names)

    def test_duplicate_ids_and_normalized_urls_are_rejected(self):
        source = self.document["sources"][0]
        duplicate = dict(source)
        other = dict(source, id="DUPLICATE_TEST", url=source["url"] + "/?utm_source=test#example")
        self.document["sources"] += [duplicate, other]
        _, problems = checks.validate_sources(self.document)
        self.assertTrue(any("duplicate source ID" in problem for problem in problems))
        self.assertTrue(any("duplicate URL" in problem for problem in problems))

    def test_unsafe_source_addresses_and_bad_dates_fail(self):
        for url in ("file:///reference.md", "javascript:alert(1)", "https://user@science.org/",
                    "https://127.0.0.1/research", "https://example.local/research", "https://science.org:8443/"):
            with self.subTest(url=url):
                with self.assertRaises(ValueError):
                    checks.url_key(url)
        source = self.document["sources"][0]
        source["last_verified"] = "2026-02-30"
        del source["organization"]
        _, problems = checks.validate_sources(self.document)
        self.assertTrue(any("valid last_verified" in problem for problem in problems))
        self.assertTrue(any("missing organization" in problem for problem in problems))

    def test_limited_access_does_not_get_a_verification_stamp(self):
        source = self.document["sources"][0]
        source["access_status"] = "access_limited"
        _, problems = checks.validate_sources(self.document)
        self.assertTrue(any("must use null last_verified" in problem for problem in problems))

    def test_unknown_rights_status_and_unsourced_license_fail(self):
        source = next(row for row in self.document["sources"] if row.get("media"))
        asset = source["media"][0]
        source["media"].append(dict(asset, rights_status="publishable"))
        del asset["license_url"]
        _, problems = checks.validate_sources(self.document)
        self.assertTrue(any("unknown rights_status" in problem for problem in problems))
        self.assertTrue(any("license requires" in problem for problem in problems))

    def test_card_requires_resolved_role_and_drawing_note(self):
        card = yaml.safe_load(FAN.read_text(encoding="utf-8"))
        sources, _ = checks.validate_sources(self.document)
        source = copy.copy(card["evidence"][0])
        card["evidence"] = [
            dict(source, source_id="UNLISTED_SOURCE"),
            dict(source, source_id="BRITANNICA_ENCYCLOPEDIA", role="definition"),
            dict(source, role="satellite", supports=""),
        ]
        del card["formation"]["destination"]
        problems = checks.validate_card(card, FAN.stem, sources)
        for fragment in ("unknown source_id", "no verified page access", "unsupported evidence role",
                         "missing evidence-to-drawing note", "incomplete formation"):
            with self.subTest(fragment=fragment):
                self.assertTrue(any(fragment in problem for problem in problems))

    def test_invalid_json_and_yaml_report_the_file(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            cards = root / "references/phenomena"
            cards.mkdir(parents=True)
            registry = cards.parent / "source-registry.json"
            registry.write_text("{invalid", encoding="utf-8")
            self.assertIn("Cannot read source registry", checks.validate(root)[0][0])
            registry.write_text(json.dumps(self.document), encoding="utf-8")
            (cards / "README.md").write_text("[Fan](alluvial-fan.yaml)", encoding="utf-8")
            (cards / "alluvial-fan.yaml").write_text("invalid: [", encoding="utf-8")
            self.assertTrue(any("Cannot read alluvial-fan.yaml" in issue for issue in checks.validate(root)[0]))
