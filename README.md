# site-lasercut

[![AI Ready](https://img.shields.io/badge/AI--Ready-yes-brightgreen?style=flat)](https://github.com/johnpapa/ai-ready)

Static single-page site showcasing hand-made laser-cutting pieces. Orders via
Instagram [@silviadalmeida28](https://instagram.com/silviadalmeida28).
Published on GitHub Pages at [slowcut.pt](https://slowcut.pt). Every push to `main` runs `.github/workflows/ci.yml`:
`scripts/build.sh` inlines the CSS and concatenates the four JS files into
`dist/js/app.js`, and the workflow deploys `dist/`.

## Admin backoffice

Product changes go through Sveltia CMS (the maintained successor to Decap
CMS, config-compatible) at
[`/admin`](https://dusteffect.github.io/site-lasercut/admin/)
(sources in `admin/`): create, edit and delete products over
`content/products.json`; saving commits to the repo and CI redeploys.
The catalogue is ONE entry — a `products` list inside that single file —
so adding a product means adding an item to the list (the list widget's
add button), not creating a new entry. Photos are plain files in `img/`
referenced by relative path: upload the file to the repo first (the admin
has no upload browser yet), then type its path into the product's `photos`
list. The gallery's pencil icons and the "+ Nova peça" link deep-link to that same
single entry; they are hidden from customers and show automatically when the
browser holds a CMS session (signing in at `/admin` writes `sveltia-cms.user`
in localStorage), or when the site is opened with `?edit=1` as a manual
fallback.
The admin page loads Sveltia from a pinned version with an integrity hash (see
`admin/index.html` for how to upgrade it).
The GitHub backend signs in with a fine-grained personal access token —
client-side OAuth PKCE is not possible on GitHub, because its token
endpoint requires the client secret.

### One-off sign-in: GitHub fine-grained token

1. GitHub → **Settings** → **Developer settings** → **Fine-grained tokens**
   → **Generate new token**.
2. **Resource owner:** `dustEffect`. **Repository access:** *Only select
   repositories* → `dustEffect/site-lasercut`.
3. **Permissions** → **Contents:** *Read and write*.
4. Generate, copy the token and paste it into Sveltia's **“Sign In with
   Token”** prompt at `/admin`. Only token holders can sign in; the token
   above carries the write access saving needs.

The registered OAuth App (Homepage
`https://dusteffect.github.io/site-lasercut/`, callback
`https://dusteffect.github.io/site-lasercut/admin/`) stays on file for a
future switch to Sveltia's Authenticator — which would need a GitHub App,
not an OAuth App. Its client id is already in `admin/config.yml` as
`backend.app_id`, reserved for that switch.

To try the admin locally: serve the site with any static server and open
its `/admin/` — the GitHub backend talks to the API directly, so sign-in
works the same (the token is kept in the browser).

## Contributing

Work is managed by tickets in `.scratch/lasercut-site/issues/` — read the
ticket, confirm its blockers are `done`, and update the `**Status:**` as you
work. Full conventions in [`AGENTS.md`](./AGENTS.md).