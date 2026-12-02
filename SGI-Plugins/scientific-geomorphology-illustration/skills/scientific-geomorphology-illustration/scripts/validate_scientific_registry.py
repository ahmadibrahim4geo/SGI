#!/usr/bin/env python3
"""Validate local scientific references and phenomenon cards without network access."""
import argparse
from datetime import date
import json
from pathlib import Path
import re
import sys
from urllib.parse import parse_qsl, urlsplit

ROOT = Path(__file__).resolve().parents[1]
SOURCE_ID = re.compile(r"[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)*")
CARD_ID = re.compile(r"[a-z0-9]+(?:-[a-z0-9]+)*")
HOST = re.compile(r"(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z][a-z0-9-]*")
ACCESS = {"content_checked", "page_opened", "access_limited", "suggested"}
ROLES = {"definition", "process", "diagram", "field_photo", "satellite", "regional_context", "data_documentation"}
RIGHTS = {"reference_only", "public_domain_verified", "cc_license_verified", "permission_obtained", "restricted", "unknown"}


def has_text(value):
    return isinstance(value, str) and bool(value.strip())


def valid_date(value):
    if not isinstance(value, str) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", value):
        return False
    try:
        date.fromisoformat(value)
        return True
    except ValueError:
        return False


def url_key(value):
    """Match URL variants while preserving distinct pages and meaningful parameters."""
    if not isinstance(value, str) or re.search(r"[\s\\\x00-\x1f\x7f]", value):
        raise ValueError("expected an HTTPS URL")
    url = urlsplit(value)
    host = url.hostname or ""
    if (url.scheme != "https" or not HOST.fullmatch(host) or url.username is not None
            or url.port is not None or host.endswith((".local", ".test", ".internal", ".invalid", ".localhost"))):
        raise ValueError("expected a public HTTPS URL without credentials or a custom port")
    query = tuple(sorted((k, v) for k, v in parse_qsl(url.query, keep_blank_values=True)
                         if not k.lower().startswith("utm_")))
    return host, url.path.rstrip("/"), query


def check_media(media, label, problems):
    if not isinstance(media, dict):
        problems.append(f"{label}: expected a media object")
        return
    for key in ("title", "source_page_url", "asset_url", "rights_status", "license_name", "creator",
                "credit_required", "verified_at"):
        if key not in media:
            problems.append(f"{label}: missing {key}")
    status = media.get("rights_status")
    if not isinstance(status, str) or status not in RIGHTS:
        problems.append(f"{label}: unknown rights_status")
        return
    verified = status in {"public_domain_verified", "cc_license_verified", "permission_obtained"}
    if not has_text(media.get("title")):
        problems.append(f"{label}: missing asset title")
    if verified and (not valid_date(media.get("verified_at")) or not has_text(media.get("creator"))
                     or type(media.get("credit_required")) is not bool):
        problems.append(f"{label}: verified rights require a date, creator and credit decision")
    if status == "cc_license_verified" and not all(has_text(media.get(key)) for key in ("license_name", "license_url")):
        problems.append(f"{label}: verified CC license requires a name and URL")
    for key in ("source_page_url", "asset_url", "license_url"):
        if key != "source_page_url" and media.get(key) is None:
            continue
        try:
            url_key(media.get(key))
        except ValueError as exc:
            problems.append(f"{label}: {key}: {exc}")


def validate_sources(document):
    problems = []
    by_id = {}
    urls = {}
    if not isinstance(document, dict) or type(document.get("schema_version")) is not int or document["schema_version"] != 1:
        return {}, ["Unsupported source registry schema"]
    rows = document.get("sources")
    if not isinstance(rows, list) or not rows:
        return {}, ["Registry sources must be a nonempty list"]
    for number, row in enumerate(rows, 1):
        if not isinstance(row, dict):
            problems.append(f"Source {number}: expected an object")
            continue
        identifier = row.get("id")
        label = identifier if isinstance(identifier, str) else f"Source {number}"
        if not isinstance(identifier, str) or not SOURCE_ID.fullmatch(identifier) or identifier in by_id:
            problems.append(f"{label}: missing, invalid or duplicate source ID")
            continue
        by_id[identifier] = row
        for field in ("title", "organization", "note", "media_rights_note"):
            if not has_text(row.get(field)):
                problems.append(f"{label}: missing {field}")
        for field, options in (("priority", ("high", "standard", "supplementary")),
                               ("origin", ("existing", "added")), ("access_status", tuple(ACCESS))):
            if row.get(field) not in options:
                problems.append(f"{label}: invalid {field}")
        if "last_verified" not in row:
            problems.append(f"{label}: missing last_verified")
        elif row.get("access_status") in ("content_checked", "page_opened"):
            if not valid_date(row["last_verified"]):
                problems.append(f"{label}: opened source requires a valid last_verified date")
        elif row["last_verified"] is not None:
            problems.append(f"{label}: unverified source must use null last_verified")

        for field, options in (("topics", None), ("evidence_roles", ROLES)):
            values = row.get(field)
            if (not isinstance(values, list) or not values or not all(has_text(v) for v in values)
                    or len(values) != len(set(values)) or (options is not None and not set(values) <= options)):
                problems.append(f"{label}: invalid {field}")
        alternate = row.get("alternate_urls", [])
        if not isinstance(alternate, list):
            problems.append(f"{label}: alternate_urls must be a list")
            alternate = []
        for url in [row.get("url"), *alternate]:
            try:
                key = url_key(url)
            except ValueError as exc:
                problems.append(f"{label}: {exc}")
                continue
            if key in urls:
                problems.append(f"{label}: duplicate URL also recorded for {urls[key]}")
            else:
                urls[key] = label
        media = row.get("media", [])
        if not isinstance(media, list):
            problems.append(f"{label}: media must be a list")
            continue
        for item in media:
            check_media(item, label, problems)
    return by_id, problems


