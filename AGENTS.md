# AGENTS.md — site-lasercut

Site estático de página única (HTML/CSS/JS puro, sem build) que divulga
artigos feitos à mão com laser cutting. Estética dark premium — referência:
fountainheadny.com (maiúsculas espaçadas, botões de contorno fino). Bilingue
PT (default)/EN. Encomendas via Instagram @dusteffect8080. Publicado no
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

## Done means

- Todos os acceptance criteria do ticket trabalhado estão `[x]` e o seu `**Status:**` é `done` (verificável com grep nos ficheiros de `.scratch/lasercut-site/issues/`).
- A página abre no browser sem erros na consola (aplicável a partir do ticket 01, que cria o `index.html`).

## Never merges without a human

A person has to have **read this diff** before it lands. Telling an agent "merge it when you're done" is approving a goal, not this change — so it does not count for anything on this list. Everywhere else it counts fine, which is the point of having a list.

- Qualquer push para a branch default — é o que publica o site ao vivo no GitHub Pages.
- Alterações a links externos de contacto (Instagram/outros) — ligações publicadas não se desfazem com um revert do site.

## Docs

Sem docs adicionais — não são precisas para um site estático de página única; este ficheiro é a única fonte.