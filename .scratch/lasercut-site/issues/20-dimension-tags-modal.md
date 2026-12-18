# 20: Customisation dimension tags in the product modal

**What to build:** each customisable product gains a `customises` field — the array of customisation dimensions it supports (slugs `texto`, `imagem`, `cor`, canonical order), making the AGENTS.md convention real data. The product modal renders them as neutral-light chips (`badge-dimension`) on the same line as the amber "Personalizável" badge, in canonical order, labels from new i18n keys (`galeria.dimTexto/dimImagem/dimCor`). Gallery cards are unchanged — the badge stays as it is. The CMS gains a multi-select field for `customises`; the build self-check enforces: dimensions unique, ⊆ {texto, imagem, cor}, and `customizable` ⇔ `customises` non-empty (mirroring the options rule). The five customisable products are populated; the four others omit the field. AGENTS.md "Catalogue conventions" and the maintenance matrix updated; CHANGELOG noted.

**Blocked by:** 19 (done).

**Status:** done

- [x] `content/products.json`: the five customisable products carry `customises` (canonical order); the four others omit it
- [x] `index.html`: `#modal-dims` span beside `#modal-badge`
- [x] `js/main.js`: modal renders dimension tags in canonical order with i18n labels; gallery untouched
- [x] `js/i18n.js`: `galeria.dimTexto/dimImagem/dimCor` in pt and en
- [x] `css/style.css`: `.badge-dimension` neutral chip style
- [x] `admin/config.yml`: `customises` multi-select field (texto/imagem/cor)
- [x] `scripts/build.sh`: customises unique, ⊆ {texto,imagem,cor}, customizable ⇔ non-empty
- [x] `AGENTS.md` conventions + matrix updated; CHANGELOG updated
- [x] `node --check js/*.js` and `bash scripts/build.sh` pass; modal verified in the browser (tags render beside the badge, no console errors)

**Post-deploy (not an acceptance criterion):** verify the CMS multi-select renders in `/admin` (needs the PAT sign-in). Fallback if `multiple: true` is unsupported by Sveltia: boolean object or list-of-selects.

**Verified 2026-12-18:** the multi-select renders in `/admin` — options Texto/Imagem/Cor with per-product checks (icone keychain: Texto+Imagem checked, Cor unchecked); category select shows the four merged categories. No fallback needed.