def validate_card(card, card_id, sources):
    if not isinstance(card, dict):
        return [f"{card_id}: expected a card object"]
    problems = []
    if card.get("id") != card_id or not CARD_ID.fullmatch(card_id):
        problems.append(f"{card_id}: card ID must match the filename")
    for key in ("ar_name", "en_name", "definition", "materials_and_scale", "rendering_notes", "confidence"):
        if not has_text(card.get(key)):
            problems.append(f"{card_id}: missing {key}")
    for key in ("aliases", "family", "relationships", "states", "common_errors"):
        value = card.get(key)
        if not isinstance(value, list) or not value or not all(has_text(v) for v in value):
            problems.append(f"{card_id}: missing or invalid {key}")
    for key, names in (("formation", ("source", "process", "destination")),
                       ("visual_geometry", ("plan", "oblique", "cross_section"))):
        value = card.get(key)
        if not isinstance(value, dict) or not all(has_text(value.get(name)) for name in names):
            problems.append(f"{card_id}: missing or incomplete {key}")
    evidence = card.get("evidence")
    if not isinstance(evidence, list) or not evidence:
        problems.append(f"{card_id}: missing evidence entries")
        return problems
    for item in evidence:
        if not isinstance(item, dict):
            problems.append(f"{card_id}: expected an evidence object")
            continue
        identifier = item.get("source_id")
        source = sources.get(identifier) if isinstance(identifier, str) else None
        if source is None:
            problems.append(f"{card_id}: unknown source_id {identifier}")
        else:
            roles = source.get("evidence_roles")
            if not isinstance(roles, list) or item.get("role") not in roles:
                problems.append(f"{card_id}: unsupported evidence role for {identifier}")
            if source.get("access_status") not in ("content_checked", "page_opened"):
                problems.append(f"{card_id}: evidence source {identifier} has no verified page access")
        if not has_text(item.get("supports")):
            problems.append(f"{card_id}: missing evidence-to-drawing note")
    return problems


def validate(root):
    try:
        document = json.loads((root / "references/source-registry.json").read_text(encoding="utf-8"))
    except (OSError, ValueError) as exc:
        return [f"Cannot read source registry: {exc}"], 0, 0
    sources, problems = validate_sources(document)
    try:
        import yaml
    except ImportError:
        return problems + ["PyYAML is required to validate phenomenon cards"], len(sources), 0

    directory = root / "references/phenomena"
    cards = sorted(directory.glob("*.yaml"))
    if not cards:
        problems.append("No phenomenon cards found")
    try:
        index = (directory / "README.md").read_text(encoding="utf-8")
    except (OSError, ValueError) as exc:
        return problems + [f"Cannot read phenomenon index: {exc}"], len(sources), len(cards)
    indexed = set(re.findall(r"\]\(([a-z0-9-]+\.yaml)\)", index))
    filenames = {path.name for path in cards}
    problems.extend(f"Unindexed phenomenon card: {name}" for name in sorted(filenames - indexed))
    problems.extend(f"Missing indexed phenomenon card: {name}" for name in sorted(indexed - filenames))
    for path in cards:
        try:
            card = yaml.safe_load(path.read_text(encoding="utf-8"))
        except (OSError, ValueError, yaml.YAMLError) as exc:
            problems.append(f"Cannot read {path.name}: {exc}")
            continue
        problems.extend(validate_card(card, path.stem, sources))
        related = card.get("related_cards", []) if isinstance(card, dict) else []
        if not isinstance(related, list) or any(
            not has_text(item) or item == path.stem or f"{item}.yaml" not in filenames for item in related
        ):
            problems.append(f"{path.stem}: invalid related_cards")
    return problems, len(sources), len(cards)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=ROOT)
    problems, sources, cards = validate(parser.parse_args().root)
    if problems:
        for problem in problems:
            print(f"FAIL: {problem}")
        return 1
    print(f"PASS: {sources} source records and {cards} phenomenon cards; offline structural validation")
    return 0


if __name__ == "__main__":
    sys.exit(main())
