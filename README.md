# site-lasercut

[![AI Ready](https://img.shields.io/badge/AI--Ready-yes-brightgreen?style=flat)](https://github.com/johnpapa/ai-ready)

Static single-page site showcasing hand-made laser-cutting pieces. Orders via
Instagram [@silviadalmeida28](https://instagram.com/silviadalmeida28).
Published on GitHub Pages. Every push to `main` runs `.github/workflows/ci.yml`:
`scripts/build.sh` inlines the CSS and concatenates the four JS files into
`dist/js/app.js`, and the workflow deploys `dist/`.

## Contributing

Work is managed by tickets in `.scratch/lasercut-site/issues/` — read the
ticket, confirm its blockers are `done`, and update the `**Status:**` as you
work. Full conventions in [`AGENTS.md`](./AGENTS.md).