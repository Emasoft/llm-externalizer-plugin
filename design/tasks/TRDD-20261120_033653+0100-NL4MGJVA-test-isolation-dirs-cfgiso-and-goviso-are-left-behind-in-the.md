---
trdd-id: NL4MGJVA
title: Test isolation dirs cfgiso and goviso are left behind in the temp folder
column: todo
status: tasked
created: 2026-11-20T03:36:53+0100
updated: 2026-11-28T05:10:29+0100
current-owner: main-agent@llm-externalizer-plugin
created-by: main-agent@llm-externalizer-plugin
task-type: bugfix
min-approval-requirement: none
assignee: main-agent@llm-externalizer-plugin
mandate: true
mandated-by: none
approved: true
approval-judge: main-agent@llm-externalizer-plugin
approval-datetime: 2026-11-20T03:36:53+0100
implementation-commits: [76eba2c3, 0132e66f, 35884a4a]
pre-block-column: 
blocked-by: []
---

# Test isolation dirs cfgiso and goviso are left behind in the temp folder

## Approval log

- 2026-11-20T03:36:53+0100 — MANDATE issued by main-agent@llm-externalizer-plugin (min-approval-requirement: none). Pre-approved: issuer authority >= required approver. No approval request was sent.

## Problem

2026-11-20T03:37:07+0100 Measured 2026-11-20 03:27 by the main agent: /private/tmp holds 132 cfgiso-* and 175 goviso-* dirs; cfgiso by modification date: 5 on 2026-11-17, 65 on 2026-11-18, 61 on 2026-11-19, 1 on 2026-11-20. None was created during a 2026-11-20 03:24-03:26 run of 18 single test files, which left none.
2026-11-20T03:37:08+0100 Source: scripts/llm-ext/src/test-hermetic-config.ts (vitest setup file) creates them with mkdtempSync when LLM_EXT_CONFIG_DIR / LLM_EXT_GOVERNOR_DIR are unset and removes them in afterAll; since TRDD-5D50HBXA it also creates scriso-* and outiso-*, which leak the same way if afterAll does not run. TRDD-5D50HBXA saw two empty scriso/outiso dirs left by a failing run (cause unproven).
2026-11-20T03:37:09+0100 Inferred, not verified: the leftovers come from runs that end without afterAll (full-suite runs killed by a timeout or signal, crashed vitest workers). Release tags exist on all three days (git tags, tag times): 2026-11-17 v14.5.0 and v14.6.0 to v14.6.4; 2026-11-18 v14.6.5 and v14.7.0 to v14.7.2; 2026-11-19 v14.7.3 to v14.7.6. A release is not proof that a full-suite run left a given dir; that link is unverified.
2026-11-20T03:46:24+0100 main agent (via card worker): carried over from archived TRDD-5D50HBXA, whose closing evidence covers only the scratch root (settings_edit.yaml mtime 03:08:44, 0 scriso/outiso). The three fixture chat reports in the real reports/llm-externalizer/ (chat-43f56a, chat-d29c63, chat-31c34f, mtime 2026-11-19 22:23:57) were never attributed to a test and are not shown fixed by commit 2471676d; no file newer than 2026-11-19 22:30 exists in that folder at 2026-11-20. Still open: find the writer of those reports. Also open: a test asserting isError false for a missing settings.yaml (TRDD-LFWV2DKG box 3 is backed by note-text assertions only).

## Plan

2026-11-20T03:37:09+0100 main agent: (1) find which runs leave the dirs: correlate dir mtimes with full-suite and publish run times, and run one single test file that fails, times out and is killed with SIGTERM, checking for leftovers after each; (2) make cleanup independent of afterAll for the kill path (for example a globalSetup teardown, or one per-run parent dir removed at start of the next run), and keep the leak-marker naming rule of test-hermetic-config.ts; (3) test: a vitest run killed mid-file leaves no isolation dir. Old dirs in /tmp may be removed (temp contents are disposable).
2026-11-28T02:54:01+0100 main agent: phase 1 (diagnostic only) committed 76eba2c3. test-hermetic-config.ts writes /tmp/isoowner-<pid>-<ms>.json (mode 0600: pid, ppid, argv, cwd, vitest pool and worker ids, test file, dirs) and removes it last in afterAll; the test-tmpdir-guard.ts teardown prints each isolation entry new since its snapshot and appends it to /tmp/isoleak-report-<uid>.log (0600, O_NOFOLLOW). Nothing is removed yet. Checked: tsc, eslint, test-tmpdir-guard-iso.test.ts 8/8, profile-type.test.ts 29/29, one real setup()/teardown run with a planted cfgiso- dir (reported, exit code unset).
2026-11-28T02:54:01+0100 main agent: evidence 2026-11-27: 35 full sets and 52 lone goviso- dirs in seven bursts, each 5 full sets plus 1-3 lone goviso-; six bursts came 2-4 min after a release commit, one release (v14.7.11) had no burst and one burst had no commit. Full-set dirs are empty; lone goviso- dirs hold a governor state-1.json.
2026-11-28T02:54:01+0100 main agent: open hypotheses, not verified: (a) a killed vitest worker skips both afterAll removals, and the leak check does not see unmarked names; (b) a lone goviso- dir comes from a process that had only the other three variables set, or from a child that inherited LLM_EXT_GOVERNOR_DIR and recreated the dir after afterAll. A leftover owner file points to (a) or the first case of (b); no owner file points to the second case of (b).
2026-11-28T02:54:02+0100 main agent: next: read /tmp/isoleak-report-<uid>.log after the next full-suite (pre-push) run, which waits on calibration TRDD-OZDCW0MF; then name the cause and do phase 2 (cleanup independent of afterAll, then remove old leftovers). Open gap: the teardown call of the report is checked by one manual run, not by a committed test.
2026-11-28T02:57:58+0100 main agent: back to todo, not blocked: the next step waits on a session rule (no full-suite or publish run while calibration runs), not on TRDD-OZDCW0MF closing, and a blocked card needs a blocker probe. Pick up phase 2 after the first full-suite run that follows calibration.
2026-11-28T05:10:28+0100 main agent: correction of the phase 1 note above: test-tmpdir-guard-iso.test.ts now has 9 tests, not 8. 0132e66f split the 0600-mode check into its own test, skipped on Windows (9/9 on macOS). 35884a4a reworded the comment above that test to say it is skipped on Windows. After each commit: tsc and eslint exit 0, UBS 0 critical and 2 warnings (JSON.parse at lines 133 and 139 of that test file). Windows not run yet.
