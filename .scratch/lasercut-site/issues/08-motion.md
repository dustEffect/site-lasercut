# 08: Graphic layer 2 — motion

**What to build:** the site comes alive on scroll. Sections reveal with a subtle fade/slide when they enter the viewport (IntersectionObserver, fires once), the hero background does a slight parallax, and the buttons and gallery cards get livelier hover states. Everything respects `prefers-reduced-motion`.

**Blocked by:** None (can start immediately; shares only the hero with 07).

**Status:** done

- [x] section reveal uses only `transform`/`opacity` (no jank, no layout shift)
- [x] subtle hero parallax (≤30px displacement), via `requestAnimationFrame`
- [x] livelier hovers on outline buttons and gallery cards, coherent with the theme
- [x] `prefers-reduced-motion: reduce` turns off reveal, parallax and animated hovers
- [x] no console errors on desktop and mobile
- [x] CHANGELOG updated in Unreleased