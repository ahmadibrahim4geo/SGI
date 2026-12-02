#!/usr/bin/env python3
"""Translate a chosen canvas format into width and height in pixels."""

import argparse
from decimal import Decimal
from fractions import Fraction
import json
import re

from check_dimensions import parse_size


PAPER_MM = {
    "A0": (841, 1189), "A1": (594, 841), "A2": (420, 594),
    "A3": (297, 420), "A4": (210, 297), "A5": (148, 210),
}
SCREEN_PX = {
    "FHD": (1920, 1080), "QHD": (2560, 1440), "UHD": (3840, 2160),
    "DCI 2K": (2048, 1080), "DCI 4K": (4096, 2160),
}
SCREEN_ALIASES = {"FULL HD": "FHD", "1080P": "FHD", "1440P": "QHD",
                  "4K UHD": "UHD", "UHD 4K": "UHD", "2160P": "UHD"}
UNIT_MM = {"mm": Fraction(1), "cm": Fraction(10), "in": Fraction("25.4")}
DECIMAL_NUMBER = r"[0-9]{1,9}(?:\.[0-9]{1,6})?"


def positive_decimal(value):
    if not re.fullmatch(DECIMAL_NUMBER, value) or Decimal(value) <= 0:
        raise argparse.ArgumentTypeError("use a positive decimal number")
    return Decimal(value)


def orient(dimensions, orientation):
    return tuple(sorted(dimensions, reverse=orientation == "landscape"))


def resolve(specification, orientation, unit, ppi):
    key = " ".join(specification.upper().split())
    key = SCREEN_ALIASES.get(key, key)
    if key in {"2K", "4K"} or ":" in key:
        raise ValueError("confirm an exact width x height, a named FHD/QHD/UHD/DCI format, "
                         "or use the active model's documented ratio and tier separately")

    result = {"format": key if key in PAPER_MM or key in SCREEN_PX else "custom"}
    if key in PAPER_MM:
        if not orientation:
            raise ValueError(f"choose portrait or landscape for {key}")
        if unit is not None:
            raise ValueError(f"{key} already specifies the paper dimensions in mm")
        dimensions = orient(PAPER_MM[key], orientation)
        unit = "mm"
    elif key in SCREEN_PX:
        if unit is not None:
            raise ValueError(f"{key} already specifies pixel dimensions")
        dimensions = orient(SCREEN_PX[key], orientation or "landscape")
        unit = "px"
    else:
        unit = unit or "px"
        if unit == "px":
            dimensions = parse_size(specification)
        else:
            pair = re.fullmatch(rf"({DECIMAL_NUMBER})\s*[xX×]\s*({DECIMAL_NUMBER})", specification.strip())
            if not pair:
                raise ValueError("enter physical width x height, for example 21x29.7")
            dimensions = tuple(positive_decimal(value) for value in pair.groups())
        if orientation and dimensions != orient(dimensions, orientation):
            raise ValueError("the specified width and height conflict with the chosen orientation")

    if unit == "px":
        if ppi is not None:
            raise ValueError("use a paper format or physical dimensions to calculate pixels from PPI")
        pixels = dimensions
    else:
        if ppi is None:
            raise ValueError("specify the intended print density with --ppi (or --dpi)")
        mm = tuple(Fraction(value) * UNIT_MM[unit] for value in dimensions)
        pixels = tuple(round(value * Fraction(ppi) / UNIT_MM["in"]) for value in mm)
        result.update(paper_mm=[float(value) for value in mm], print_ppi=str(ppi))

    if min(pixels) < 1:
        raise ValueError("the selected physical size and density round to an empty canvas")
    width, height = pixels
    result.update(width_px=width, height_px=height, size=f"{width}x{height}")
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("canvas", help="A0–A5, FHD, QHD, UHD, DCI 2K, DCI 4K, or width x height")
    parser.add_argument("--orientation", choices=("portrait", "landscape"))
    parser.add_argument("--unit", choices=("px", "mm", "cm", "in"), help="unit for custom dimensions")
    parser.add_argument("--ppi", "--dpi", type=positive_decimal, help="selected print density in pixels per inch")
    args = parser.parse_args()
    try:
        result = resolve(args.canvas, args.orientation, args.unit, args.ppi)
    except (ValueError, argparse.ArgumentTypeError) as error:
        parser.error(str(error))
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
