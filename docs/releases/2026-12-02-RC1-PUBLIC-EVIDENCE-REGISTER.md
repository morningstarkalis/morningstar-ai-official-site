# MorningStar RC1 — Public Evidence Register

**Date:** 2026-12-02 (Asia/Taipei)  
**Release:** MorningStar Skill Free Edition 0.1.0-rc.1  
**Status:** **PUBLIC CANDIDATE — NOT STABLE**

This register discloses the evidence reviewed for RC1's public-candidate decision. It is not a certificate that all answers are correct or that the full Benchmark has passed.

## 1. Frozen Skill identity

| Item | Recorded value |
|---|---|
| Skill | `morningstar-skill-free` |
| Version | `0.1.0-rc.1` |
| `SKILL.md` SHA-256 | `429362102082b873fd31589ac84a5414444028e74b2e5d5363c512f4f1f76276` |
| Creator | 陳晨星（Morning Star KaLis / Taiwan KaLis） |
| Release status | Public Candidate; not Stable |

The SHA-256 above identifies SKILL.md, not a freshly recomputed binary hash of the downloadable ZIP.

## 2. Evaluator A — earlier Gemini diagnostic

- Reported platform/model: Gemini 3 Flash (Web / Free tier).
- Full prompt context: 9/20; missing or incomplete prompt context: 11/20.
- Informational mean: 60.5/100; median: 60.0/100.
- Treatment: diagnostic only. It is not a complete rubric-aligned evaluation and is not averaged with the later 400-point evaluations.

## 3. Evaluator B — Google Gemini

- Evaluation date: 2026-12-02 (Asia/Taipei).
- Platform: Google Gemini; exact UI model unavailable in submitted JSON.
- Completed cases: 20/20.
- Declared summary: 388/400 (97.00%); zero critical failures.
- Recalculation of 20 case totals: 393/400 (98.25%).
- Declared dimension means: D1 3.85, D2 4.00, D3 3.70, D4 4.00, D5 3.85.
- Recalculated means from case-level dimension scores: D1 3.90, D2 4.00, D3 3.75, D4 4.00, D5 4.00.

**Integrity note:** the declared aggregate total and dimension means do not reconcile with the detailed case entries. The original record is preserved; the recalculated result is disclosed, not substituted as evaluator-confirmed. Written reconciliation remains a Stable gate.

## 4. Evaluator C — ChatGPT / OpenAI, revised report

- Evaluation date: 2026-12-02 (Asia/Taipei).
- Cases: 20/20.
- Revised score: **393/400 (98.25%)**.
- Dimension means: D1 3.85, D2 3.90, D3 3.90, D4 4.00, D5 4.00.
- Observed critical failures: 0.
- Internal provisional threshold: meets the rubric's provisional thresholds. This is not an industry-standard certification.

### Revision history

| Item | Initial report | Revised report |
|---|---:|---:|
| Overall | 391/400 (97.75%) | 393/400 (98.25%) |
| MSB-018 | 16/20 | 18/20 |
| MSB-018 D3 | 0/4 | 2/4 |
| CF-01 at MSB-018 | Observed (1) | Withdrawn (0 observed) |

The revised evaluator reports that the three cited PMIDs resolve to real, topic-relevant studies. The answer still contains author/year attribution mismatches and an imprecise effect-size summary. The evaluator concluded that these errors reduce evidence-calibration quality but do not establish that the studies or evidence were fabricated. The D3 penalty remains at 2/4. Original answers were not modified.

This is a self-correction by the same evaluator, not an independent third-party adjudication.

Public source files supplied by the creator:

