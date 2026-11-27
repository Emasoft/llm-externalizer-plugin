---
trdd-id: OZDCW0MF
title: Calibrate the six built-in local models and record the fit per model
column: dev
status: tasked
created: 2026-11-18T16:58:37+0100
updated: 2026-11-27T18:20:05+0100
current-owner: main-agent@llm-externalizer-plugin
created-by: main-agent@llm-externalizer-plugin
task-type: infra
min-approval-requirement: none
assignee: main-agent@llm-externalizer-plugin
mandate: true
mandated-by: none
approved: true
approval-judge: main-agent@llm-externalizer-plugin
approval-datetime: 2026-11-18T16:58:37+0100
parent-trdd: 1OOAH3LD
derived: true
---

# Calibrate the six built-in local models and record the fit per model

Child of TRDD-1OOAH3LD (local_llama) and TRDD-ZGSGGHQG (locals-mlx), both left open; this card is an eht of both. Also serves TRDD-TYHKAKCB (ruling D2 = A: the LFM3 GGUF via local_llama is the local model for session summaries, calibrated first on this card). Source: reports_dev/open-cards/20261118_162804+0100-set1-report.md. Scope: run llm-ext models calibrate --model <id> one model at a time in the foreground (status first with llm-ext models calibration-status); decide what the LFM3 MLX unfit result is (re-run, model swap, or harness bug); record the safe context fill per model. WATCH: hours of CPU and RAM, never concurrent with a publish or the test suite; use only models already in the Hugging Face cache; a download needs its size shown first (TRDD-4AKLHLB4 decision 2); freeing disk is the USER. Evidence at 2026-11-18: no record in the repo proves all six models calibrated (the 1OOAH3LD STATE CURRENT STATE of 2026-11-16T20:56:09 item 1 is itself INFERRED from a worker audit).

## Approval log

- 2026-11-18T16:58:37+0100 — MANDATE issued by main-agent@llm-externalizer-plugin (min-approval-requirement: none). Pre-approved: issuer authority >= required approver. No approval request was sent.
- 2026-11-27T08:28:32+0100 — column → dev by main-agent@llm-externalizer-plugin. llama-server repaired (brew llama.cpp 1.0.0); calibration started

## Notes

