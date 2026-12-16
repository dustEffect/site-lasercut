# 08: Camada gráfica 2 — movimento

**What to build:** o site ganha vida ao scroll. As secções revelam com fade/slide subtil quando entram no viewport (IntersectionObserver, dispara uma vez só), o fundo do hero faz parallax ligeiro, e os botões e cards da galeria têm hover states mais vivos. Tudo respeita `prefers-reduced-motion`.

**Blocked by:** None (can start immediately; partilha apenas o hero com a 07).

**Status:** ready-for-agent

- [ ] Reveal das secções usa apenas `transform`/`opacity` (sem jank, sem layout shift)
- [ ] Parallax do hero subtil (≤30px de deslocamento), via `requestAnimationFrame`
- [ ] Hovers nos botões de contorno e cards da galeria mais vivos, coerentes com o tema
- [ ] `prefers-reduced-motion: reduce` desliga reveal, parallax e hovers animados
- [ ] Sem erros na consola em desktop e telemóvel
- [ ] CHANGELOG atualizado em Unreleased