# 21: Admin preview renders products as site popups

**What to build:** the `/admin` preview pane shows each catalogue product as a card that replicates the site's product modal (photo with dots, thumb strip, title, description, "Personalizável" badge, dimension tags, options list, ENCOMENDAR CTA) styled with the site's real CSS, instead of Sveltia's default entry preview. PT only — the EN values ride along in the same fields and ship unchanged. Cards carry `data-key-path` (with the list index) so Sveltia's native scroll-sync and click-to-highlight link every field group to its card. Mechanism: a Sveltia custom preview template (`CMS.registerPreviewTemplate` + `CMS.registerPreviewStyle`) registered from a new `admin/preview.js`, loaded after the CDN bundle in `admin/index.html`. The build must ship `css/` into `dist/` so the preview resolves `../css/style.css` on GitHub Pages (the deploy currently inlines the CSS and keeps no `css/` directory).

**Blocked by:** 16 (done), 20 (done).

**Status:** in-progress

- [x] `admin/preview.js`: preview template — one modal-style card per product (PT labels mirroring `js/i18n.js`), static thumb strip with click-to-switch (no autoplay), inert CTA (no Instagram navigation from the admin), `data-key-path` per field group (`products.N.title`, `.description`, `.photos`, `.customisable`, `.customises`, `.options`), photo URLs resolved against the site root
- [x] `admin/index.html`: loads `preview.js` after the Sveltia CDN script
- [x] `scripts/build.sh`: ships `css/` into `dist/` (preview style resolves in production)
- [x] `node --check admin/preview.js` and `bash scripts/build.sh` pass
- [ ] Preview verified in `/admin` with real data: cards look like the site popup, editing a field scrolls/highlights its card, no console errors