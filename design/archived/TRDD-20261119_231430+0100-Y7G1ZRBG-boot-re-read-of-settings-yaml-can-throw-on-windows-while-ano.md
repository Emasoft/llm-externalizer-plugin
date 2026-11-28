---
trdd-id: Y7G1ZRBG
title: Boot re-read of settings yaml can throw on Windows while another process renames it
column: published
status: archived
created: 2026-11-19T23:14:30+0100
updated: 2026-11-28T20:34:23+0100
current-owner: main-agent@llm-externalizer-plugin
created-by: main-agent@llm-externalizer-plugin
task-type: bugfix
min-approval-requirement: none
assignee: main-agent@llm-externalizer-plugin
mandate: true
mandated-by: none
approved: true
approval-judge: main-agent@llm-externalizer-plugin
approval-datetime: 2026-11-19T23:14:30+0100
implementation-commits: [32865985, fc7d0ddd, 11cbccbe, 5ec29874]
---

# Boot re-read of settings yaml can throw on Windows while another process renames it

335e384e (TRDD-VBAJX5A1) makes loadSettingsAfterMigrations throw when the re-read of settings.yaml after the boot migrations returns null. On Windows a read that lands while another llm-ext process renames its temp file over settings.yaml (writeSettingsAtomic) may fail, and that would now fail the boot with settingsError instead of returning the stale copy. Not reproduced; the risk comes from code reading. Task: find what loadSettings returns on such a failure on Windows (null or a throw), and if a transient sharing error is possible, retry the re-read briefly before throwing.

## Approval log

- 2026-11-19T23:14:30+0100 — MANDATE issued by main-agent@llm-externalizer-plugin (min-approval-requirement: none). Pre-approved: issuer authority >= required approver. No approval request was sent.
- 2026-11-28T20:34:23+0100 — PUBLISHED by main-agent@llm-externalizer-plugin. fix and test shipped in v14.7.17; Windows run 46176116469 green.

## Acceptance

- [x] a Windows CI test runs concurrent settings writers against boot re-reads with no spurious settingsError, or the card records why no such failure is possible

## Notes

[2026-11-20T02:29:05+0100] Read-retry change, commit 32865985 (lines at 32865985). Before 32865985, loadSettings returned null on any read error (it caught everything). A Windows sharing error during another process's rename would fail the boot, and ensureSettingsExist took that null for a corrupt file and regenerated settings.yaml.
32865985 adds readSettingsFileRetrying in config.ts (config.ts:1216). It retries only EPERM, EBUSY and EACCES, waits 10, 20, 40, 60 and 70 ms (200 ms in total), and is on by default only on win32. It drops the existsSync pre-check in loadSettings, and ensureSettingsExist (config.ts:2638) regenerates only on a parse failure.
Tests: src/settings-read-retry.test.ts, 15 tests, with injected errors.
Checks run (reported by the dispatching agent, not re-run for this note): tsc 0, eslint 0, build 0; single files: settings-read-retry 15/15, config 227/227, boot-settings 4/4, boot-failed-settings 4/4, boot-default-settings-writers 3/3, profile-type-migration 45/45, boot-reload-validity 11/11.
Not proven: real Windows sharing timing and error codes; whether 200 ms is enough; whether the rename window can surface as ENOENT.
The acceptance box stays unticked and the card stays in its column until a Windows CI run is green.
[2026-11-20T02:35:12+0100] Verification, added after review: the config.ts diff of 32865985 (parent 32865985^ to 32865985) was read in full. loadSettings lost its existsSync pre-check (parent config.ts:1199, the line that returned null when the file was absent) and now reads through readSettingsFileRetrying, returning null only for ENOENT. ensureSettingsExist now tests settingsTextIsCorrupt(readSettingsFileRetrying(...)) where it used to test !loadSettings(). The parent loadSettings had a catch-all that returned null on any error, so the statement that it caught everything is confirmed. The retry delays (10, 20, 40, 60, 70 ms), the codes (EPERM, EBUSY, EACCES) and the win32-only default are in the diff. Test counts and checks are reported, not re-run here.
2026-11-28T05:10:43+0100 main agent: first green Windows run after 32865985 is windows.yml run 45940973041 on main at 52e8597a, the v14.7.16 commit, which contains 32865985. In its junit file settings-read-retry.test.ts ran 15 tests with 0 failures and 1 skipped, and boot-default-settings-writers.test.ts ran 3 tests with 0 failures and 1 skipped. Neither drives concurrent writers against a boot re-read: the retry test injects the errors, and the writers test covers TRDD-I6KUI1X6. The acceptance box stays open. Next: a test that runs settings writers in child processes while a boot re-reads, checked on a Windows CI run.
2026-11-28T20:26:37+0100 main agent: acceptance box 1 met. src/settings-concurrent-rename.test.ts (fc7d0ddd, cleanup 5ec29874) runs three writer processes through writeDynamicUserKeys while the test process loops loadSettings(), the read the boot re-read makes. Windows CI run 46176116469 on candidate 47ae7bcf (v14.7.17): its junit file has the suite with tests=1 failures=0 errors=0 skipped=0, 3.2 s, and the testcase has no failure child. The writer side gained a win32 rename retry in 11cbccbe (writeSettingsAtomic through renameReplacing, 2 s window, the tmp copy removed on failure). Shipped in v14.7.17. One Windows run only.
