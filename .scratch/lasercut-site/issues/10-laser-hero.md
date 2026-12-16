# 10: Laser a gravar o rebordo do título do hero

**What to build:** o `<h1>` do hero passa a um SVG inline com o contorno real
de "SLOW CUT ATELIER" em Cormorant Garamond Medium (paths gerados offline,
tracking 0.35em no avanço dos glifos). Quando o hero é visto uma primeira
vez, o contorno desenha-se traço a traço (`stroke-dashoffset`), um círculo
âmbar com glow segue a ponta do traço e o fill aparece nos últimos 25%.
Entra também o acento âmbar/madeira (`--accent`) como token partilhado e a
Cormorant Garamond (Google Fonts, latin subset) nos títulos h1/h2.

**Decisões da grilling (2026-12-16):** dark + acento âmbar/cobre; variante A
(traçado real + ponta brilhante); Cormorant Garamond; trigger uma vez no load
do hero. Galeria, refinamento geral e separadores SVG ficam para tickets
futuros (âmbito "b").

**Blocked by:** 02 — Hero fullscreen (o título é o elemento trabalhado);
09 — Poeira Three.js (o padrão de IntersectionObserver + reduced-motion é reutilizado).

**Status:** done

- [x] Contorno do título desenhado traço a traço com ponta brilhante âmbar a seguir o traço
- [x] Cormorant Garamond aplicada aos h1/h2 (Google Fonts, latin subset); corpo continua Helvetica
- [x] Acento âmbar como token `--accent` partilhado (laser tip, números dos passos)
- [x] Animação dispara uma vez, quando o hero é visto; `prefers-reduced-motion` mostra o título direto
- [x] Sem JS o título aparece já desenhado e preenchido (progressive enhancement)
- [x] Título acessível: `aria-label` no h1, SVG `aria-hidden`; PT/EN inalterado (marca não se traduz)
- [x] `node --check js/*.js` e consola limpa no browser; parallax do hero e poeira continuam a funcionar
- [x] CHANGELOG atualizado em Unreleased
