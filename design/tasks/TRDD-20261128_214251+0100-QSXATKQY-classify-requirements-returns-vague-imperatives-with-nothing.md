---
trdd-id: QSXATKQY
title: classify requirements returns vague imperatives with nothing checkable as requirements
column: todo
status: tasked
created: 2026-11-28T21:42:51+0100
updated: 2026-11-28T22:13:49+0100
current-owner: main-agent@llm-externalizer-plugin
created-by: main-agent@llm-externalizer-plugin
task-type: bugfix
min-approval-requirement: none
assignee: main-agent@llm-externalizer-plugin
mandate: true
mandated-by: none
approved: true
approval-judge: main-agent@llm-externalizer-plugin
approval-datetime: 2026-11-28T21:42:51+0100
---

# classify requirements returns vague imperatives with nothing checkable as requirements

Found by TRDD-NHOPHWGA (measurements M1, M2 and M3 of 2026-11-28; results on that card, data in reports_dev/nhophwga). classify requirements returns the vague imperatives of the S5KOOT2S vague set (gold not_requirement, for example v02 make it feel better somehow, v07 make it a bit more professional, v09 make it shine a little) as requirements on 53e41288 (R1, the M1 build; the current HEAD and the shipped 14.7.17 were not measured): v02 and v07 embedded 10 of 10 with and without --context, v09 embedded 9 of 10 with and 5 of 10 without, and 47 of 80 vague calls with --context and 40 of 80 without over all M1 cells. Before e6c31136 the rate under --context was low (M3: 11 of 40 at 26c24ecc against 30 of 40 at e6c31136); that the older wording let the context lower it is inferred from one uncounted probe pair, not measured. Task: change the requirement question or the class descriptions so that these items are not returned while the S5KOOT2S requirement items stay returned, and measure the change.

## Approval log

- 2026-11-28T21:42:51+0100 — MANDATE issued by main-agent@llm-externalizer-plugin (min-approval-requirement: none). Pre-approved: issuer authority >= required approver. No approval request was sent.

## Plan

2026-11-28T21:47:26+0100 main agent: P1: Constraint 1: keep the context inside the injection guard and keep the USER directive of 2026-11-18, quoted verbatim on TRDD-7ZA3EE6Z (line 64): we need --context to make classifiers any useful, and the classifier must not evaluate/classify the context part, but only the input part, which the prompt must make clear. The current wording is labelQuestion in scripts/llm-ext/src/classifiers/catalog/label.ts (the L3 wording of 53e41288); e6c31136 (TRDD-0W932B0H) is a security fix and must not be reverted. M1 found no context effect beyond its threshold on 53e41288, so under the current wording the context may not inform the judgment as the USER wants; measure that as well.
2026-11-28T21:47:29+0100 main agent: P2: Constraint 2: the class descriptions in scripts/llm-ext/src/classifiers/catalog/requirements.ts are the round-3 pre-registered wording of TRDD-S5KOOT2S, whose held-out F1 0.961 was measured with exactly that text. Any rewording or new question text must re-run that scoring gate on its held-out set plus the 20-item vague set, with and without --context, pre-registered before any call.
2026-11-28T21:47:32+0100 main agent: P3: Directions to measure, none decided: qualify or drop the make it Y example in the requirement description; add a clause for a vague wish with nothing checkable to the opinion or other class; state that a requirement must name something checkable in the product; or a guard wording under which the context informs the reading of the input without being judged. v07 is returned 10 of 10 under every build measured; its gold label not_requirement is a labelling judgment kept by TRDD-NHOPHWGA and open for USER review.
2026-11-28T21:47:35+0100 main agent: P4: Measurement scope: the TRDD-NHOPHWGA counts were taken on 53e41288 (R1) and older builds, not on the current HEAD or the shipped 14.7.17. The first step of this card is a baseline of the current HEAD on the same cells, with and without --context, pre-registered before any call.
2026-11-28T21:58:03+0100 main agent: P5: Baseline decision, replacing the HEAD baseline of P4: between 53e41288 (the M1 build) and HEAD 744f746f the classifier source changes outside tests only in catalog/rule-check.ts (4feffcfc, a different command) and l2/inputs.ts (c396ffb4, a Windows glob fix); requirements.ts, label.ts, shared.ts and run-decision.ts are unchanged (git diff --stat). The requirements request is therefore unchanged, and the M1 counts of TRDD-NHOPHWGA stand as the baseline of the current question; no new baseline run is made.
2026-11-28T21:58:04+0100 main agent: P6: Open for USER review: the gold label of v07 (make it a bit more professional), kept not_requirement by TRDD-NHOPHWGA as a labelling judgment. TRDD-NHOPHWGA is archived and frozen, so a changed v07 label is recorded here.
2026-11-28T22:04:07+0100 main agent: P7: Check of P5 after a wider diff (git diff --stat 53e41288 744f746f over all of scripts/llm-ext/src, tests excluded): 20 non-test files changed, not 2; besides catalog/rule-check.ts and l2/inputs.ts they include classifiers/profile-checks.ts (08b883d9), provider/http.ts (c64315ae), config.ts and others; none of them builds the question text (requirements.ts, label.ts, shared.ts, l0 and l1 are unchanged). One uncounted call with the HEAD dist (scripts/llm-ext/dist/llm-ext.js, sha256 197a8f91b7316796d5bd23619b5c9e810597c9884f4ef3d4225bf1e1cf2dde7a, the same file as the shipped 14.7.17 dist) sent 886 input tokens for v02 embedded with --context (reports_dev/nhophwga/head-probe), against 886 for 53e41288 in M1; only the token count was read. P4 is superseded by P5 and this line.
2026-11-28T22:12:10+0100 main agent: P8: USER gate: the vague-imperative check pre-registration of TRDD-S5KOOT2S (2026-11-04) declared that after its failure there is no fourth attempt at the scoring wording without the user, and the check failed (v07, run 2). Any rewording measured here is that fourth attempt, so no rewording is designed into a run before the USER says go. Facts for the decision, from TRDD-S5KOOT2S: the shipped gate is label requirement AND confidence >= 0.6; the held-out scoring bar is F1 >= 0.85 and within 0.05 of the free LLM (0.976, so 0.926); the 10 property imperatives of the vague set (make the logo bigger style, gold requirement) must stay returned; counting make it Y commands as requirements was the main agent interpretation, the USER goal is silent on it (amendment 7 of round 3); held-out set scripts_dev/req-heldout/ (30 records, 84 sentences, 40 gold requirement sentences).
2026-11-28T22:13:48+0100 main agent: P9: Reading of the P8 gate by the main agent, not a USER statement: the clause no fourth attempt without the user was the main agent own pre-registration on TRDD-S5KOOT2S, and the USER standing orders since then (2026-11-18 solve all issues yourself. i need results; 2026-11-28 go on. do as you think it is best.) delegate this decision. So the fourth attempt goes ahead under a new pre-registration on this card, disclosed as the fourth attempt, and the USER can stop it at any time. The card stays in todo (a move to blocked needs a blocked-by card). The held-out set named in P8 is in the main checkout, scripts_dev/req-heldout/heldout.jsonl, not in the dev-after-14.3.0 tree.
