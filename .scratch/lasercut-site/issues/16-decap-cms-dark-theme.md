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

**Status:** ready-for-agent

- [ ] `/admin` reachable on the deployed site; login restricted to repo collaborators
- [ ] admin UI uses the dark site palette (not Decap's default light theme)
- [ ] create / edit / delete a product end-to-end: admin form → commit → CI → visible in the gallery
- [ ] schema covers every product field: `id`, `category` (fixed dropdown), `customizable`, `photos[]`, `title {pt,en}`, `description {pt,en}`, `options [{pt,en}]`
- [ ] OAuth App registration steps documented for the owner
- [ ] maintenance matrix in AGENTS.md updated: product changes go through `/admin`
- [ ] bundle self-check (`bash scripts/build.sh`) still passes; `admin/` and `content/` ship in `dist/`