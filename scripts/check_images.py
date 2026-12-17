#!/usr/bin/env python3
"""Fail when an image under img/ exceeds the site's image budget.

Rules (AGENTS.md maintenance matrix): long edge <= 800px and file size
<= 250KB. Images referenced from css/*.css (the hero) are exempt at
<= 1920px / <= 700KB. Non-raster files (e.g. svg) have no pixel
dimensions, so only the size rule applies to them.

Run locally: python3 scripts/check_images.py (CI runs it on every push).
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MAX_EDGE = 800
MAX_BYTES = 250 * 1024
HERO_EDGE = 1920
HERO_BYTES = 700 * 1024

# JPEG SOF markers that carry the frame dimensions.
JPEG_SOF = {0xC0, 0xC1, 0xC2, 0xC3, 0xC5, 0xC6, 0xC7,
            0xC9, 0xCA, 0xCB, 0xCD, 0xCE, 0xCF}


def png_size(data):
    """(width, height) from the PNG IHDR header."""
    if data[:8] != b'\x89PNG\r\n\x1a\n' or data[12:16] != b'IHDR':
        raise ValueError('not a PNG')
    return (int.from_bytes(data[16:20], 'big'),
            int.from_bytes(data[20:24], 'big'))


def jpeg_size(data):
    """(width, height) by walking JPEG markers to the first SOF segment."""
    if data[:2] != b'\xff\xd8':
        raise ValueError('not a JPEG')
    i, n = 2, len(data)
    while i < n - 1:
        if data[i] != 0xFF:  # resync over entropy/padding bytes
            i += 1
            continue
        marker = data[i + 1]
        if marker == 0xFF:
            i += 1
            continue
        if marker == 0xD8 or marker == 0x01 or 0xD0 <= marker <= 0xD7:
            i += 2  # standalone markers carry no segment
            continue
        if marker in JPEG_SOF:
            return (int.from_bytes(data[i + 7:i + 9], 'big'),
                    int.from_bytes(data[i + 5:i + 7], 'big'))
        i += 2 + int.from_bytes(data[i + 2:i + 4], 'big')
    raise ValueError('no SOF marker found')


def dimensions(path):
    """(width, height) or None when the format has no pixel dimensions."""
    suffix = path.suffix.lower()
    try:
        data = path.read_bytes()
        if suffix in ('.jpg', '.jpeg'):
            return jpeg_size(data)
        if suffix == '.png':
            return png_size(data)
    except ValueError:
        raise SystemExit(f'check-images: cannot parse {path}: corrupt file?') from None
    return None


def hero_images(css_dir):
    """Names under img/ referenced from the site stylesheets (hero-exempt)."""
    heroes = set()
    for css_file in sorted(css_dir.glob('*.css')):
        heroes.update(re.findall(r'(?:\.\./)?img/([\w.-]+)',
                                 css_file.read_text()))
    return heroes


def check(img_dir, css_dir):
    """Return one message per limit violation (empty list = all good)."""
    heroes = hero_images(css_dir)
    problems = []
    for path in sorted(img_dir.iterdir()):
        if not path.is_file():
            continue
        hero = path.name in heroes
        limit_edge = HERO_EDGE if hero else MAX_EDGE
        limit_bytes = HERO_BYTES if hero else MAX_BYTES
        size = path.stat().st_size
        size_kb = round(size / 1024)
        if size > limit_bytes:
            problems.append(
                f'{path}: {size_kb}KB exceeds the {limit_bytes // 1024}KB '
                f'limit{" (hero image)" if hero else ""}')
        try:
            dims = dimensions(path)
        except SystemExit as e:
            problems.append(str(e))
            continue
        if dims and max(dims) > limit_edge:
            problems.append(
                f'{path}: {dims[0]}x{dims[1]}px exceeds the {limit_edge}px '
                f'long-edge limit{" (hero image)" if hero else ""}')
    return problems


def main():
    problems = check(ROOT / 'img', ROOT / 'css')
    if problems:
        print('check-images: image budget violated:\n  ' + '\n  '.join(problems))
        sys.exit(1)
    print(f'check-images: img/ OK ({len(list((ROOT / "img").iterdir()))} files)')


if __name__ == '__main__':
    main()
