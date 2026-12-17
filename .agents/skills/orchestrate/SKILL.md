---
name: orchestrate
description: Drive the site-lasercut ticket queue as an orchestrator — whole queue, one ticket number, or free text (grills open decisions, then drafts tickets).
disable-model-invocation: true
---

# Orchestrate the ticket queue

Every code change is delegated: the orchestrator reads files, runs git and
the subagent tools, and edits only ticket `.md` files.

## Modes

The invocation argument picks the scope:

- **No argument** — the whole queue: run §1–§5 over every pending frontier.
- **Ticket number** (e.g. `17`) — that ticket only: skip the queue scan,
  check its "Blocked by" entries are all `done` (otherwise stop and report
  what is missing), then run the cycle for it alone.
- **Free text** — first check: does the request leave any material decision
  open (scope, architecture, data model, UX)? If yes, run the grilling
  interview first — read
  `/Users/ricardo.pinho/.pi/agent/skills/grilling/SKILL.md` and follow its
  round format with ask_user_question until the decisions settle. Then draft
  the settled work into ticket `.md` file(s) in the queue (continue the
  numbering, structure of an existing ticket, `**Status:** ready-for-agent`),
  and orchestrate those. Fully-specified requests skip the interview and go
  straight to drafting.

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
  where it says to use the `tdd` or `code-review` skill, read
  `/Users/ricardo.pinho/.pi/agent/skills/tdd/SKILL.md` or
  `/Users/ricardo.pinho/.pi/agent/skills/code-review/SKILL.md` and follow it
  (workers have no Skill tool).
- Set the ticket's `**Status:**` to `in-progress` at the start.
- Edit-tool discipline (workers keep failing here): replacements go inside
  `{replace:{old_text,new_text}}`, never top-level; line anchors must be the
  full `LINE:HASH` string exactly as read prints it (e.g. `18:f44`) — a bare
  hash is invalid; anchors go stale the moment a file changes — re-read
  immediately before editing, or write the complete file in one call when
  composing whole content.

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