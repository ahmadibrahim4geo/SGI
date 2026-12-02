#!/usr/bin/env python3
"""Resolve an Arabic/English style name to the documented SGI profile."""
from pathlib import Path
import argparse
import json
import re
import unicodedata

REGISTRY = Path(__file__).resolve().parents[1] / "references/styles/registry.json"


def normalize(value):
    value = unicodedata.normalize("NFKD", value).casefold()
    value = "".join(c for c in value if not unicodedata.combining(c) and c != "ـ")
    value = value.translate(str.maketrans("أإآٱى٠١٢٣٤٥٦٧٨٩", "ااااي0123456789"))
    return " ".join(value.split())


def resolve(style=None, level=None, registry=None):
    data = registry or json.loads(REGISTRY.read_text(encoding="utf-8"))
    query = normalize(style or "")
    level_pattern = r"(?<!\w)(\d+)(?!\w)(?:\s*[%٪])?"
    numbers = re.findall(level_pattern, query)
    if len(numbers) > 1:
        raise ValueError("Specify one realism level.")
    if numbers:
        inline = int(numbers[0])
        if level is not None and int(level) != inline:
            raise ValueError("Conflicting inline and explicit realism levels.")
        level = inline
        query = re.sub(level_pattern, "", query).strip(" -—")
    if level is not None:
        if isinstance(level, float) and not level.is_integer():
            raise ValueError("Realism level must be an integer.")
        try:
            level = int(level)
        except (TypeError, ValueError):
            raise ValueError("Realism level must be an integer from 10 to 100 in steps of ten.") from None
        if level not in {item["level"] for item in data["levels"]}:
            raise ValueError("Realism level must be 10, 20, ... 100.")
    if not query:
        selected = "adjustable-realism" if level is not None else data["defaults"]["style_id"]
    else:
        lookup = {}
        for item in data["profiles"]:
            for alias in [item["id"], item["name_en"], item["name_ar"], *item["aliases"]]:
                lookup[normalize(alias)] = item["id"]
        if query not in lookup:
            raise ValueError("Unknown style. Use a registry style name or Arabic/English alias.")
        selected = lookup[query]
    if selected != "adjustable-realism" and level is not None:
        raise ValueError("Numeric realism belongs to Adjustable Realism; select the style and level separately.")
    profile = next(item for item in data["profiles"] if item["id"] == selected)
    used_default = selected == "adjustable-realism" and level is None
    if used_default:
        level = data["defaults"]["realism_level"]
    return dict(style_id=selected, name_en=profile["name_en"], name_ar=profile["name_ar"],
                realism_level=level, used_realism_default=used_default, traits=profile["traits"],
                level_profile=next((item for item in data["levels"] if item["level"] == level), None),
                review=profile.get("review", "procedural island preview; no new independent image generation trial"),
                generation_prompt=profile.get("generation_prompt"), renderer_call_performed=False)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("style", nargs="?")
    parser.add_argument("--level", type=int)
    args = parser.parse_args()
    try:
        result = resolve(args.style, args.level)
    except ValueError as exc:
        parser.error(str(exc))
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
