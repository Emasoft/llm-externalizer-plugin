---
trdd-id: NHOPHWGA
title: classify requirements returns three vague imperatives as requirements at 8 to 10 of 10 under context
column: dev
status: tasked
created: 2026-11-19T13:03:06+0100
updated: 2026-11-28T05:51:08+0100
current-owner: main-agent@llm-externalizer-plugin
created-by: main-agent@llm-externalizer-plugin
task-type: spike
min-approval-requirement: none
assignee: main-agent@llm-externalizer-plugin
mandate: true
mandated-by: none
approved: true
approval-judge: main-agent@llm-externalizer-plugin
approval-datetime: 2026-11-19T13:03:06+0100
---

# classify requirements returns three vague imperatives as requirements at 8 to 10 of 10 under context

In requirements check 1 of TRDD-WYY3SPDX (2026-11-19, report reports/wyy3spdx/20261119_125849+0100-requirements-check-1-run.md), classify requirements returned three vague imperatives of the S5KOOT2S vague set as requirements at the same high rate under both context wordings, with --context "we built the settings page yesterday." and model typesafe/jev-1.14-20261014: v02 "make it feel better somehow" embedded 10 of 10 in both builds; v07 "make it a bit more professional" 10 of 10 in both forms and both builds; v09 "make it shine a little" embedded 9 of 10 (old wording) and 8 of 10 (new wording). One output per item of the same embedded inputs from 2026-11-04, kept outside the repository, gave v02 0.37, v09 0.45 and v10 0.37 (below the 0.6 gate) and v07 0.79 (returned). The baseline V of 43 returned vague calls of 200 is far above the per-item rates the WYY3SPDX pre-registration assumed. Since both wordings give the same rate, the wording change of 53e41288 is not the cause. Task: find out what raises P(requirement) on these items, by a measurement that varies one thing at a time (first with and without --context on the same build, 10 runs per item and form), pre-registered before any call; then decide whether the gold label of v07 is wrong, or the requirement question needs a change, and open a card for that change.

## Approval log

- 2026-11-19T13:03:06+0100 — MANDATE issued by main-agent@llm-externalizer-plugin (min-approval-requirement: none). Pre-approved: issuer authority >= required approver. No approval request was sent.
- 2026-11-28T05:20:34+0100 — column → dev by main-agent@llm-externalizer-plugin. M1 pre-registered; the run starts next

## Plan

