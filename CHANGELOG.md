# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/),
and this project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Changed

- Instagram de encomendas: @dusteffect8080 → @silviadalmeida28 (CTA, footer, meta, docs).
- Poeira do hero (ticket 09): partículas passam de quadrados sólidos a pontos circulares suaves (`CanvasTexture` com gradiente radial, gerado em runtime).

### Added

- Camada gráfica 4 — laser a gravar o título do hero (ticket 10): `<h1>` passa a SVG inline com o contorno real de "SLOW CUT ATELIER" em Cormorant Garamond Medium (paths gerados offline, `js/laser.js`); contorno desenha-se traço a traço com ponta âmbar com glow a seguir o traço (`getPointAtLength`) e fill a ganhar força a partir de 45% da animação (5.6s, velocidade linear); dispara uma vez quando o hero é visto, desligado com `prefers-reduced-motion` e sem JS o título aparece já desenhado. Entra o token `--accent` (#c4905c) e a Cormorant Garamond (Google Fonts) nos h1/h2.

- Camada gráfica 3 — poeira Three.js no hero (ticket 09): campo de `THREE.Points` (~4k partículas, ~1k abaixo de 768px) com drift lento em tom quente `rgb(220,200,170)`; canvas `.hero-dust` criado dinamicamente dentro do hero (`pointer-events: none`, z-index entre o background e o conteúdo). Three.js r160 pinado via ES module com `import()` dinâmico lazy (só quando o hero é visto); desligado com `prefers-reduced-motion`, sem WebGL o hero fica inalterado, `devicePixelRatio` capped em 2 e o render loop pausa fora do viewport ou com a página escondida.
- Camada gráfica 2 — movimento (ticket 08): reveal das secções via IntersectionObserver (fade/slide subtil, uma vez só), parallax ligeiro do conteúdo do hero (≤30px, requestAnimationFrame) e hovers mais vivos nos `.btn` e `.gallery-item`; tudo desligado com `prefers-reduced-motion: reduce`.
- Secção "COMO É FEITO" entre Sobre e Galeria: o ofício em 4 passos numerados (grelha 4→2→1 colunas), textos PT/EN nas chaves `comoFeito.*` de `js/i18n.js`.
- Auditoria AI-ready: matriz de manutenção no `AGENTS.md`, reviewer `blast-radius`, skill `shipping-a-change`, workflow CI (syntax JS + HTML well-formed).
- Camada gráfica 1 (textura e matéria): overlay de grain SVG `feTurbulence` em `body::before` (fixo, `pointer-events: none`, opacidade 0.04) e separadores das secções com linha e brilho radial em tom de madeira.

## [0.1.0] - 2026-12-16

### Added

- Primeira versão pública em GitHub Pages: https://dusteffect.github.io/site-lasercut/
- Marca **SLOW CUT ATELIER** com verso "A recordação aquece quando alguém a toca com carinho."
- Hero de ecrã-cheio com foto real, secção Sobre (3 parágrafos), galeria de 7 produtos conduzida pelo bloco `GALLERY_ITEMS`, CTA de encomendas via Instagram @dusteffect8080.
- Toggle PT|EN com dicionário em `js/i18n.js`, troca sem reload e preferência em localStorage.
- Sistema de tickets em `.scratch/lasercut-site/issues/` (01–06, todos `done`).