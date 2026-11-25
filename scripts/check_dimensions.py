#!/usr/bin/env python3
"""Compare saved raster dimensions against a source image or requested size.
Requires: Pillow (pip install Pillow).
"""
import argparse
import re
import sys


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
    args = parser.parse_args()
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
