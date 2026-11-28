#!/usr/bin/env python3
"""Compare saved raster dimensions against a source image or requested size.
Requires: Pillow (pip install Pillow).
"""
import argparse
import hashlib
from io import BytesIO
import json
from pathlib import Path
import re
import sys
import warnings


def inspect_image(path, *, mask=False):
    """Measure and hash the same bytes, including the decoded image format."""
    from PIL import Image

    data = Path(path).read_bytes()
    with warnings.catch_warnings():
        warnings.simplefilter("error", Image.DecompressionBombWarning)
        with Image.open(BytesIO(data)) as image:
            if getattr(image, "n_frames", 1) != 1 or image.getexif().get(274, 1) != 1:
                raise ValueError("A single image with baseline orientation is required")
            image.load()
            if mask:
                from verify_map_preservation import mask_pixel_counts

                mask_pixel_counts(image)
            icc = image.info.get("icc_profile")
            return {
                "width_px": image.width,
                "height_px": image.height,
                "format": image.format.lower(),
                "sha256": hashlib.sha256(data).hexdigest(),
                "dpi": image.info.get("dpi"),
                "icc_sha256": hashlib.sha256(icc).hexdigest() if icc else None,
            }


def parse_size(value):
    match = re.fullmatch(r"([1-9][0-9]{0,8})\s*[xX×]\s*([1-9][0-9]{0,8})", value.strip())
    if not match:
        raise argparse.ArgumentTypeError("use a positive width x height, such as 1536x1024")
    return tuple(int(part) for part in match.groups())


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('original', metavar='IMAGE', help='source image, or candidate when using --expected')
    parser.add_argument('edited', nargs='?', metavar='EDITED_IMAGE')
    parser.add_argument('--expected', type=parse_size, metavar='WIDTHxHEIGHT')
    parser.add_argument('--inspect', action='store_true', help='decode image and report measured metadata as JSON')
    parser.add_argument('--mask', action='store_true', help='also verify a binary authorization mask')
    args = parser.parse_args()
    if args.mask and not args.inspect:
        parser.error('--mask requires --inspect')
    if args.inspect:
        if args.edited is not None or args.expected is not None:
            parser.error('--inspect expects a single image')
        try:
            print(json.dumps(inspect_image(args.original, mask=args.mask)))
        except (ImportError, OSError, ValueError) as exc:
            print(f'Could not inspect image: {exc}', file=sys.stderr)
            return 2
        return 0
    if (args.edited is None) == (args.expected is None):
        parser.error('provide either EDITED_IMAGE or --expected WIDTHxHEIGHT')
    try:
        from PIL import Image
    except ImportError:
        print('Pillow is required. Install with: pip install Pillow', file=sys.stderr)
        return 2
    try:
        with Image.open(args.original) as first:
            original_size = first.size
        if args.edited is None:
            a, b = args.expected, original_size
            expected_label, actual_label = 'Expected', 'Actual'
        else:
            with Image.open(args.edited) as second:
                a, b = original_size, second.size
            expected_label, actual_label = 'Original', 'Edited'
    except Exception as exc:
        print(f'Could not inspect images: {exc}', file=sys.stderr)
        return 2
    print(f'{expected_label}: {a[0]} x {a[1]} pixels')
    print(f'{actual_label}: {b[0]} x {b[1]} pixels')
    if a != b:
        print('FAIL: dimensions differ')
        return 1
    print('PASS: exact pixel dimensions match')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
