# 06: PT|EN toggle

**What to build:** the visitor can read the whole site in Portuguese or English. A small "PT|EN" button in the corner swaps all texts instantly without reload; the site is born in PT; the choice is stored between visits.

**Blocked by:** 02 — Hero, 03 — About, 04 — Gallery, 05 — Order/Contact (all texts must exist before translating).

**Status:** done

- [x] PT|EN button visible in all sections (corner, discreet)
- [x] JS dictionary with PT and EN for all site texts, including gallery items
- [x] instant swap without reload; PT is the default language
- [x] preference stored in localStorage and applied on the next visit
- [x] `<html lang>` updated with the active language