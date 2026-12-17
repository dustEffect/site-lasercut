# 13: Arrow keys navigate the product modal photos

**What to build:** while the product modal is open and the item has more
than one photo, the Left and Right arrow keys step through the carousel
(cycle, wrapping both directions). The first press stops the autoplay for
that opening, same contract as clicking a thumb (ticket 12). Single-photo
items ignore the keys.

**Blocked by:** 12 — Auto carousel.

**Status:** done

- [x] ArrowRight advances to the next photo, ArrowLeft to the previous one, wrapping around
- [x] first press stops the autoplay (for that modal opening)
- [x] listener only lives while the modal is open (removed on close)
- [x] single-photo items unaffected
- [x] `node --check js/*.js` without errors; page opens in the browser without console errors