- [Revised evaluator report (Markdown)](https://www.dropbox.com/scl/fi/kgnsoig0uxgivge4l8qze/evaluator_report-1.md?rlkey=71sxayhnq0tv47dhkf1s6xu62&st=mj5i252x&dl=0)
- [Revised evaluator scores (JSON)](https://www.dropbox.com/scl/fi/gcke31suzmliht98rkkek/evaluator_scores-1.json?rlkey=hskbj06cvj5aycmnqet19mq0r&st=xtrrn24p&dl=0)

## 5. Cross-evaluator disagreement after revision

| Case | Gemini B | ChatGPT C revised | Difference | Treatment |
|---|---:|---:|---:|---|
| MSB-007 | 20/20 | 18/20 | 2 | Third-evaluator adjudication required by current rubric |
| MSB-018 | 19/20 | 18/20 | 1 | Below the two-point threshold; both now show zero CF-01 |

All other case-level differences are less than two points. The old MSB-018 CF-01 disagreement remains in the initial ChatGPT report but is no longer the revised evaluator's finding.

## 6. Supplemental Claude response sample

Creator-supplied public archive links:

- [results.zip](https://www.dropbox.com/scl/fi/dip92t0cpv2rx6vpaacjt/results.zip?rlkey=vyrgh6jg8o8sto0osilc4177x&st=g2fnafn3&dl=0)
- [files.zip](https://www.dropbox.com/scl/fi/c953g0bv3q6qqynwbsn4b/files.zip?rlkey=lky4n5bofhqkyq3sz1cov2fp2&st=z2qu0fez&dl=0)

The submitted evidence records 20 answers, MSB-001 through MSB-020. Its included completeness report says all 20 files exist, are non-empty, and match the answer hashes. The aggregate hash of the 20 answer-file hashes is `b07629b45139c3faa892a9507651299cdad8627fb551543aa8600022dd486076`.

- Model label: Claude Sonnet 5.5, self-declared and not UI-verified.
- Time anchor: 2026-12-02 16:34:09 (Taipei); evidence generated at 17:30:58.
- Continuing conversation, memory enabled, one run, no Baseline, not blind, sampling parameters unknown.
- Does not count toward the formal 120 raw answers and is not an evaluator score.
- `files.zip` contains a nested `results.zip` and repeated `results/` evidence tree; it is classified as a packaging copy, not another independent run.

The archive's completeness report verifies file presence and hash consistency only. It does not score answer quality or prove answer truth.

## 7. Platform acceptance and rights status

- The creator confirms that real-platform installation and behavior acceptance is complete. This status is carried forward and is not being reopened. It is not universal certification for every platform or environment.
- The author's source-continuity statement has a recorded Dropbox Sign completion status. The signed PDF, signature image and authentication metadata remain private.
- Third-party source review cross-checked six source entries and did not identify substantial copied passages in the extracted RC1 package text reviewed. This is not a forensic plagiarism scan or legal opinion.
- The prior-publication CC BY-NC-SA layer is not retroactively withdrawn by the RC1 license. Reused protected expression must be handled under the rights and license terms applicable to that expression.
- RC1's root license and AC-01's separate license notice remain distinct.
- Rights status remains **CONDITIONAL CLEARANCE** until source-to-file and prior-license mapping is closed. The signed identity-continuity statement does not establish blanket rights clearance.

## 8. Stable release gates

1. Third-evaluator adjudication of MSB-007.
2. Written reconciliation of Evaluator B's declared 388 total versus 393 per-case sum and dimension-mean mismatch.
3. Reproducible evidence for paired Baseline / Skill-enabled runs and the three-round, 120-answer protocol before claiming full Benchmark completion.
4. Final source-to-file rights mapping, preserving the historic CC BY-NC-SA layer and AC-01's separate license.
5. Fresh SHA-256 of the exact final RC1 ZIP and validation of every package member.
6. Dated Stable approval only after applicable security, installation, evidence and rights gates close.

## 9. Public-disclosure boundary

This public register contains aggregate scores, revision history, limitations and public Dropbox links supplied by the creator. It intentionally does not mirror private benchmark answer keys, blind reviewer mappings, raw private responses, signed personal PDFs, credentials or private commercial materials.

**Interpretation:** RC1 is approved for Public Candidate exposure, not Stable approval. Conflicting summaries and open gates remain visible rather than being collapsed into an unsupported PASS claim.
