# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/),
and this project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Changed

- Second audit fixes: a global `[hidden] { display: none !important }` rule, so the product modal no longer shows the "Personalizável" badge on non-customisable pieces (`.badge-customizable`'s `inline-block` was overriding `hidden`); the "como é feito" accordion now needs a hover pointer (`@media (hover: hover) and (min-width: 900px)`), so touch tablets ≥900px keep the swipe carousel instead of hiding the text of steps 2–4; new `scripts/check-i18n.js` (PT/EN key parity, run in CI); the CI `check` job also runs `scripts/build.sh` (bundle guards); the shipping skill and blast-radius agent now match the 800px/250KB image budget and the `content/products.json` catalogue.
- Audit fixes: the catalogue rules moved out of `build.sh` into `scripts/check_catalogue.py` (+ `check-catalogue-test.py`), now also run by the CI `check` job so a bad CMS save fails before deploy, and extended to require existing photo files and filled PT/EN titles/descriptions; the admin loads Sveltia pinned to 5.11.0 with an SRI hash; the gallery's pencils and "+ Nova peça" link only show with `?edit=1`; the "como é feito" photos now get their EN alt text (`data-i18n-alt` was never applied); three.js is requested after the window `load` event instead of as soon as the hero is seen; redundant font `cp` dropped from the build.
- "COMO É FEITO" as a full-bleed accordion filmstrip (ticket 14): steps span the viewport width — swipeable scroll-snap carousel on mobile; on desktop (hover pointer) panels are equal and the hovered one grows to ~70% while the others collapse to thin strips (flex-grow 7.5:1, 500ms), with the step text as an overlay that fades/slides in on hover. flexes to the hovered panel; by default panel 1 starts expanded (as if hovered) until the pointer enters the strip. Step 3 photo swapped for a cleaner crop (the old file had bright edge bars that showed once panels expanded); overlay numbers at 2.2rem/700 for legibility over photos. All motion off with `prefers-reduced-motion`.

- Orders Instagram: @dusteffect8080 → @silviadalmeida28 (CTA, footer, meta, docs).
- Hero dust (ticket 09): particles go from solid squares to soft circular points (`CanvasTexture` with radial gradient, generated at runtime).
- Catalogue normalised (ticket 19): categories merge from five to four by browsing intent — `lembrancas` (keychains + magnets), `casa-escritorio` (maps + plaques + bookends), `natal`, `pecas-unicas`; product options now separate customisation dimensions (text, image, colour — what the customer supplies) from fixed product characteristics (size, city, lighting, backing epoxy), with canonical PT/EN wordings in AGENTS.md. Build self-check gains two guards: category membership in CATEGORIES and `customizable` ⇔ non-empty options.

### Added

- Admin preview renders products as site popups (ticket 21): a Sveltia custom preview template (`admin/preview.js`) draws the catalogue entry in the `/admin` preview pane as one card per product replicating the product modal — photo with dots, thumb strip (click-to-switch, no autoplay), title, description, "Personalizável" badge, dimension tags, options list and an inert ENCOMENDAR CTA — styled with the site's real CSS, PT only. `data-key-path` links each field group to its card (native scroll-sync / click-to-highlight). The build now ships `css/` into `dist/` so `../css/style.css` resolves on GitHub Pages.
- Customisation dimension tags in the product modal (ticket 20): customisable products carry a `customises` array (texto/imagem/cor — build-validated: unique, subset of the three, and `customizable` ⇔ non-empty); the modal shows them as neutral-light chips beside the amber "Personalizável" badge, gallery cards unchanged. CMS gains a multi-select for the field; AGENTS.md conventions updated.
- Edit affordances in the gallery (ticket 17): each card gets a discreet pencil (hover/focus-revealed) that opens the Sveltia backoffice entry for the catalogue, and a low-key "+ New piece" link under the gallery title — both point to the same deep link `admin/#/collections/products/entries/products` (the whole catalogue is one entry, so it is both the edit and the create form). The pencil stops click/keydown propagation so the card's modal behaviour and keyboard access are untouched; visitors without the sign-in token land on the token prompt and cannot write.
- Sveltia CMS backoffice at `/admin` (ticket 16): create, edit and delete products through a dark-themed UI (the `--sui-*` design tokens redefined with the site palette from `css/style.css`), editing the single catalogue `content/products.json` — wrapped as `{"products": [...]}` because file collections edit one file as one entry (`loadCatalogue()` in `js/main.js` and the build's duplicate-id check read the `products` key). Sign-in with a fine-grained GitHub PAT (client-side OAuth PKCE is impossible on GitHub: its token endpoint requires the client secret); steps in the README, client id kept in `admin/config.yml` for a future Authenticator switch. `admin/` ships in `dist/` via `scripts/build.sh`.
- Self-hosted Cormorant Garamond 500 (`fonts/cormorant-garamond-500-latin.woff2`, latin subset, ~23KB) with local `@font-face`: the render-blocking Google Fonts stylesheet and its two preconnects are gone; only h2 titles use the font (the hero title is inline SVG paths).
- Bundle + CI deploy: `scripts/build.sh` inlines the CSS and concatenates the four JS files into `dist/js/app.js` (guarded: every `js/*.js` must be in the bundle list); the `build-deploy` job in `.github/workflows/ci.yml` publishes `dist/` to GitHub Pages — site source switched to Actions. First load drops from five text requests to two; three.js stays lazy on the CDN.
- Favicon: the amber laser-cut "S" mark as `img/favicon.svg` + 32px/180px PNG fallbacks, linked from the head — the `/favicon.ico` 404 is gone and iPhone home screens get the icon.
- Backstage photo per step in "COMO É FEITO" (GitHub issue #1): measuring, laser cutting, sanding and assembled pieces (`img/bastidor-*.jpg`, ≤800px), bilingual `alt` via new `comoFeito.sNalt` i18n keys and a `data-i18n-alt` hook in `applyLanguage`.

- Graphic layer 4 — laser engraving the hero title (ticket 10): `<h1>` becomes an inline SVG with the real outline of "SLOW CUT ATELIER" in Cormorant Garamond Medium (paths generated offline, `js/laser.js`); the outline draws stroke by stroke with an amber glow tip following the stroke (`getPointAtLength`) and the fill ramps in from 45% of the animation (5.6s, linear speed); fires once when the hero is seen, off with `prefers-reduced-motion`, and without JS the title appears already drawn. Adds the `--accent` token (#c4905c) and Cormorant Garamond (Google Fonts) on h1/h2.
- Graphic layer 3 — Three.js dust in the hero (ticket 09): `THREE.Points` field (~4k particles, ~1k below 768px) with slow drift in a warm tone `rgb(220,200,170)`; `.hero-dust` canvas created dynamically inside the hero (`pointer-events: none`, z-index between background and content). Three.js r160 pinned via ES module with lazy dynamic `import()` (only when the hero is seen); off with `prefers-reduced-motion`, without WebGL the hero stays unchanged, `devicePixelRatio` capped at 2 and the render loop pauses outside the viewport or with the page hidden.
- Graphic layer 2 — motion (ticket 08): section reveal via IntersectionObserver (subtle fade/slide, once only), slight parallax of the hero content (≤30px, requestAnimationFrame) and livelier hovers on `.btn` and `.gallery-item`; all off with `prefers-reduced-motion: reduce`.
- "COMO É FEITO" section between About and Gallery: the craft in 4 numbered steps (grid 4→2→1 columns), PT/EN texts in the `comoFeito.*` keys of `js/i18n.js`.
- AI-ready audit: maintenance matrix in `AGENTS.md`, `blast-radius` reviewer, `shipping-a-change` skill, CI workflow (JS syntax + HTML well-formed).
- Graphic layer 1 (texture and matter): SVG `feTurbulence` grain overlay on `body::before` (fixed, `pointer-events: none`, opacity 0.04) and section separators with a line and radial glow in wood tone.

## [0.1.0] - 2026-12-16

### Added

- First public version on GitHub Pages: https://dusteffect.github.io/site-lasercut/
- **SLOW CUT ATELIER** brand with the back "A recordação aquece quando alguém a toca com carinho."
- Full-screen hero with a real photo, About section (3 paragraphs), gallery of 7 products driven by the `GALLERY_ITEMS` block, orders CTA via Instagram @dusteffect8080.
- PT|EN toggle with a dictionary in `js/i18n.js`, switch without reload, preference in localStorage.
- Ticket system in `.scratch/lasercut-site/issues/` (01–06, all `done`).