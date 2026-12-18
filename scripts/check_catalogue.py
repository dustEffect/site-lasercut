#!/usr/bin/env python3
"""Fail when content/products.json breaks the catalogue rules.

Rules (AGENTS.md "Catalogue conventions"): unique slug ids, category in
CATEGORIES (js/main.js), `customizable` <=> non-empty `options` <=> non-empty
`customises`, `customises` a unique subset of texto/imagem/cor, at least one
photo and every photo file present, title/description filled in PT and EN.

The CMS saves straight to main, so CI runs this on every push and PR (the
`check` job) and scripts/build.sh runs it again before building dist/.
Run locally: python3 scripts/check_catalogue.py
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIMS = ('texto', 'imagem', 'cor')
SLUG = re.compile(r'^[a-z0-9]+(?:-[a-z0-9]+)*$')


def categories(main_js):
    """Category ids declared in `var CATEGORIES = [...]` of js/main.js."""
    block = main_js.split('var CATEGORIES')[1].split('];')[0]
    return set(re.findall(r"id:\s*'([^']+)'", block))


def check(root):
    """Return one message per violation (empty list = all good)."""
    cats = categories((root / 'js' / 'main.js').read_text())
    products = json.loads((root / 'content' / 'products.json').read_text())['products']
    problems = []
    seen = set()
    for p in products:
        pid = p.get('id', '?')
        if not SLUG.match(str(pid)):
            problems.append(f"'{pid}': id must be a lowercase slug")
        if pid in seen:
            problems.append(f"'{pid}': duplicate id")
        seen.add(pid)
        if p.get('category') not in cats:
            problems.append(f"'{pid}': unknown category '{p.get('category')}'")
        options = p.get('options') or []
        dims = p.get('customises') or []
        if bool(p.get('customizable')) != bool(options):
            problems.append(f"'{pid}': customizable must match options")
        if len(set(dims)) != len(dims) or any(d not in DIMS for d in dims):
            problems.append(f"'{pid}': invalid customises {dims}")
        if bool(p.get('customizable')) != bool(dims):
            problems.append(f"'{pid}': customizable must match customises")
        photos = p.get('photos') or []
        if not photos:
            problems.append(f"'{pid}': needs at least one photo")
        for photo in photos:
            if not (root / photo).is_file():
                problems.append(f"'{pid}': photo not found: {photo}")
        for field in ('title', 'description'):
            for lang in ('pt', 'en'):
                if not str((p.get(field) or {}).get(lang, '')).strip():
                    problems.append(f"'{pid}': {field}.{lang} is empty")
    return problems


def main():
    problems = check(ROOT)
    if problems:
        print('check-catalogue: content/products.json is invalid:\n  ' + '\n  '.join(problems))
        sys.exit(1)
    print('check-catalogue: content/products.json OK')


if __name__ == '__main__':
    main()
