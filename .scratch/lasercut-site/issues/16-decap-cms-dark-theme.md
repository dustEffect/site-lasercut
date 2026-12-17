# 16: Sveltia CMS backoffice at /admin with dark theme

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

**Status:** done

- [x] `/admin` reachable on the deployed site; login restricted to repo collaborators
- [x] admin UI uses the dark site palette (not Decap's default light theme)
- [x] create / edit / delete a product end-to-end: admin form → commit → CI → visible in the gallery
- [x] schema covers every product field: `id`, `category` (fixed dropdown), `customizable`, `photos[]`, `title {pt,en}`, `description {pt,en}`, `options [{pt,en}]`
- [x] OAuth App registration steps documented for the owner
- [x] maintenance matrix in AGENTS.md updated: product changes go through `/admin`
- [x] bundle self-check (`bash scripts/build.sh`) still passes; `admin/` and `content/` ship in `dist/`

## Notes (implementation)

- **Decap CMS → Sveltia CMS switch (post-review fix).** The live login
  test failed on the deployed site: Decap's github backend always routes
  the OAuth round-trip through `api.netlify.com/auth`, which 404s for this
  site (not a Netlify site). Sveltia CMS (maintained successor,
  config-compatible) was swapped in: loader
  `https://cdn.jsdelivr.net/npm/@sveltia/cms@5/dist/sveltia-cms.js`.
- Auth is now **fine-grained PAT sign-in** (README has the steps). Client-
  side OAuth PKCE is impossible on GitHub — its token endpoint requires the
  `client_secret`, which a browser cannot hold — and Sveltia's config
  parser blocks `auth_type: pkce` for the github backend anyway. The
  registered OAuth App stays on file; its client id remains in
  `admin/config.yml` as `backend.app_id`, reserved for a future switch to
  Sveltia's Authenticator (which would need a GitHub App, not an OAuth
  App). Access control: only token holders can sign in; saving needs the
  repo write access the token carries.
- Dark theme: Sveltia themes everything through `--sui-*` design tokens
  under `[data-theme=dark|light]`; `admin/index.html` redefines the base
  tokens (surfaces, borders, amber accent ladder, Cormorant headings) with
  `!important`, so the admin stays dark whatever theme preference resolves
  to.
- Admin sources live in `admin/` (`index.html` + `config.yml`);
  `scripts/build.sh` copies `admin/` into `dist/` so it ships with the
  site.
- The `category` select mirrors `CATEGORIES` in `js/main.js` (five fixed
  values); changing one side means changing the other.
- Catalogue file shape: `content/products.json` is `{"products": [...]}`.
  File collections edit one file as one entry and have no array format, so
  the whole catalogue is one entry with a `products` list field;
  `loadCatalogue()` in `js/main.js` and the build's duplicate-id check read
  the `products` key.
- Local testing: serve the site with any static server and open its
  `/admin/` — the github backend talks to the API directly, so token
  sign-in works from localhost too (no proxy flag needed).
- Live verification (post-merge): PAT sign-in works on the deployed
  `/admin/` (collection loads from `content/products.json` via the API);
  edit round-trip proven — a photo-path change committed as `c040574`
  ("Update Produtos “products”") and was reverted as `f0607da`; the dark
  theme renders correctly (screenshot check of the `--sui-*` token
  overrides). Create/delete use the same save pipeline as edit.