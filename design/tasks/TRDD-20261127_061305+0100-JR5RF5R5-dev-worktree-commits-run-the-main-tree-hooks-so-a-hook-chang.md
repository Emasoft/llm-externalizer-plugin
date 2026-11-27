---
trdd-id: JR5RF5R5
title: Dev worktree commits run the main tree hooks so a hook change on dev is not active
column: backburner
status: tasked
created: 2026-11-27T06:13:05+0100
updated: 2026-11-27T06:13:05+0100
current-owner: main-agent@llm-externalizer-plugin
created-by: main-agent@llm-externalizer-plugin
task-type: infra
min-approval-requirement: none
assignee: main-agent@llm-externalizer-plugin
mandate: true
mandated-by: none
approved: true
approval-judge: main-agent@llm-externalizer-plugin
approval-datetime: 2026-11-27T06:13:05+0100
---

# Dev worktree commits run the main tree hooks so a hook change on dev is not active

## Approval log

- 2026-11-27T06:13:05+0100 — MANDATE issued by main-agent@llm-externalizer-plugin (min-approval-requirement: none). Pre-approved: issuer authority >= required approver. No approval request was sent.

## Notes

2026-11-27 main agent: core.hooksPath is an absolute path to the main checkout .githooks in the shared .git/config, and extensions.worktreeConfig is false, so commits in the dev worktree run the main checkout hooks (an old release branch). The gitleaks gate of TRDD-AVXXFSRR (c5599f8a) is therefore not active for dev commits. A relative .githooks is not safe: 8 agent worktrees under .claude/worktrees have no .githooks folder and would run no hooks, and several worktrees carry an older pre-commit. Measure extensions.worktreeConfig plus git config --worktree core.hooksPath before choosing. Derived from TRDD-AVXXFSRR.
