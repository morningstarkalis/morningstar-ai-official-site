# Documentation Release Record — Single-page Analysis

- **Date:** 2026-12-02 (Asia/Taipei)
- **Repository:** morningstarkalis/morningstar-ai-official-site
- **Record type:** Product documentation / technical documentation update
- **Application version:** No RC1 application version bump is asserted
- **Benchmark protocol:** Unchanged
- **Verification status:** Documentation committed; application source and endpoint not independently tested in this update

## What is documented

The official website and repository now describe the separate **Single-page Analysis** tab in the MorningStar RC1 Answer Generator & Evidence Exporter:

- One-off proposition/question input and example prompts.
- Four built-in MorningStar RC1 logical decomposition and validation instructions.
- Optional full-rules mode gated on a successfully verified SKILL.md.
- Server-side GEMINI_API_KEY usage through POST /api/quick-analyze.
- Default model selector: gemini-4-hydrogen.
- Additional selector values reported in the supplied specification: gemini-3.8-flash and gemini-2.5-flash.
- Right-side result and model-metadata display.
- Browser Blob downloads as .md and .txt.

## Preservation and benchmark boundary

The feature description states that the existing 120-response batch flow, SHA-256 validation, and local IndexedDB records remain unchanged. Single-page outputs are exploratory and are not inserted into the formal benchmark dataset or counted as answers.

The official website update records that statement as supplied product behavior, not as an independently completed regression test. No formal answer count, completed-answer record, or benchmark result has been changed by this documentation update.

## Model compatibility annotation

A dated note warns that Google developer-support guidance says requests using gemini-2.5-flash are routed to gemini-3.5-flash-lite effective 2026-12-01. The application should record the actual returned model metadata where available rather than assuming the selector string is the serving model.

Reference: [Google AI Developers Forum — Gemini 2.5 Flash migration notice (2026-11-02)](https://discuss.ai.google.dev/t/the-gemini-2-5-pro-option-in-ai-studio-has-disappeared/183556/320).

## Changed documentation surfaces

- Product and technical record: docs/technical/MorningStar-RC1-Single-Page-Analysis.md
- Public web guide: public/reports/morningstar-rc1-single-page-analysis.html
- Homepage feature section and navigation: public/index.html
- Repository overview: README.md
- This dated release record: docs/releases/2026-12-02-single-page-analysis.md
- Repository changelog: CHANGELOG.md

## Not included in this release record

- No change to the RC1 batch runner or 120-answer benchmark design.
- No change to SHA-256 validation behavior or IndexedDB schema.
- No public disclosure of the full built-in instruction text or protected Skill rules.
- No assertion that the application endpoint or deployed UI passed an independent code/security review.
- No application release-version bump or Stable certification.