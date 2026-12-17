# 09: Graphic layer 3 — floating dust (Three.js)

**What to build:** behind the hero content, a dust field drifts slowly in the light — `THREE.Points` with ~4k particles on desktop and ~1k below 768px, slow random drift. The canvas sits behind the content with `pointer-events: none`. This is the layer that materialises the dustEffect "dust".

**Blocked by:** 08 — Motion (the hero parallax decides how the canvas relates to it).

**Status:** done

- [x] dust visible but subtle — density and speed coherent with the premium aesthetic, not a particle party
- [x] Three.js lazy-loaded from CDN with pinned version, only when the hero is seen — site LCP doesn't regress
- [x] ~1k particles below 768px; `devicePixelRatio` capped at 2
- [x] `prefers-reduced-motion: reduce` turns the canvas off (hero stays as is)
- [x] graceful static fallback if WebGL fails or is absent — no console errors
- [x] canvas doesn't interfere with ticket 08's parallax nor with clicks on the hero buttons
- [x] CHANGELOG updated in Unreleased