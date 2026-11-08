#!/usr/bin/env python3
"""Check exact pixel dimensions of original and edited raster images.
Usage: python check_dimensions.py original.png edited.png
Requires: Pillow (pip install Pillow).
"""
import argparse
import sys


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('original')
    parser.add_argument('edited')
    args = parser.parse_args()
    try:
        from PIL import Image
    except ImportError:
        print('Pillow is required. Install with: pip install Pillow', file=sys.stderr)
        return 2
    try:
        with Image.open(args.original) as first, Image.open(args.edited) as second:
            a, b = first.size, second.size
    except Exception as exc:
        print(f'Could not inspect images: {exc}', file=sys.stderr)
        return 2
    print(f'Original: {a[0]} x {a[1]} pixels')
    print(f'Edited:   {b[0]} x {b[1]} pixels')
    if a != b:
        print('FAIL: dimensions differ')
        return 1
    print('PASS: exact pixel dimensions match')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
