# 18: CI check for image rules

**What to build:** the deploy workflow enforces the site's image budget so
admin uploads from a phone can never bloat the repo or slow the page. The
CI job fails when any image under the repo image folder exceeds the rules
from the maintenance matrix: long edge ≤ 800px or file size > 250KB
(hero-only images are exempt at ≤ 1920px / ≤ 700KB, identified by their
reference in the hero styles). The failure message lists every offending
file with its actual dimensions/size and the limit it broke, so the owner
knows exactly what to re-export. Check runs on every push (and on
workflow_dispatch for manual testing).

**Blocked by:** none — can start immediately (independent of 15–17).

**Status:** ready-for-agent

- [ ] CI fails with a clear per-file message when an image exceeds 800px long edge or 250KB
- [ ] hero image(s) exempt at the ≤ 1920px / ≤ 700KB rule
- [ ] passing today's `img/` folder leaves CI green
- [ ] rule documented in the maintenance matrix of AGENTS.md