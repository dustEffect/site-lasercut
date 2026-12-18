---
name: shipping-a-change
description: What to update when you change the site — gallery items, static texts, images, tickets — and what "done" requires. Use before opening a pull request.
---

# Shipping a change

## Add a new gallery item
1. `img/` — add the photo, resized per the AGENTS.md maintenance matrix (long edge ≤800px, ≤250KB; CI enforces it with `scripts/check_images.py`)
2. `content/products.json` — append one entry to the `products` array: `{id, category, customizable, customises[], photos[], title:{pt,en}, description:{pt,en}, options:[{pt,en}]}` (rules in AGENTS.md "Catalogue conventions", enforced by `scripts/check_catalogue.py`) (or add it through `/admin`)
3. Verify — `python3 scripts/check_catalogue.py`, `node --check js/main.js`, open the site through a local server, count the grid items

## Add a new static text
1. `index.html` — add the element with a `data-i18n="secção.chave"` attribute and the PT default inside
2. `js/i18n.js` — add the same key under `pt` AND under `en`
3. Verify — `node scripts/check-i18n.js` (every `data-i18n` key exists in both `pt` and `en`)

## Work a ticket
1. Read `.scratch/lasercut-site/issues/<ticket>.md` and confirm its "Blocked by" tickets are `done`
2. Implement; check every acceptance criterion `[x]`
3. Set `**Status:**` to `done` in the ticket header

## When you change this, also change that
| Change | Also update |
|---|---|
| A gallery item's image | the file in `img/` referenced by its `photos` entry |
| A `data-i18n` key in `index.html` | the same key in `pt` and `en` in `js/i18n.js` |
| A ticket's work | its `**Status:**` line and acceptance criteria |
| Anything visible to visitors | `CHANGELOG.md` under Unreleased |
| A new JS file | the concat order in `scripts/build.sh` (the guard list there too) **and** a `<script src>` in `index.html` — the build swaps the tags for one `js/app.js`; `dist/` is a CI artifact, never edit it by hand |

## Done
- All acceptance criteria of the worked ticket are `[x]` and its `**Status:**` is `done` (grep-checkable in `.scratch/lasercut-site/issues/`).
- The page opens in a browser with no console errors.
- The bundle self-check passes: `bash scripts/build.sh` exits 0 (bundle parses, no stale references, every `js/*.js` covered by the guard).