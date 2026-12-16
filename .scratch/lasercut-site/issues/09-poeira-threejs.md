# 09: Camada gráfica 3 — poeira a flutuar (Three.js)

**What to build:** atrás do conteúdo do hero, um campo de poeira deriva lentamente na luz — `THREE.Points` com ~4k partículas em desktop e ~1k abaixo de 768px, drift lento e aleatório. O canvas fica por trás do conteúdo com `pointer-events: none`. É a camada que materializa o "dust" do dustEffect.

**Blocked by:** 08 — Movimento (o parallax do hero decide como o canvas se relaciona com ele).

**Status:** ready-for-agent

- [ ] Poeira visível mas subtil — densidade e velocidade coerentes com a estética premium, não com festa de partículas
- [ ] Three.js carregado lazy de CDN com versão pinada, apenas quando o hero é visto — LCP do site não regride
- [ ] ~1k partículas abaixo de 768px; `devicePixelRatio` capped em 2
- [ ] `prefers-reduced-motion: reduce` desliga o canvas (hero fica como está)
- [ ] Fallback estático graceful se WebGL falhar ou não existir — sem erros na consola
- [ ] Canvas não interfere com o parallax da 08 nem com os cliques nos botões do hero
- [ ] CHANGELOG atualizado em Unreleased