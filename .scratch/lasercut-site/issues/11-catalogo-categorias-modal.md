# 11: Catálogo — categorias, filtros e modal de produto

**What to build:** a galeria passa de lista plana a catálogo. Chips de filtro
por categoria (seleção única, default "Tudo", categorias sem itens ficam
escondidas); modal `<dialog>` partilhado ao clicar num cartão, com fotos
(`photos[]`, placeholder enquanto não há mais imagens), lista livre de opções
de customização PT/EN e CTA de Instagram com mensagem pré-preenchida
(`ig.me/m/silviadalmeida28?text=...`). Badge "Personalizável" nos cartões
customizáveis. Menção B2B (ofertas de empresa) na secção encomendar.

**Blocked by:** 04 — Galeria.

**Status:** done

- [x] Categorias por tipo (Porta-chaves · Mapas · Natal · Peças únicas) com chips de filtro de seleção única + "Tudo"
- [x] Categorias sem itens ficam escondidas nos chips
- [x] Modelo de dados: `category`, `photos[]`, `options[{pt,en}]`, `customizable` — adicionar artigo continua a exigir só editar o bloco de dados
- [x] Modal `<dialog>` abre por clique e por teclado (Enter/Espaço) no cartão: foto, opções, badge, CTA
- [x] CTA do modal abre o Instagram com mensagem pré-preenchida que inclui o nome do produto, no idioma ativo
- [x] Badge "Personalizável" nos cartões customizáveis; ausente nas Peças únicas
- [x] Menção B2B na secção encomendar (chave `data-i18n` em PT e EN)
- [x] Filtros e modal traduzem com o toggle PT/EN
- [x] `node --check js/*.js` sem erros; página abre no browser sem erros na consola