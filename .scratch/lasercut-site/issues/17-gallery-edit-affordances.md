# 17: Edit affordances in the gallery

**What to build:** the gallery itself becomes the entry point to the
backoffice. Each product card gets a discreet pencil affordance that
appears on hover (subtle by default so visitors barely notice it); clicking
it opens the Decap editor deep-linked to that product's entry
(`/admin/#/collections/<collection>/entries/<id>`, using the stable slug
`id` from ticket 15). A separate low-key "+ New piece" control near the
gallery opens the Decap new-entry form. Not-authenticated visitors who
click land on the Decap login wall and cannot write; the owner goes from
browsing the gallery to editing a product in one click. Works with
keyboard access like the rest of the gallery (the card modal already does;
the pencil is a separate control, not nested inside the card's modal
trigger).

**Blocked by:** 16 (admin, collection name and deep-link format must exist).

**Status:** ready-for-agent

- [ ] each card shows a pencil affordance on hover that opens that product's Decap entry
- [ ] "+ New piece" control opens the Decap new-entry form
- [ ] affordances are subtle (low contrast, hover-revealed) and do not break the card's existing click-to-modal behaviour or keyboard access
- [ ] clicking while logged out reaches the Decap login wall, no broken state
- [ ] page opens in the browser without console errors; `node --check js/*.js` clean

## Notes (orchestrator — verified facts, override the Decap assumptions above)

- The CMS is **Sveltia** (ticket 16 rework). Deep-link format verified
  live on the deployed site: `admin/#/collections/products/entries/products`
  opens the entry editor directly (collection name `products`, entry name
  `products`).
- The catalogue is a **single entry** (file collection over
  `content/products.json`): every card's pencil and the "+ New piece"
  control point at that SAME entry URL. Per-product deep links do not
  exist; do not invent `entries/<id>` URLs.
- File collections cannot create entries via the UI (the "Create Entry"
  menu offers only Assets). Creation happens through the list widget's
  add-item button inside the catalogue entry — document this in the
  affordance's title/aria-label hint if useful.
- Logged-out visitors land on the Sveltia login screen at `admin/` —
  plain `<a href>` links are enough; no special handling needed.