# AGENTS.md — site-lasercut

Static single-page site (pure HTML/CSS/JS sources; CI bundles CSS + JS into
`dist/` on deploy) showcasing hand-made
laser-cutting pieces. Dark premium aesthetic — reference: fountainheadny.com
(wide-tracked uppercase, thin outline buttons). Bilingual PT (default)/EN.
Orders via Instagram @silviadalmeida28. Published on GitHub Pages: every push
 to `main` runs `.github/workflows/ci.yml`, which builds `dist/` with
 `scripts/build.sh` (CSS inlined, four JS files concatenated into `js/app.js`)
 and deploys it.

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
| New gallery item | Through `/admin` (Sveltia CMS, ticket 16) or directly in `content/products.json`: append an entry to the `products` array with a unique slug `id`; image in `img/`, title/description/options `{pt,en}` in the same entry |
| New static text | `data-i18n` key in `index.html` **and** the same key in `pt` and `en` in `js/i18n.js` — parity verifiable by grepping both sides |
| New image | `img/` resized with `sips --resampleHeightWidthMax 800` (long edge ≤800px, ≤250KB); hero-only exception: ≤1920px / ≤700KB — plus reference in `photos` of the entry in `content/products.json` (gallery) or the hero CSS (hero). Enforced in CI by `scripts/check_images.py` on every push (hero exemption read from the hero CSS reference) |
| New JS file | Add it to the concat order in `scripts/build.sh` **and** a `<script src>` in `index.html` — the build swaps the four tags for one `js/app.js`. `dist/` is a CI artifact: never edit it by hand |
| Worked ticket | `**Status:**` of the file in `.scratch/lasercut-site/issues/` + acceptance criteria `[x]` |

Quick check before committing: `node --check js/*.js`, open `index.html` in the browser with no console errors (the catalogue needs a local static server — e.g. `python3 -m http.server` — because the `fetch` of `content/products.json` fails under `file://`), and run `bash scripts/build.sh` to verify the bundle self-check passes.

## Done means

- All acceptance criteria of the worked ticket are `[x]` and its `**Status:**` is `done` (verifiable by grepping the files in `.scratch/lasercut-site/issues/`).
- The page opens in the browser without console errors (applicable from ticket 01, which creates `index.html`).

## Never merges without a human

A person has to have **read this diff** before it lands. Telling an agent "merge it when you're done" is approving a goal, not this change — so it does not count for anything on this list. Everywhere else it counts fine, which is the point of having a list.

No boundaries for now: agents may commit and push directly to default, no mandatory PR. Add lines here only when a real risk appears (e.g. credentials, domains, user data).

## Docs

No additional docs — not needed for a static single-page site; this file is the single source.