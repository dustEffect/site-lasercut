# 15: Migrate catalogue to content/products.json

**What to build:** the product catalogue stops being a hardcoded JS array
and becomes data the site fetches at runtime. Every product moves verbatim
(out of the gallery module's catalogue array) into a new JSON file at the
repo root under `content/products.json`, preserving the exact shape
(`category`, `customizable`, `photos[]`, `title {pt,en}`,
`description {pt,en}`, `options [{pt,en}]`). Each product also gains a
stable slug `id` field (e.g. `porta-chaves-icone`) — later tickets build
deep links to these entries, so ids must never change once published.
The gallery renders from the fetched JSON instead of the array; the page
looks and behaves identically. The build copies `content/` into `dist/`
so the deployed site fetches the same file. Fetch failure degrades
gracefully (empty gallery state, no console errors).

**Blocked by:** none — can start immediately.

**Status:** ready-for-agent

- [ ] `content/products.json` exists with every current product, same fields plus a unique slug `id`
- [ ] gallery module fetches and renders from the JSON; no hardcoded catalogue array remains
- [ ] page renders the gallery identically (filters, counts, modal, carousel) with no console errors
- [ ] `scripts/build.sh` copies `content/` into `dist/`; bundle self-check passes
- [ ] `node --check js/*.js` without errors
- [ ] maintenance matrix in AGENTS.md updated: new gallery item = edit `content/products.json`