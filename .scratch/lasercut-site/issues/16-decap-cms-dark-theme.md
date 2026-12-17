# 16: Decap CMS at /admin with dark theme

**What to build:** a backoffice that lives on the site itself at `/admin`,
so the owner can create, edit and delete products through a UI — never by
hand-editing files. Decap CMS (file collection over `content/products.json`,
from ticket 15) with GitHub OAuth backend restricted to repo collaborators.
The admin UI is re-themed dark to match the site's premium aesthetic
(palette, typography, thin-outline buttons injected via `admin/index.html`
CSS overrides over Decap's custom properties). The collection schema
mirrors the product shape exactly: fixed `category` dropdown fed from the
config (categories are not editable), `customizable` toggle, `photos[]`
media widget pointing at the repo image folder, and bilingual
`title`/`description`/`options` fields. Saving in the admin commits to the
repo, CI redeploys, and the change appears in the gallery.

Human prerequisite (one-off, owner does it): register a GitHub OAuth App
and put its client id in the Decap config; the ticket documents the exact
steps and callback URL in its own notes or README section.

**Blocked by:** 15 (catalogue must already be `content/products.json`).

**Status:** in-progress

- [ ] `/admin` reachable on the deployed site; login restricted to repo collaborators
- [ ] admin UI uses the dark site palette (not Decap's default light theme)
- [ ] create / edit / delete a product end-to-end: admin form → commit → CI → visible in the gallery
- [ ] schema covers every product field: `id`, `category` (fixed dropdown), `customizable`, `photos[]`, `title {pt,en}`, `description {pt,en}`, `options [{pt,en}]`
- [ ] OAuth App registration steps documented for the owner
- [ ] maintenance matrix in AGENTS.md updated: product changes go through `/admin`
- [ ] bundle self-check (`bash scripts/build.sh`) still passes; `admin/` and `content/` ship in `dist/`

## Notes (implementation)

- Admin sources live in `admin/` (`index.html` with the dark theme CSS
  overrides, `config.yml`); `scripts/build.sh` now copies `admin/` into
  `dist/` so it ships with the site.
- Backend: GitHub OAuth PKCE flow — the token exchange sends `client_id`,
  `code`, `redirect_uri` and `code_verifier` only; **no client secret** is
  needed (or supported) for this flow. The client id is set in
  `admin/config.yml` as `backend.app_id` (Decap's key name for it):
  `Ov23liRp9QxQJlDDFRRY`.
- OAuth App registration (full steps in README.md, "Admin backoffice"):
  Settings → Developer settings → OAuth Apps → New OAuth App; Homepage URL
  `https://dusteffect.github.io/site-lasercut/`; Authorization callback URL
  `https://dusteffect.github.io/site-lasercut/admin/` — Decap hardcodes
  `redirect_uri` to the admin page's own URL, so the callback must match it
  exactly, trailing slash included.
- The `category` select mirrors `CATEGORIES` in `js/main.js` (five fixed
  values); changing one side means changing the other.
- Catalogue file shape: `content/products.json` is `{"products": [...]}`.
  Decap file collections edit one file as one entry and have no array
  format, so the whole catalogue is one entry with a `products` list
  field; `loadCatalogue()` in `js/main.js` and the build's duplicate-id
  check read the `products` key.
- Local testing without the OAuth round-trip: add `local_backend: true`
  under `backend:`; `npx decap-server` runs the local proxy (default port
  8081) while any static server serves the site — open the static server's
  `/admin/`.
- Criteria 1 and 3 are verified statically (the collection writes
  `content/products.json`, which the gallery already fetches); the live
  login + commit round-trip waits for the human OAuth step above.