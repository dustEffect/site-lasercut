# 14: "COMO É FEITO" full-bleed accordion filmstrip

**What to build:** the 4 steps become a full-bleed horizontal filmstrip
instead of the centred grid. Below 900px it is a swipeable carousel
(scroll-snap, next card peeking, scrollbar hidden). On desktop
(≥900px with a hover-capable pointer) it is an accordion: equal panels;
hovering one grows it to ~70% while the others collapse to thin strips
(`flex-grow: 7.5` vs `1`, 500ms). By default (no hover) panel 1 starts
expanded, as if hovered, with its overlay visible. The step text (number, title,
description) lives in an overlay on the photo and fades/slides in only
while the panel is expanded. Step 3 photo swapped for a cleaner crop
(the old file had bright edge bars that showed once panels expanded to
landscape). All motion off with `prefers-reduced-motion` (ticket 08
convention). CSS only — no HTML or JS change.

**Blocked by:** none — independent visual change.

**Status:** done

- [x] strip spans the viewport width (section's 1.5rem side padding cancelled)
- [x] mobile: horizontal swipe carousel with scroll-snap and hidden scrollbar
- [x] desktop: equal panels; hovered one grows to ~70%, others collapse to thin strips
- [x] default (no hover): panel 1 starts expanded with its overlay visible; hovering another panel takes over
- [x] text overlay (number/title/description) fades and slides in on hover; collapsed panels are photo-only
- [x] no horizontal scrollbar at rest or mid-transition
- [x] `prefers-reduced-motion: reduce`: no transitions on panels or overlay
- [x] step 3 image swapped (`img/bastidor-maos.jpg`, 639×800, ≤250KB)
- [x] `node --check js/*.js` without errors; page opens in the browser without console errors