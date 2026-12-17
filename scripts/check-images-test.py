#!/usr/bin/env python3
"""Tests for check-images.py: run with `python3 scripts/check-images-test.py`."""
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import check_images


def make_png(width, height):
    # Only the first 24 bytes matter: signature + IHDR header.
    return (b'\x89PNG\r\n\x1a\n' + b'\x00\x00\x00\x0dIHDR'
            + width.to_bytes(4, 'big') + height.to_bytes(4, 'big')
            + b'\x00' * 9)


def make_jpeg(width, height):
    # Minimal JPEG skeleton: SOI + one SOF0 marker carrying the size.
    return (b'\xff\xd8' + b'\xff\xc0' + (8).to_bytes(2, 'big')
            + b'\x08' + height.to_bytes(2, 'big') + width.to_bytes(2, 'big')
            + b'\x00')


def write(tmp, name, data):
    (tmp / name).write_bytes(data)


def main():
    with tempfile.TemporaryDirectory() as d:
        root = Path(d)
        img, css = root / 'img', root / 'css'
        img.mkdir()
        css.mkdir()

        # Dimension parsing for both supported raster formats.
        assert check_images.png_size(make_png(800, 600)) == (800, 600)
        assert check_images.jpeg_size(make_jpeg(1024, 768)) == (1024, 768)

        # Clean folder: nothing reported.
        write(img, 'small.png', make_png(100, 100))
        assert check_images.check(img, css) == []

        # Long edge over 800px on a non-hero image.
        write(img, 'wide.png', make_png(900, 100))
        problems = check_images.check(img, css)
        assert any('wide.png' in p and '900x100px' in p and '800px' in p
                   for p in problems), problems

        # File size over 250KB on a non-hero image (small dimensions).
        write(img, 'heavy.png', make_png(10, 10) + b'\x00' * (300 * 1024))
        problems = check_images.check(img, css)
        assert any('heavy.png' in p and '250KB' in p for p in problems), problems

        # Hero exemption: a css-referenced image passes at <=1920px/<=700KB
        # but still fails beyond the hero limits.
        (img / 'wide.png').unlink()
        (img / 'heavy.png').unlink()
        write(img, 'hero.png', make_png(1920, 1080))
        (css / 'style.css').write_text('body { background: url("../img/hero.png"); }')
        assert check_images.check(img, css) == []
        write(img, 'hero.png', make_png(2000, 1080))
        problems = check_images.check(img, css)
        assert any('hero.png' in p and '2000x1080px' in p and '1920px' in p
                   for p in problems), problems

    print('check-images-test: OK')


if __name__ == '__main__':
    main()
