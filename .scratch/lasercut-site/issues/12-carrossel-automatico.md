# 12: Carrossel automático no modal de produto

**What to build:** quando um artigo tem mais de uma foto em `photos[]`, a
foto principal do modal avança sozinha a cada 5s (ciclo). O autoplay pára
definitivamente nessa abertura quando o utilizador carrega num thumb (ou
num pontinho); pára também ao fechar o modal. Desligado quando o
utilizador pede `prefers-reduced-motion: reduce` (convenção do ticket 08).
Pontinhos de posição sobre a foto (um por foto, ativo destacado, clicáveis)
e a troca de foto desliza (slide subtil).

**Blocked by:** 11 — Catálogo (modal de produto).

**Status:** done

- [x] Avança a cada 5s apenas quando `photos.length > 1`, em ciclo
- [x] Clique num thumb (ou pontinho) pára o autoplay (para essa abertura do modal)
- [x] Fechar o modal limpa o timer
- [x] Sem autoplay com `prefers-reduced-motion: reduce`
- [x] Pontinhos de posição: um por foto, ativo destacado, clicáveis; ausentes com 1 foto
- [x] Troca de foto desliza (slide subtil); sem animação com reduced-motion
- [x] Thumb ativo visivelmente destacado
- [x] Reabrir o modal reinicia o ciclo a partir da primeira foto
- [x] `node --check js/*.js` sem erros; página abre no browser sem erros na consola