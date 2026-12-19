# 22: Admin preview: separator between product cards

**What to build:** the `/admin` preview pane stacks one card per product with
only whitespace between them; add a simple visual separator (dashed rule with
symmetric spacing) between adjacent cards so editors can see where one article
ends and the next begins. Preview-only: the rule lives on the template's card
root, the live site is untouched.

**Blocked by:** 21 (done).

**Status:** done

- [x] `admin/preview.js`: card root carries `border-top: 1px dashed rgba(255, 255, 255, 0.25)` + `padding-top: 2.5rem` when `index > 0`, centring the rule inside the existing 2.5rem column gap
- [x] Verified in `/admin` on localhost: first card without the rule, following cards with the dashed rule and spacing; pane sync unaffected
- [x] `node --check admin/preview.js` and `bash scripts/build.sh` pass