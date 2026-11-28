---
trdd-id: B2GGSMB2
title: Print one note when a local fallback target is skipped as not ready
column: published
status: archived
created: 2026-11-18T16:41:58+0100
updated: 2026-11-28T20:34:30+0100
current-owner: main-agent@llm-externalizer-plugin
created-by: main-agent@llm-externalizer-plugin
task-type: feature
min-approval-requirement: none
assignee: main-agent@llm-externalizer-plugin
mandate: true
mandated-by: none
approved: true
approval-judge: main-agent@llm-externalizer-plugin
approval-datetime: 2026-11-18T16:41:58+0100
parent-trdd: 4AKLHLB4
derived: true
implementation-commits: [1502ed40, e01e7258]
---

# Print one note when a local fallback target is skipped as not ready

When a ready-check skips a local fallback target, print one stderr line naming the target and the reason (not on disk, not calibrated, engine missing, wrong platform), then return the ORIGINAL remote error; never exit with a new error and never download. Parent TRDD-4AKLHLB4.

## Approval log

- 2026-11-18T16:41:58+0100 — MANDATE issued by main-agent@llm-externalizer-plugin (min-approval-requirement: none). Pre-approved: issuer authority >= required approver. No approval request was sent.
- 2026-11-28T06:55:26+0100 — column → dev by main-agent@llm-externalizer-plugin. Work starts: design settled after the round 2 review, commit 1 dispatched
- 2026-11-28T07:33:13+0100 — column → testing by main-agent@llm-externalizer-plugin. Code in 1502ed40 and e01e7258, single test files pass; awaiting the pre-push full suite
- 2026-11-28T20:34:30+0100 — PUBLISHED by main-agent@llm-externalizer-plugin. shipped in v14.7.17 after the full suite passed.

## Design 2026-11-28

- Where: tryLocalFallback in index.ts prints the note, once per command (keyed by the command usage context), in two cases: a fallback trigger holds and no candidate is ready, or the ready target has no calibrated input budget for the running tool (LocalFallbackNotReady).
- Text: [llm-externalizer] no local fallback for this failure: DETAIL. The original error is thrown. DETAIL lists each skipped candidate as NAME skipped (REASON), joined by semicolons, or the not-ready message.
- Reported reasons: Locals runs only on macOS on Apple silicon; BINARY is not on PATH; model ID is not on disk; model ID is not calibrated yet; the message of a failed calibration record.
- No entry and no note: a candidate that is not configured, a non-map entry (the settings load reports it), a profile without server managed or with a non-local api (llm-ext never starts those), and fallback_to_local enabled false.
- Known limit: a dead network with no ready target prints no note. The network trigger needs the give-up window, and the window arms only when a target is ready, so users with no ready local profile get no network probe. Covered triggers: refused key 401 or 403, credit at zero on paid, confirmed outage.
- Commit 1: localTargetCheck in network-give-up.ts, readyLocalTarget returns its target, unit tests in local-fallback-setting.test.ts. Commit 2: the note in index.ts, tests in local-fallback-not-ready.test.ts, the docs line in models-and-settings.md.
- Existing assertions that stay unchanged (no trigger, or a ready target, on those paths): local-fallback-dispatch.test.ts lines 136, 176, 208, 236, 267, 311 and local-fallback-setting.test.ts lines 358, 455. Only local-fallback-not-ready.test.ts line 149 changes, for its withLocal run.

## Acceptance

- [x] localTargetCheck reports one reason per reported skip, and readyLocalTarget gives its callers the same target as before (unit tests in local-fallback-setting.test.ts).
- [x] A credit failure on paid with a configured but unready local profile prints exactly one note per command naming the profile and the reason, and the original error is thrown (local-fallback-not-ready.test.ts).
- [x] The skipped-target note and the not-ready note share one latch per command, and a new command prints its own note (local-fallback-not-ready.test.ts).

## Correction 2026-11-28

- The built-in local_llama, and locals-mlx where llm-ext adds it, are configured on every install (the first boot adds them, even in test fixtures), so the no-entry case for an unconfigured candidate almost never applies: the note prints on every install with no ready local model, for refused-key, paid-credit and outage failures.
- Besides line 149, the without-run assertion of local-fallback-not-ready.test.ts changed too: it now expects exactly one note naming local_llama. The test line numbers listed in the design section are those before commit 1502ed40.
- Isolation gap: the not-ready test fixture does not redirect HF_HUB_CACHE, so the locals-mlx reason in its note comes from the host Hugging Face cache; the assertions do not depend on it.
- Implemented in 1502ed40 (localTargetCheck) and e01e7258 (the note, tests, docs). local-fallback-e2e.test.ts and the full suite run only at the pre-push gate.
2026-11-28T20:27:01+0100 main agent: pre-push full suite passed twice on the v14.7.17 candidate 47ae7bcf: in publish.py --prepare (npm test OK, log reports_dev/publish/20261128_184659+0100-14.7.17-prepare.log in the release worktree) and again in --promote. Shipped in v14.7.17.
