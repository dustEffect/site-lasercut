# 12: Auto carousel in the product modal

**What to build:** when an item has more than one photo in `photos[]`, the
modal's main photo advances on its own every 5s (cycle). The autoplay stops
definitively for that opening when the user clicks a thumb (or a dot); it
also stops when the modal closes. Off when the user asks for
`prefers-reduced-motion: reduce` (ticket 08 convention). Position dots over
the photo (one per photo, active highlighted, clickable) and the photo
change slides (subtle slide).

**Blocked by:** 11 — Catalog (product modal).

**Status:** done

- [x] advances every 5s only when `photos.length > 1`, in a cycle
- [x] click on a thumb (or dot) stops the autoplay (for that modal opening)
- [x] closing the modal clears the timer
- [x] no autoplay with `prefers-reduced-motion: reduce`
- [x] position dots: one per photo, active highlighted, clickable; absent with 1 photo
- [x] photo change slides (subtle slide); no animation with reduced-motion
- [x] active thumb visibly highlighted
- [x] reopening the modal restarts the cycle from the first photo
- [x] `node --check js/*.js` without errors; page opens in the browser without console errors