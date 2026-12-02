#!/usr/bin/env python3
"""Check documented native dimensions for an identified image tool and model."""

import argparse
from fractions import Fraction
import json
from pathlib import Path

from check_dimensions import parse_size


CATALOG = Path(__file__).resolve().parents[1] / "references/image-model-capabilities.json"


def size_text(size, separator="x"):
    return separator.join(map(str, size))


def ratio_value(label):
    width, height = label.split(":")
    return Fraction(width) / Fraction(height)


def closest_ratios(labels, target):
    def distance(label):
        ratio = ratio_value(label)
        return max(ratio / target, target / ratio)

    return sorted(labels, key=distance)


def violations(size, limits):
    width, height = size
    area = width * height
    short, long = sorted(size)
    multiple = limits.get("multiple", 1)
    checks = (
        (width % multiple or height % multiple, f"Both edges must be multiples of {multiple}."),
        (short < limits.get("min_edge", 1), f"Each edge must be at least {limits.get('min_edge')} px."),
        (long > limits.get("max_edge", long), f"Each edge must be at most {limits.get('max_edge')} px."),
        (long > short * limits.get("max_ratio", long), f"The long-to-short ratio must be at most {limits.get('max_ratio')}:1."),
        (area < limits.get("min_pixels", 1), f"The image must have at least {limits.get('min_pixels')} pixels."),
        (area > limits.get("max_pixels", area), f"The image must have at most {limits.get('max_pixels')} pixels."),
    )
    return [message for failed, message in checks if failed]


def native_result(size, profile):
    fields = profile.get("size_fields", [])
    values = [size_text(size, profile.get("separator", "x"))] if len(fields) == 1 else size
    return {"status": "supported", "settings": dict(zip(fields, values))}


def preflight(catalog, surface, model, size, *, operation="generate", source_size=None,
              references=False, quality=None, tool_sizes=None):
    """The caller identifies the actual tool. An enum from that tool can narrow the catalog."""
    profile = next((entry for entry in catalog["profiles"]
                    if entry["surface"] == surface and model in entry["models"]
                    and operation in entry["operations"]), {})
    result = {"surface": surface, "model": model, "operation": operation, "requested": size_text(size)}
    result.update(_evaluate(catalog, profile, size, source_size, references or operation == "edit",
                            quality, tool_sizes))
    if profile:
        result.update(source=profile["source"], checked_on=catalog["checked_on"])
        if "note" in profile:
            result["note"] = profile["note"]
    return result


def _evaluate(catalog, profile, size, source_size, references, quality, tool_sizes):
    target = size_text(size)
    limits = dict(profile.get("exact", {}))
    if references:
        limits.update(profile.get("reference_limits", {}))
    limits.update(profile.get("quality_limits", {}).get(quality, {}))

    if profile.get("match_source"):
        if source_size is None:
            return {"status": "unverified", "reason": "Measure the source canvas first."}
        if size != source_size:
            return {"status": "unsupported", "source_size": size_text(source_size),
                    "reason": "This edit route keeps the source canvas."}
        if issues := violations(size, limits):
            return {"status": "unverified", "reasons": issues}

    if table := profile.get("preset_table"):
        presets = catalog["preset_tables"][table]
        ratios = profile.get("ratios", presets)
        options = {ratio: {tier: pixels for tier, pixels in presets[ratio].items()
                           if tool_sizes is None or pixels in tool_sizes} for ratio in ratios}
        for ratio in closest_ratios(options, Fraction(*size)):
            if options[ratio]:
                closest = ratio
                break
        else:
            return {"status": "unverified", "reason": "The active size list and model presets do not overlap."}
        for ratio, tiers in options.items():
            for tier, pixels in tiers.items():
                if pixels == target:
                    return {"status": "supported", "settings": dict(zip(profile["size_fields"], (ratio, tier)))}
        return {"status": "unsupported", "closest_nominal_ratio": closest, "sizes": options[closest]}

    if tool_sizes is not None and target not in tool_sizes:
        return {"status": "unsupported", "sizes": list(tool_sizes),
                "reason": "The active tool's exact size list excludes the requested dimensions."}

    if "exact" in profile:
        if issues := violations(size, limits):
            examples = [value for value in profile.get("examples", [])
                        if not violations(parse_size(value), limits) and (tool_sizes is None or value in tool_sizes)]
            return {"status": "unsupported", "reasons": issues, "examples": examples, "limits": limits}
        return native_result(size, profile)

    if profile.get("match_source") or tool_sizes is not None:
        return {"status": "supported", "settings": {}, "reason": "Use the verified active tool schema."}

    ratios = closest_ratios(profile.get("ratios", []), Fraction(*size))
    return {"status": "unverified", "nominal_ratios": ratios, "resolution_tiers": profile.get("tiers", []),
            "reason": "Exact pixel dimensions are unverified for this tool, model and operation."}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--surface", required=True, help="observed tool/API profile name")
    parser.add_argument("--model", help="actual renderer model ID, when visible")
    parser.add_argument("--size", type=parse_size, required=True)
    parser.add_argument("--operation", choices=("generate", "edit"), default="generate")
    parser.add_argument("--source-size", type=parse_size)
    parser.add_argument("--references", action="store_true", help="reference images are sent on a new generation")
    parser.add_argument("--quality")
    parser.add_argument("--tool-size", action="append", type=parse_size,
                        help="repeat for a complete exact-size enum verified in the active tool")
    args = parser.parse_args()
    catalog = json.loads(CATALOG.read_text(encoding="utf-8"))
    result = preflight(catalog, args.surface, args.model, args.size, operation=args.operation,
                       source_size=args.source_size, references=args.references, quality=args.quality,
                       tool_sizes=[size_text(size) for size in args.tool_size] if args.tool_size else None)
    print(json.dumps(result, indent=2))
    return {"supported": 0, "unsupported": 1, "unverified": 2}[result["status"]]


if __name__ == "__main__":
    raise SystemExit(main())
