# 11: Catalog — categories, filters and product modal

**What to build:** the gallery goes from a flat list to a catalog. Filter chips
by category (single selection, default "Tudo", categories without items stay
hidden); a shared `<dialog>` modal per product opened by clicking a card, with
photos (`photos[]`, placeholder until there are more images), a free PT/EN
list of customisation options and an Instagram CTA with a pre-filled message
(`ig.me/m/silviadalmeida28?text=...`). "Personalizável" badge on customizable
cards. B2B mention (corporate gifts) in the order section.

**Blocked by:** 04 — Gallery.

**Status:** done

- [x] categories by type (Porta-chaves · Mapas · Natal · Peças únicas) with single-selection filter chips + "Tudo"
- [x] categories without items stay hidden in the chips
- [x] data model: `category`, `photos[]`, `options[{pt,en}]`, `customizable` — adding an item still requires editing only the data block
- [x] `<dialog>` modal opens by click and by keyboard (Enter/Space) on the card: photo, options, badge, CTA
- [x] modal CTA opens Instagram with a pre-filled message including the product name, in the active language
- [x] "Personalizável" badge on customizable cards; absent on Unique Pieces
- [x] B2B mention in the order section (`data-i18n` key in PT and EN)
- [x] filters and modal translate with the PT/EN toggle
- [x] `node --check js/*.js` without errors; page opens in the browser without console errors