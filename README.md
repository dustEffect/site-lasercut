# site-lasercut

[![AI Ready](https://img.shields.io/badge/AI--Ready-yes-brightgreen?style=flat)](https://github.com/johnpapa/ai-ready)

Static single-page site showcasing hand-made laser-cutting pieces. Orders via
Instagram [@silviadalmeida28](https://instagram.com/silviadalmeida28).
Published on GitHub Pages. Every push to `main` runs `.github/workflows/ci.yml`:
`scripts/build.sh` inlines the CSS and concatenates the four JS files into
`dist/js/app.js`, and the workflow deploys `dist/`.

## Admin backoffice

Product changes go through Decap CMS at
[`/admin`](https://dusteffect.github.io/site-lasercut/admin/)
(sources in `admin/`): create, edit and delete products over
`content/products.json`; saving commits to the repo and CI redeploys.
The GitHub backend uses the OAuth PKCE flow, so no client secret is
needed — the client id lives in `admin/config.yml` as `backend.app_id`.

### One-off GitHub OAuth App registration

1. GitHub → **Settings** → **Developer settings** → **OAuth Apps** →
   **New OAuth App**.
2. Fill in:
   - **Application name:** e.g. `site-lasercut admin`.
   - **Homepage URL:** `https://dusteffect.github.io/site-lasercut/`.
   - **Authorization callback URL:**
     `https://dusteffect.github.io/site-lasercut/admin/` — Decap sends
     `redirect_uri` as the admin page's own URL, so it must match exactly
     (trailing slash included).
3. Copy the **Client ID** into `admin/config.yml` → `backend.app_id`
   (no client secret required for the PKCE flow).
4. Any GitHub account can start the login, but saving is restricted to
   repo collaborators: the commit API rejects users without write access
   to the repo.

To try the admin locally: run `npx decap-server` in the repo root (the
proxy listens on port 8081), add `local_backend: true` under `backend:`
in `admin/config.yml`, serve the site with any static server, then open
that server's `/admin/`.

## Contributing

Work is managed by tickets in `.scratch/lasercut-site/issues/` — read the
ticket, confirm its blockers are `done`, and update the `**Status:**` as you
work. Full conventions in [`AGENTS.md`](./AGENTS.md).