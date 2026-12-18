# 19: Catalogue customisation convention and category merge

**What to build:** normalise the product data model in two moves. (1) Customisation model: each product's `options` list distinguishes customisation dimensions — what the customer supplies (text, image/logo, colour) — from product characteristics: fixed per-product lists the customer chooses from (size, city, lighting, backing epoxy). "Com ou sem X" is a modifier of a dimension, never a dimension of its own. Canonical PT/EN wordings live in AGENTS.md ("Catalogue conventions") and are reused verbatim; customisation dimensions come first in each product's options, characteristics after. (2) Categories merge from five to four by browsing intent: `lembrancas` (keychains + fridge magnets), `casa-escritorio` (maps + plaques + bookends), `natal`, `pecas-unicas`; the nine current products are re-categorised and `CATEGORIES` in js/main.js plus the admin select updated to match. The build self-check gains two guards: every product category exists in CATEGORIES, and `customizable: true` ⇔ `options` non-empty. The CMS options field gets a hint pointing at the convention. Out of scope: JS/modal/CMS structural changes, adding the not-yet-photographed bookend and magnet pieces, the Instagram order-message flow.

**Blocked by:** none — can start immediately.

**Status:** done

- [x] `content/products.json`: every product uses a new category id; options follow the canonical wordings (customisations first, characteristics after)
- [x] `js/main.js`: CATEGORIES holds the four merged categories with PT/EN labels
- [x] `admin/config.yml`: category select matches CATEGORIES; options field hint references the convention
- [x] `AGENTS.md`: "Catalogue conventions" section documents the model, canonical wordings and modifier rule; maintenance matrix references it
- [x] `scripts/build.sh`: self-check validates category membership and customizable ⇔ non-empty options
- [x] `node --check js/*.js` and `bash scripts/build.sh` pass; page renders with no console errors
- [x] CHANGELOG updated under Unreleased