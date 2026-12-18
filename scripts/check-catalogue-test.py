#!/usr/bin/env python3
"""Tests for check_catalogue.py: run with `python3 scripts/check-catalogue-test.py`."""
import copy
import json
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import check_catalogue

MAIN_JS = "var CATEGORIES = [\n  { id: 'natal', label: {} },\n  { id: 'casa', label: {} }\n];\n"

GOOD = {
    'id': 'bola',
    'category': 'natal',
    'customizable': True,
    'customises': ['texto'],
    'photos': ['img/a.jpg'],
    'title': {'pt': 'Bola', 'en': 'Ball'},
    'description': {'pt': 'x', 'en': 'y'},
    'options': [{'pt': 'Texto', 'en': 'Text'}],
}


def run(products):
    with tempfile.TemporaryDirectory() as d:
        root = Path(d)
        (root / 'js').mkdir()
        (root / 'js' / 'main.js').write_text(MAIN_JS)
        (root / 'img').mkdir()
        (root / 'img' / 'a.jpg').write_bytes(b'x')
        (root / 'content').mkdir()
        (root / 'content' / 'products.json').write_text(json.dumps({'products': products}))
        return check_catalogue.check(root)


def variant(**changes):
    p = copy.deepcopy(GOOD)
    p.update(changes)
    return p


def expect(label, products, fragment):
    problems = run(products)
    if fragment is None:
        assert not problems, f'{label}: unexpected {problems}'
    else:
        assert any(fragment in m for m in problems), f'{label}: wanted "{fragment}", got {problems}'


def main():
    expect('valid', [GOOD], None)
    expect('duplicate id', [GOOD, GOOD], 'duplicate id')
    expect('bad slug', [variant(id='Bad Id')], 'lowercase slug')
    expect('unknown category', [variant(category='nope')], 'unknown category')
    expect('customizable without customises', [variant(customises=[])], 'match customises')
    expect('customises without customizable',
           [variant(customizable=False, options=[])], 'match customises')
    expect('customizable without options', [variant(options=[])], 'match options')
    expect('invalid dimension', [variant(customises=['fonte'])], 'invalid customises')
    expect('repeated dimension', [variant(customises=['texto', 'texto'])], 'invalid customises')
    expect('missing photo file', [variant(photos=['img/typo.JPG'])], 'photo not found')
    expect('no photos', [variant(photos=[])], 'at least one photo')
    expect('empty english title', [variant(title={'pt': 'Bola', 'en': ' '})], 'title.en is empty')
    print('check-catalogue-test: OK')


if __name__ == '__main__':
    main()