2026-11-26T19:56:47+0100 USER decision (verbatim answer): "You repair it" for the broken Homebrew llama-server (dyld: Library not loaded /opt/homebrew/opt/ggml/lib/libggml.0.dylib). Calibration waits for that repair.
2026-11-27T08:28:31+0100 main agent: llama-server works again (Homebrew llama.cpp 1.0.0, build 12359, after the brew reinstall of 2026-11-26/27). All six model files are in the Hugging Face cache, no download needed. Queued AtomicChat/LFM3-1.7B-Uncensored-GGUF:AD-Q6_K with llm-ext 14.7.16 models calibrate; runner pid 13700 started, its load waiting for the governor (RAM 75 percent used, limit 80 percent). Queue also holds mlx-community Nanbeige4.2-3B-OptiQ-4bit and Qwen3.5-4B-MLX-4bit from earlier runs. The LFM3 MLX record of 2026-11-14 (fill 0, unfit for every kind, quality-limited) is not yet re-examined.
2026-11-27T08:51:11+0100 main agent: the runner took the older queue entries first: mlx-community Nanbeige4.2-3B-OptiQ-4bit passed Phase A (17 trials, decode 11.5 tok/s); the LFM3 GGUF is still queued, not started. The governor's 75 percent RAM figure counts anonymous, wired and compressed pages (governor/ram.ts); memory_pressure's 49 to 59 percent free counts reclaimable pages as free, so the two differ by design. The Qwen3.5 MLX line shows a stored memory-wait counter from 2026-11-15 as a live wait: filed as Emasoft/llm-externalizer-plugin#21. No publish or full test suite while the runner works.
2026-11-27T09:48:23+0100 main agent: the runner skips an entry that waits for free memory and goes on, so the LFM3 GGUF is now in progress (Phase A passed, decode 54.8 tok/s, 52 trials at 09:48; B and C pending) while mlx-community Nanbeige4.2-3B-OptiQ-4bit waits for memory. Queued the two GGUFs that had no queue entry (bartowski Nanbeige4.2-3B Q6_K and insraq Qwen3.5-4B Q8_0); all five uncalibrated models are now queued. The runner order is left as it is, because the memory skip already put the LFM3 GGUF ahead. llm-ext has no verb to dequeue or stop the runner: models server-stop stops only the servers; stopping the runner means signalling pid 13700, whose shutdown path is not verified.
2026-11-27T13:59:50+0100 main agent: calibration-status at 13:49 (llm-ext 14.7.16, runner pid 13700 still named): the LFM3 GGUF has Phase A passed and 95 trials (52 at 09:48, so about 11 trials per hour), B and C pending; mlx-community Nanbeige4.2-3B-OptiQ-4bit still waits for free memory (B/bug/6553, since 08:57 local, 07:57 UTC); bartowski Nanbeige4.2-3B Q6_K, insraq Qwen3.5-4B Q8_0 and mlx-community Qwen3.5-4B-MLX-4bit not started; the LFM3 MLX record of 2026-11-14 unchanged. No model changed stage in a 4-hour watch (09:48 to 13:48). Watch re-armed.
2026-11-27T14:05:30+0100 main agent: AtomicChat/LFM3-1.7B-Uncensored-GGUF AD-Q6_K is calibrated, 14:03 local (13:03:20 UTC): fill_tokens fact 13107, aggregate 0, bug 0; thinking off is leaky (it reasons in its visible answer); unfit for aggregate (quality-limited, cut at 2048 tokens) and for bug (quality-limited); scouting unfit at threshold 0.95 (4 measured). Fit for fact is read from two facts: a fact fill of 13107, and calibration-status printing no-fit lines for local_llama only for aggregate and bug, not for fact. The runner's next load waits for the governor (RAM 73 percent used, limit 80 percent, or the model would not fit). Remaining: bartowski Nanbeige4.2-3B Q6_K and insraq Qwen3.5-4B Q8_0 (not started), mlx Nanbeige4.2-3B-OptiQ-4bit (Phase A passed, waits for memory), mlx Qwen3.5-4B-MLX-4bit (not started). Watch re-armed.
2026-11-27T18:20:04+0100 main agent: no stage change from 14:03 to 18:05 local; the runner still waits for the memory governor to load bartowski Nanbeige4.2-3B Q6_K (RAM 78 to 79 percent used, limit 80 percent). The model file alone is 3.6 GB; about 1.6 GB of room was left under the limit at 18:13. The 80 percent limit is the owner directive of 2026-11-01 (governor/controller.ts lines 75-77); freeing memory is a USER decision; nothing was stopped. Memory detail: the memory-stall report of 2026-11-27 in reports_dev/calibration-watch/ of the main checkout. Cut at 2048 tokens explained: a Phase B trial sends max_tokens equal to the nominal cap of its thinking mode, CAP_OFF 2048 or CAP_ON 8192 (calibration/phase-a.ts lines 257-258, phase-b.ts lines 173-177); a cut trial records that cap (phase-b.ts line 364); commands.ts unfitExplanations (lines 169-183) prints cut at N only when every failed trial of the kind was a cut; rule D1 (phase-b-fixtures.ts lines 342-350) scores a second cut as a fail. So both LFM3 variants show 2048 because their aggregate trials ran with thinking off and every failed reply ran past 2048 tokens, not by coincidence; the GGUF record says thinking off is leaky (it reasons in its visible answer), a possible cause, not tested. For the LFM3 MLX record the fact and bug fails were not all cuts at the cap, so the re-run, swap or harness-bug question stays open for it. Consequence for TRDD-TYHKAKCB: session_summary maps to task kind aggregate (local-input-budget.ts line 70); planLocalSizing calls localInputBudget for each calibrated member, which throws on a fill of 0 (lines 181-185); session_summary/local-model.ts line 124 calls planLocalSizing and marks the model unusable. So the LFM3 GGUF cannot serve session summaries. On a local profile that lists this model, the other aggregate commands (summarize, topics, cluster_synonyms, sem_deduplicate) reach the same throw through dispatchCallToolInner (index.ts line 5150, localSizingForCommand); where that error is caught was not traced. The fact commands (chat, describe, scan_folder, batch_check) size from the fact fill of 13107. Open: a model swap, or a change to D1 for models that reason in the answer.
