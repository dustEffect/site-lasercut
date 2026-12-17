---
name: orchestrate
description: Drive the site-lasercut ticket queue as an orchestrator — batch workers, review loop, close-out.
disable-model-invocation: true
---

# Orchestrate the ticket queue

Every code change is delegated: the orchestrator reads files, runs git and
the subagent tools, and edits only ticket `.md` files.

## 1. Queue

- List `.scratch/lasercut-site/issues/*.md` in numeric order; pending =
  not `**Status:** done` and not all criteria `[x]`.
- The frontier: pending tickets whose "Blocked by" entries are all `done`.

## 2. Batching

- Frontier tickets that are independent and touch disjoint files run as
  parallel `worker` subagents, each in its own git worktree.
- Two batched tickets editing the same file: assign disjoint regions
  (e.g. one maintenance-matrix row each) in the worker's task text.
- Dependency or file overlap → sequential, numeric order.

## 3. Worker handoff

Each worker's task names only its ticket `.md` path, then instructs:

- Read and follow `/Users/ricardo.pinho/.pi/agent/skills/implement/SKILL.md`;
  where it says to use the `tdd` or `code-review` skill, read that skill's
  `SKILL.md` in the same directory and follow it (workers have no Skill tool).
- Set the ticket's `**Status:**` to `in-progress` at the start.
- Edit-tool discipline (two workers failed here): replacements go inside
  `{replace:{old_text,new_text}}`, never top-level; anchors go stale the
  moment a file changes — re-read immediately before editing, or write the
  complete file in one call when composing whole content.

The project's own quick checks and conventions apply — AGENTS.md reaches
every worker through inherited project context.

## 4. Review loop

- Worker done → `reviewer` subagent validates the `git diff` against
  **every** acceptance criterion of the ticket, criterion by criterion.
  The reviewer's task also names the ticket `.md` path.
- Rejection → feed the findings back to the same worker, same `/implement`
  flow; maximum 2 correction attempts.
- Third failure → note the blocker in the ticket `.md`, park the batch
  line, ask the human. A ticket whose criteria need a human step (e.g.
  OAuth registration) stays open until the human confirms that step —
  ask before close-out.

## 5. Close-out

On approval, in order:

1. Mark every criterion `[x]` and `**Status:** done` in the ticket `.md`.
2. One Conventional Commit per ticket, referencing the ticket number.
3. Merge the worktree into the main branch and push; CI builds and deploys.
4. Advance to the next batch. Done when the frontier is empty.