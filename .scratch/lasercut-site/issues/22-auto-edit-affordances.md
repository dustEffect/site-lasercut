# 22: Edit affordances appear automatically from the CMS session

**What to build:** the gallery's owner controls (the per-card pencils and
"+ Nova peça") stop requiring the manual `?edit=1` query string and appear
automatically whenever the browser holds a Sveltia CMS session: signing in
at `/admin` writes the account under the localStorage key
`sveltia-cms.user` (sign-out deletes it), and the site shares that origin,
so `js/main.js` can check it before rendering the gallery. The check
mirrors Sveltia's own validity rule (a JSON object with a string
`backendName`) and also accepts the legacy Decap keys Sveltia migrates
from; the token value inside is never read. `?edit=1` remains as a manual
fallback.

**Blocked by:** 17 (the affordances and their gate already exist).

**Status:** done

- [x] with a session under any of `sveltia-cms.user`, `decap-cms-user`, `netlify-cms-user` (object with a string `backendName`) in localStorage, every card shows the pencil and "+ Nova peça" is visible, with no query string
- [x] without a session nothing changes: no pencil, no "+ Nova peça", no console errors
- [x] a malformed value under those keys (invalid JSON or wrong shape) is ignored without breaking the page
- [x] `?edit=1` still works as a fallback
- [x] `node --check js/*.js` clean
- [x] the pencil is visible over any photo without hovering: solid dark chip + near-white glyph, no opacity dimming (owner-only control; visibility over stealth)
- [x] clicking the pencil opens the editor scrolled to the clicked product's list item, not the top of the catalogue; "+ Nova peça" opens it without a stale jump

## Notes

- Key verified in the pinned bundle `@sveltia/cms@5.11.0` (`admin/index.html`): sign-in writes `sveltia-cms.user`, sign-out deletes it plus `decap-cms-user`/`netlify-cms-user`; Sveltia's own reader accepts any of the three holding an object with a string `backendName`. Internal storage format, not a public API — re-verify on a Sveltia version bump (the upgrade procedure in `admin/index.html` already requires an SRI recompute).
- Detection is a UX hint, not a security boundary: anyone can set the key themselves; the admin page still enforces the token sign-in, and the pencil is a plain link.
- No live update: signing in at `/admin` in another tab reveals the pencils after a reload (a `storage`-event listener was skipped as out of scope).
- Cache trap (same ticket): browsers heuristically cache `admin/index.html` (no cache-control headers on some hosts); a stale copy lacks the `deeplink.js` tag and the editor opened at the top of the catalogue (the first product). The deep link now carries a per-click `?v=<now>` buster (`adminEntryUrl()` in `js/main.js`), so the current HTML always loads.
- Pencil focus (same ticket): the id rides in localStorage (`lasercut-cms-focus-id`) because the single-entry route has no per-product segment; `admin/deeplink.js` polls the rendered list — scoping to the first `.item-list`, since nested `options` lists render their own `.item-wrapper`s — and scrolls the target item into view, expanding it first if collapsed. Verified live: pencil click → editor at the clicked item (item 8 and 9 of 9, both expanded-state cases), key consumed once.
- Contrast fix (same ticket): `.card-edit` is now always visible — solid dark chip `rgba(10, 10, 10, 0.85)`, `--fg` glyph, no opacity dimming. The old design (muted color, no background, opacity 0.25 until hover) vanished over photos; fine for customer-facing stealth, wrong for an owner-only control.