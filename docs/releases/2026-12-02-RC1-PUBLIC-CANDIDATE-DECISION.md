# MorningStar Skill Free Edition RC1 — Public Candidate Release Decision

**Date:** 2026-12-02 (Asia/Taipei)  
**Creator:** 陳晨星（Morning Star KaLis / Taiwan KaLis）  
**Release:** MorningStar Skill Free Edition 0.1.0-rc.1  
**Decision:** **PUBLIC CANDIDATE — ADOPTED**  
**Stable:** **NOT APPROVED — FINAL GATES OPEN**

## 1. Formal decision

RC1 is formally positioned for public-candidate release as of 2026-12-02. It may be publicly introduced, downloaded, installed, and evaluated by external users under the package's own license and notices.

This decision does not declare RC1 Stable, certify a complete Benchmark PASS, or represent that all legal and rights-clearance work is complete.

Required public label:

> **MorningStar Skill Free Edition 0.1.0-rc.1 — Public Candidate (Not Stable)**

## 2. Product boundaries

| Product layer | Purpose | Current status |
|---|---|---|
| Official Website | Public information, theory, product entry points, research and release records | Public |
| Historical Free Skill v3.1.0 | Separately released historical artifact | Existing release; original CC BY 4.0 notice remains unchanged |
| Free Skill 0.1.0-rc.1 | Installable candidate package | Public Candidate; not Stable |
| Commercial Suite | Separate commercial product line | Planned; not for sale; no commercial grant is created here |

The RC1 root license, NOTICE and AC-01's separate license notice must be read together. This decision creates no new commercial license and does not override third-party or component-specific license terms.

## 3. Evidence status

### Completed or recorded

- **Platform acceptance:** the creator confirms that real-platform installation and behavior acceptance is complete. This decision carries that status forward and does not request a repeat installation.
- **Author-source continuity statement:** Dropbox Sign completion is recorded. The signed PDF and authentication metadata remain in the creator's private evidence archive and are not mirrored to public GitHub.
- **Third-party source review:** six cited source entries were cross-checked and the extracted RC1 package text was screened for substantial third-party copied passages. This is not a forensic plagiarism scan or legal opinion.
- **Supplemental Claude response sample:** the submitted archive includes 20 answer files; its included completeness report states that all 20 files are present, non-empty, and match the answer hashes. The sample is non-blind, one-run, memory-enabled, without Baseline, and is not counted among the formal 120 raw answers.
- **ChatGPT revised evaluator report:** 393/400 (98.25%), 20/20 cases, and zero observed critical failures. This is one AI evaluator's score, not a human expert or industry certification.
- **Gemini evaluator B:** 20 per-case scores are available. Its summary total and dimension averages do not reconcile with the per-case arithmetic and remain pending clarification.

### Important limitations

- EVALUATOR-B declares 388/400, but its 20 per-case totals add to 393/400. Its declared dimension means (D1 3.85, D2 4.00, D3 3.70, D4 4.00, D5 3.85) differ from recalculated values (D1 3.90, D2 4.00, D3 3.75, D4 4.00, D5 4.00). The original summary is preserved rather than silently overwritten.
- EVALUATOR-C's initial report scored 391/400 with one CF-01 at MSB-018. The revised report increases the score to 393/400, changes MSB-018 from 16/20 to 18/20, changes D3 from 0/4 to 2/4, and withdraws CF-01. The correction explains that the PMIDs point to real, topic-relevant studies; author/year attribution and effect-size wording remain inaccurate, but the evaluator concluded that this did not establish fabricated research. Both initial and revised records are preserved.
- After the ChatGPT revision, only MSB-007 retains a two-point disagreement (Gemini B 20/20 vs ChatGPT C 18/20). Under the current rubric, this requires a third evaluator's adjudication. MSB-018 is now 19/20 vs 18/20, with no CF-01 observed by either evaluator.
- EVALUATOR-A is an earlier context-limited Gemini diagnostic: 9 of 20 prompts were fully available; 11 had missing or incomplete prompt context. Its mean is informational only and is not combined with 400-point scores.
- The revised ChatGPT assessment is one evaluator, one response per question, without Baseline or repeated runs. It does not prove causal improvement, stability, or generalization.
- The formal 120-answer target requires the paired Baseline / Skill-enabled and three-round protocol. The evidence summarized here does not certify completion of that full protocol.
- Rights status remains **CONDITIONAL CLEARANCE**. The signed identity-continuity statement is not a blanket legal clearance of every reused expression or component. The prior-publication CC BY-NC-SA layer and the separate AC-01 license must be preserved.
- The exact binary SHA-256 of the final distributable RC1 ZIP must be freshly calculated and compared with the published checksum before Stable approval.

## 4. Stable release gates

1. Independent third-evaluator adjudication of MSB-007 under section 5 of the existing rubric. Preserve both original scores and the adjudication rationale.
2. Written reconciliation of EVALUATOR-B's 388 declared total versus the 393 per-case total and its dimension-average mismatch.
3. Preserve the MSB-018 correction and CF-01 withdrawal in the authoritative evidence history without deleting the initial report.
4. Complete and document the paired Baseline / Skill-enabled repetitions and required 120 raw answers before claiming full Benchmark completion.
5. Final source-to-file rights mapping, preserving the prior CC BY-NC-SA grant and AC-01's separate license.
6. Recalculate SHA-256 for the exact final downloadable ZIP and validate every package member.
7. Publish a dated Stable approval record only after applicable security, installation, evidence and rights gates close.

A high percentage score cannot override an open release gate. Do not claim Stable, full Benchmark PASS, zero hallucination, error-free operation, or full legal clearance on the basis of the current evidence.

## 5. Public records

- [Public evidence register](2026-12-02-RC1-PUBLIC-EVIDENCE-REGISTER.md)
- [Evidence page](https://morningstar-ai-official-site.morningstarkalis.workers.dev/reports/morningstar-rc1-public-candidate-evidence.html)
- [Official website](https://morningstar-ai-official-site.morningstarkalis.workers.dev/)
- [Public website repository](https://github.com/morningstarkalis/morningstar-ai-official-site)

Private raw answers, benchmark answer keys, reviewer identity mappings, signed personal PDFs, credentials and private commercial material are not mirrored into this public repository.
