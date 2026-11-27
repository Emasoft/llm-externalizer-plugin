---
trdd-id: WYUHJV0C
title: Temp-then-rename writes other than the governor state may hit the Windows EPERM sharing violation
column: backburner
status: tasked
created: 2026-11-27T06:13:05+0100
updated: 2026-11-27T06:13:05+0100
current-owner: main-agent@llm-externalizer-plugin
created-by: main-agent@llm-externalizer-plugin
task-type: bugfix
min-approval-requirement: none
assignee: main-agent@llm-externalizer-plugin
mandate: true
mandated-by: none
approved: true
approval-judge: main-agent@llm-externalizer-plugin
approval-datetime: 2026-11-27T06:13:05+0100
---

# Temp-then-rename writes other than the governor state may hit the Windows EPERM sharing violation

## Approval log

- 2026-11-27T06:13:05+0100 — MANDATE issued by main-agent@llm-externalizer-plugin (min-approval-requirement: none). Pre-approved: issuer authority >= required approver. No approval request was sent.

## Notes

2026-11-27 main agent: 88d4e6b0 added renameReplacing for governor/state.ts only (TRDD-2VZ3JGDH). Other writes rename a temp file over a target: bench-lock.ts commitBenchLock, the benchmark check-specs and code-task saveCache, and classifiers/l2/report.ts writeAtomic. None was seen failing. Check whether any of them has a concurrent lockless reader on Windows before reusing renameReplacing.