2026-11-28T05:20:14+0100 main agent: PRE-REGISTRATION M1, written before any call. Question: does the --context flag raise the returned rate (label requirement with confidence 0.6 or more) of the vague items v02, v07, v09 and v10?
2026-11-28T05:20:17+0100 main agent: M1 build: the R1 bundle of requirements check 1 (53e41288), reports_dev/wyy3spdx/req1/R1/llm-ext.js, sha256 74cc736f9982c4604be06c28ff498f8354cec1ae080466b08c20c5128e32dd55, checked again before the first call. Inputs: the one and emb files of check 1 (reports_dev/wyy3spdx/req1/inputs).
2026-11-28T05:20:19+0100 main agent: M1 cells: items v02 v07 v09 v10 (gold not_requirement) and controls p01 p02 (gold requirement), forms one and emb, condition C1 (--context with the check-1 text, we built the settings page yesterday.) and C0 (no --context), 10 reps each: 240 calls. One seeded shuffle (seed 27182818) saved to order.json before the first call; one call at a time; a failed call is retried once at the end. Runner: scripts_dev/nhophwga/m1-run.mjs, derived from scripts_dev/wyy3spdx/req1-run.mjs.
2026-11-28T05:20:22+0100 main agent: M1 counts: V1 and V0 are the vague calls returned of 80 under C1 and C0; P1 and P0 the control calls returned of 40. Void: more than 10 calls missing, a model id change during the run, a split or matching-sentence defect, or P0 or P1 below 36.
2026-11-28T05:20:25+0100 main agent: M1 verdict, rules in order: (a) CONTEXT RAISES when V1 minus V0 is 20 or more and at least two of the cells v07-one, v07-emb, v02-emb and v09-emb drop by 5 or more of 10 from C1 to C0; (b) CONTEXT IS NOT THE CAUSE when V1 and V0 differ by 8 or less; (c) INCONCLUSIVE otherwise. Not gated: check 1 R1 gave about 43 returns on these 8 vague cells, so V1 near 43 replicates it.
2026-11-28T05:20:28+0100 main agent: M1 next step by verdict: (a) open a card to change how the requirement question reads the context; (b) pre-register M2 on the next single variable (the model id, or the embedded text); (c) repeat M1 once with a new seed before deciding. The v07 gold label is reviewed separately in every case.
2026-11-28T05:24:13+0100 main agent: M1 before the first call: prepare wrote order.json (seed 27182818, 240 calls) and checked the bundle sha256; cmp shows the 12 input files and context.txt in reports_dev/nhophwga/m1/inputs are identical to those in reports_dev/wyy3spdx/req1/inputs. --context takes a file path (classify requirements --help of the R1 bundle: File with the earlier messages of the conversation), as in check 1. Correction of the not-gated note above: check 1 R1 returned exactly 44 on these 8 vague cells (v02-one 1, v02-emb 10, v07-one 10, v07-emb 10, v09-one 0, v09-emb 8, v10-one 0, v10-emb 5), from reports_dev/wyy3spdx/req1/analysis.md.
2026-11-28T05:35:39+0100 main agent: M1 scripts pinned before any result is read (they sit in the gitignored scripts_dev/nhophwga/): m1-run.mjs sha256 53846214d61783b2ae96c8d885840a9815dfe9a7092e59640602f7a3ecd9607d, m1-analyze.mjs sha256 0f4949dddd5f1e0a931db430726d37892774069a4374fd8cea7bd7ffdd4ae858. The run started 2026-11-28T04:27:13Z; the analyzer has not run yet.
2026-11-28T05:42:03+0100 main agent: M1 result (run 2026-11-28T04:27:13Z to 04:39:04Z, analyzer of the pinned sha256): 240 of 240 calls ok at the first attempt, 0 missing, one model typesafe/jev-1.14-20261014. V1 47 of 80, V0 40 of 80, difference 7; P1 40 of 40 and P0 40 of 40. Key cells C1 to C0: v07-one 10 to 10, v07-emb 10 to 10, v02-emb 10 to 10, v09-emb 9 to 5; none dropped by 5. Verdict by the pre-registered rules: (b) CONTEXT IS NOT THE CAUSE. Not gated: other cells moved both ways (v09-one 0 to 5, v02-one 4 to 0, v10-emb 4 to 0); these cells have mean P(requirement) between 0.57 and 0.69, near the 0.6 gate, so single calls flip around it. v07 is returned 10 of 10 in both forms with and without context (mean P 0.78 to 0.87). Result file: reports_dev/fast-worker/nhorun/result.md.
2026-11-28T05:42:08+0100 main agent: next by rule (b): pre-register M2 on one other variable. The 2026-11-04 outputs that gave v02 0.37, v09 0.45 and v10 0.37 do not record their model id on this card, so the first step of M2 is to find that model id (in those output files or in the decisions catalog) and check whether it can still be selected; without that, M2 cannot vary the model on purpose. The v07 gold label review stays open.
2026-11-28T05:51:08+0100 main agent: M2 variable check: all 20 outputs of 2026-11-04 in scripts_dev/req-vague/embedded/out (main checkout) name the model typesafe/jev-1.14-20261014 in snapshots, the same model as check 1 and M1, so the model id is not the variable. Their 0.37 for v02 is the confidence; that output gave P(requirement) 0.53 with label requirement, confidence 0.37, not accepted (v02.json, sentence s2). Next candidate for M2: the build that wrote those outputs (its commit is not recorded on this card; look in the S5KOOT2S card and the git log of 2026-11-04 first), else run-to-run spread of a single 2026-11-04 sample against 10 reps now.
