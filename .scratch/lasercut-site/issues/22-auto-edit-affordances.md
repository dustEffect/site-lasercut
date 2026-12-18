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

## Notes

- Key verified in the pinned bundle `@sveltia/cms@5.11.0` (`admin/index.html`): sign-in writes `sveltia-cms.user`, sign-out deletes it plus `decap-cms-user`/`netlify-cms-user`; Sveltia's own reader accepts any of the three holding an object with a string `backendName`. Internal storage format, not a public API — re-verify on a Sveltia version bump (the upgrade procedure in `admin/index.html` already requires an SRI recompute).
- Detection is a UX hint, not a security boundary: anyone can set the key themselves; the admin page still enforces the token sign-in, and the pencil is a plain link.
- No live update: signing in at `/admin` in another tab reveals the pencils after a reload (a `storage`-event listener was skipped as out of scope).
- Contrast fix (same ticket): `.card-edit` is now always visible — solid dark chip `rgba(10, 10, 10, 0.85)`, `--fg` glyph, no opacity dimming. The old design (muted color, no background, opacity 0.25 until hover) vanished over photos; fine for customer-facing stealth, wrong for an owner-only control.