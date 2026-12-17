# 07: Graphic layer 1 — texture and matter

**What to build:** the site's dark background gains matter. A subtle grain/noise covers the whole site (SVG `feTurbulence` overlay in data-URI, `pointer-events: none`, zero JS), and the separators between sections gain faint wood-tone gradients. Visual only: no behaviour or text changes.

**Blocked by:** None (can start immediately).

**Status:** done

- [x] grain visible but subtle on dark background — no banding nor aggressive granularity
- [x] faint gradients on the separators between sections, coherent with the dark premium theme
- [x] zero performance impact (static overlay, no JS, no repaints on scroll)
- [x] legibility of all texts kept on desktop and mobile
- [x] CHANGELOG updated in Unreleased