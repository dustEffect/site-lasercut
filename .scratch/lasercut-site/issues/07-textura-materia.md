# 07: Camada gráfica 1 — textura e matéria

**What to build:** o fundo escuro do site ganha matéria. Um grain/noise subtil cobre todo o site (overlay SVG `feTurbulence` em data-URI, `pointer-events: none`, zero JS), e os separadores entre secções ganham gradientes ténues em tom de madeira. É só visual: nenhum comportamento ou texto muda.

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

- [ ] Grain visível mas subtil em fundo escuro — sem banding nem granulação agressiva
- [ ] Gradientes ténues nos separadores entre secções, coerentes com o tema dark premium
- [ ] Zero impacto em performance (overlay estático, sem JS, sem repaints em scroll)
- [ ] Legibilidade de todos os textos mantida em desktop e telemóvel
- [ ] CHANGELOG atualizado em Unreleased