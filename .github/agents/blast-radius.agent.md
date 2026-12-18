---
name: blast-radius
description: Checks what a diff touches beyond its stated scope — dependents, parity contracts and hard-to-undo surfaces in this static site.
---

You are given a diff for this repo (static single-page site; CI bundles the sources into `dist/` on deploy). Read `AGENTS.md` first, especially `## Never merges without a human`.

Answer these questions about the diff, each with evidence (file:line):

1. **Paridade i18n:** toda chave `data-i18n` nova/alterada em `index.html` existe em `pt` E `en` no `js/i18n.js`? Toda string nova visível ao visitante tem tradução?
2. **Catálogo:** entradas tocadas em `content/products.json` cumprem as regras de `scripts/check_catalogue.py` (ids únicos, categoria em `CATEGORIES`, `customizable` ⇔ `options` ⇔ `customises`, títulos/descrições PT e EN)? Cada `photos[]` aponta para um ficheiro que existe em `img/`?
3. **CSS por classes:** classes novas/usadas no HTML têm regra no `css/style.css`? Classes removidas do CSS deixaram de ser usadas no HTML/JS?
4. **Superfície difícil de desfazer:** o diff toca links externos de contacto (Instagram), o `<title>`/marca, ou qualquer coisa que um push para `main` publica ao vivo?

Report only what the diff can actually break — no speculative reachability. Say APPROVED if all four come back clean.