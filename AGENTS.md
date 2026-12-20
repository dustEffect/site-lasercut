# AGENTS.md — site-lasercut

Static single-page site (pure HTML/CSS/JS sources; CI bundles CSS + JS into
`dist/` on deploy) showcasing hand-made
laser-cutting pieces. Dark premium aesthetic — reference: fountainheadny.com
(wide-tracked uppercase, thin outline buttons). Bilingual PT (default)/EN.
Orders via Instagram @silviadalmeida28. Published on GitHub Pages: every push
 to `main` runs `.github/workflows/ci.yml`, which builds `dist/` with
 `scripts/build.sh` (CSS inlined, four JS files concatenated into `js/app.js`)
 and deploys it.

## Domain (slowcut.pt)

The site is live at https://slowcut.pt — apex only; www intentionally has no
record (GitHub's "www improperly configured" warning is expected). The custom
domain lives in repo Settings → Pages (server-side); no CNAME file in the repo.

DNS: Cloudflare (Free), A records → GitHub Pages IPs, all DNS only (grey
cloud) — proxying breaks GitHub's Let's Encrypt certificate (it would need
Full (strict) + an origin certificate). Enforce HTTPS is on; GitHub renews
the certificate itself. Registrar: Amen.

Verify public DNS via DoH (https://dns.google/resolve?name=slowcut.pt&type=A) —
local dig answers can be stale or intercepted (router DNS).

## Ticket system

Work lives in `.scratch/lasercut-site/issues/` — one file per ticket,
numbered in dependency order. Before working, read the ticket you are about
to tackle and confirm all of its "Blocked by" are `done`; that is the
frontier.

The `**Status:**` line in each file's header is the source of truth, with
this state machine — update it as you work:

`ready-for-agent` → `in-progress` → `done` (all acceptance criteria `[x]`).

New ticket: continue the numbering in dependency order and copy the structure
of an existing file.
Orchestration mode: `/skill:orchestrate` (no args = whole queue; a ticket
number = that ticket; free text = grill open decisions, draft tickets, then
orchestrate) drives the queue with parallel workers + a reviewer loop —
process in `.agents/skills/orchestrate/SKILL.md`.

## Maintenance matrix

| Change | Also update |
| --- | --- |
| New gallery item | Through `/admin` (Sveltia CMS, ticket 16) or directly in `content/products.json`: append an entry to the `products` array with a unique slug `id`; image in `img/`, title/description/options `{pt,en}` in the same entry, `customises` dimensions when customisable — all follow the "Catalogue conventions" section below |
| New static text | `data-i18n` key in `index.html` **and** the same key in `pt` and `en` in `js/i18n.js` — parity verifiable by grepping both sides |
| New image | `img/` resized with `sips --resampleHeightWidthMax 800` (long edge ≤800px, ≤250KB); hero-only exception: ≤1920px / ≤700KB — plus reference in `photos` of the entry in `content/products.json` (gallery) or the hero CSS (hero). Enforced in CI by `scripts/check_images.py` on every push (hero exemption read from the hero CSS reference) |
| New JS file | Add it to the concat order in `scripts/build.sh` **and** a `<script src>` in `index.html` — the build swaps the four tags for one `js/app.js`. `dist/` is a CI artifact: never edit it by hand |
| Worked ticket | `**Status:**` of the file in `.scratch/lasercut-site/issues/` + acceptance criteria `[x]` |

Quick check before committing: `node --check js/*.js`, `node scripts/check-i18n.js` (PT/EN key parity), `python3 scripts/check_catalogue.py` (catalogue rules + photo files exist; test: `scripts/check-catalogue-test.py`; CI runs both in the `check` job), open `index.html` in the browser with no console errors (the catalogue needs a local static server — e.g. `python3 -m http.server` — because the `fetch` of `content/products.json` fails under `file://`), and run `bash scripts/build.sh` to verify the bundle self-check passes.

## Catalogue conventions

The catalogue (`content/products.json`) splits each product's `options`
list into two concepts:

- **Customisation dimensions** — what the customer supplies. Three only:
  text (`texto`), image/logo (`imagem`), colour (`cor`). They live in each
  product's `customises` array (build-validated: unique, ⊆ the three, and
  `customizable` ⇔ non-empty); the modal renders them as neutral tags beside
  the customizable badge.
- **Product characteristics** — fixed per-product lists the customer
  chooses from: size, city, lighting, backing epoxy. Not customisation.

"Com ou sem X" is a modifier of a dimension or characteristic, never a
dimension of its own. Each product lists customisation dimensions first,
characteristics after, reusing the canonical PT/EN wordings verbatim:

| Kind | PT | EN |
| --- | --- | --- |
| text | Texto gravado à escolha | Engraved text of your choice |
| image/logo | Imagem ou logótipo gravado à escolha | Engraved image or logo of your choice |
| colour | Cor das letras em epoxy à escolha | Color of the epoxy letters to your choice |
| size | Disponível em vários tamanhos | Available in several sizes |
| city | Qualquer cidade do mundo — não só o Porto | Any city in the world — not just Porto |
| lighting | Com ou sem retroiluminação | With or without backlighting |
| backing epoxy | Com ou sem epoxy de fundo | With or without backing epoxy |
| modifier | `Com ou sem <X>` | `With or without <X>` |

Categories are a fixed list — `CATEGORIES` in `js/main.js`, mirrored by
the select in `admin/config.yml` (four: `lembrancas`, `casa-escritorio`,
`natal`, `pecas-unicas`). The build self-check enforces that every product
category exists in `CATEGORIES` and that `customizable: true` ⇔ `options`
non-empty.
## Done means

- All acceptance criteria of the worked ticket are `[x]` and its `**Status:**` is `done` (verifiable by grepping the files in `.scratch/lasercut-site/issues/`).
- The page opens in the browser without console errors (applicable from ticket 01, which creates `index.html`).

## Never merges without a human

A person has to have **read this diff** before it lands. Telling an agent "merge it when you're done" is approving a goal, not this change — so it does not count for anything on this list. Everywhere else it counts fine, which is the point of having a list.

No boundaries for now: agents may commit and push directly to default, no mandatory PR. Add lines here only when a real risk appears (e.g. credentials, domains, user data).

## Docs

No additional docs — not needed for a static single-page site; this file is the single source.