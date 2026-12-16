# AGENTS.md — site-lasercut

Site estático de página única (HTML/CSS/JS puro, sem build) que divulga
artigos feitos à mão com laser cutting. Estética dark premium — referência:
fountainheadny.com (maiúsculas espaçadas, botões de contorno fino). Bilingue
PT (default)/EN. Encomendas via Instagram @silviadalmeida28. Publicado no
GitHub Pages.

## Sistema de tickets

O trabalho vive em `.scratch/lasercut-site/issues/` — um ficheiro por ticket,
numerado em ordem de dependência. Antes de trabalhar, lê o ticket do que
ficas a fazer e confirma que todos os seus "Blocked by" estão `done`; esse é
o frontier.

A linha `**Status:**` no header de cada ficheiro é a fonte de verdade, com
esta máquina de estados — atualiza-a à medida que trabalhas:

`ready-for-agent` → `in-progress` → `done` (acceptance criteria todos `[x]`).

Ticket novo: continua a numeração em ordem de dependência e copia a estrutura
de um ficheiro existente.

## Maintenance matrix

| Alteração | Também atualizar |
|---|---|
| Item novo na galeria | Só `GALLERY_ITEMS` em `js/main.js` (imagem em `img/`, título/descrição `{pt,en}` no mesmo bloco) |
| Texto estático novo | Chave `data-i18n` em `index.html` **e** a mesma chave em `pt` e `en` no `js/i18n.js` — paridade verificável com grep dos dois lados |
| Imagem nova | `img/` redimensionada com `sips` (≤700KB) + referência em `GALLERY_ITEMS` ou no CSS do hero |
| Ticket trabalhado | `**Status:**` do ficheiro em `.scratch/lasercut-site/issues/` + acceptance criteria `[x]` |

Verificação rápida antes de commitar: `node --check js/*.js` e abrir `index.html` no browser sem erros na consola.

## Done means

- Todos os acceptance criteria do ticket trabalhado estão `[x]` e o seu `**Status:**` é `done` (verificável com grep nos ficheiros de `.scratch/lasercut-site/issues/`).
- A página abre no browser sem erros na consola (aplicável a partir do ticket 01, que cria o `index.html`).

## Never merges without a human

A person has to have **read this diff** before it lands. Telling an agent "merge it when you're done" is approving a goal, not this change — so it does not count for anything on this list. Everywhere else it counts fine, which is the point of having a list.

Nenhuma fronteira por agora: agentes podem committar e fazer push direto para a default, sem PR obrigatório. Adiciona linhas aqui só quando aparecer um risco real (ex.: credenciais, dominios, dados de utilizadores).

## Docs

Sem docs adicionais — não são precisas para um site estático de página única; este ficheiro é a única fonte.