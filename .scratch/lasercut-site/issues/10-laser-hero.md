# 10: Laser engraving the hero title outline

**What to build:** the hero `<h1>` becomes an inline SVG with the real outline
of "SLOW CUT ATELIER" in Cormorant Garamond Medium (paths generated offline,
0.35em tracking on the glyph advance). When the hero is seen for the first
time, the outline draws stroke by stroke (`stroke-dashoffset`), an amber
glow circle follows the stroke tip and the fill appears in the last 25%.
The amber/wood accent (`--accent`) also enters as a shared token and the
Cormorant Garamond (Google Fonts, latin subset) on the h1/h2 titles.

**Grilling decisions (2026-12-16):** dark + amber/copper accent; variant A
(real stroke + glowing tip); Cormorant Garamond; trigger once on hero load.
Gallery, general refinement and SVG separators are left for future tickets
(scope "b").

**Blocked by:** 02 — Hero fullscreen (the title is the worked element);
09 — Three.js dust (the IntersectionObserver + reduced-motion pattern is reused).

**Status:** done

- [x] title outline drawn stroke by stroke with an amber glowing tip following the stroke
- [x] Cormorant Garamond applied to h1/h2 (Google Fonts, latin subset); body stays Helvetica
- [x] amber accent as shared `--accent` token (laser tip, step numbers)
- [x] animation fires once, when the hero is seen; `prefers-reduced-motion` shows the title straight away
- [x] without JS the title appears already drawn and filled (progressive enhancement)
- [x] accessible title: `aria-label` on the h1, SVG `aria-hidden`; PT/EN unchanged (the brand doesn't translate)
- [x] `node --check js/*.js` and clean console in the browser; hero parallax and dust keep working
- [x] CHANGELOG updated in Unreleased