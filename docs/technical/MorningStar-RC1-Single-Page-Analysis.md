# MorningStar RC1 Answer Generator & Evidence Exporter
## Single-page Analysis — Product & Technical Record

- **Record date:** 2026-12-02 (Asia/Taipei)
- **Product area:** MorningStar Skill Free Edition RC1 / Answer Generator & Evidence Exporter
- **Feature name:** Single-page Analysis（單頁分析）
- **Record type:** Product documentation and technical description
- **Evidence basis:** Feature specification supplied by the creator
- **Source-code review:** Not performed
- **Endpoint runtime test:** Not performed

> **Status boundary:** This record documents the implementation description supplied for the existing RC1 Answer Generator & Evidence Exporter. The official website repository does not contain the application source for this feature in the files inspected for this update. The presence of this document does not independently prove that the application build, server endpoint, model calls, browser downloads, or data-isolation guarantees have passed code review or runtime acceptance.

## 1. Feature overview

Single-page Analysis is a separate tab and analysis path inside the existing **MorningStar RC1 Answer Generator & Evidence Exporter**. It is intended for one-off exploratory reasoning on a proposition or question, without entering the formal 120-response benchmark queue.

The described flow is:

1. Enter an analysis proposition, or load an example question.
2. Inspect the built-in MorningStar RC1 four-part logical decomposition and validation instructions.
3. Choose the built-in instruction set, or switch to the full rules only when a SKILL.md that has passed the application's existing verification process is loaded.
4. Submit the request to the server endpoint **POST /api/quick-analyze**.
5. The server calls Gemini using the server-side **GEMINI_API_KEY**.
6. Display the returned analysis and model metadata in the right-hand result panel.
7. Download the result as Markdown (.md) or plain text (.txt) through browser Blob-based file downloads.

The exact wording of the four built-in instructions is not reproduced in this public record. The request-body schema, response JSON schema, timeout policy, retry policy, and exact metadata field names were not supplied and are therefore not invented here.

## 2. User interface and input scope

### Left panel — proposition and instructions

The described left-side panel provides:

- A text input for the analysis proposition.
- Example-question presets to help start a new analysis.
- A view of the four built-in MorningStar RC1 logical decomposition and validation instructions.
- An optional full-rules mode, available only after a SKILL.md that has passed the application's verification gate is loaded.

The full-rules switch should be gated by the verification result rather than by a front-end label or a user-editable checkbox alone. For reproducibility, an export or analysis record should identify which instruction mode was active and, where applicable, the verified SKILL.md digest.

### Right panel — result and metadata

After a successful response, the described right-side panel displays:

- The generated analysis result.
- The model metadata supplied by the application/provider response.
- A Markdown download action (.md).
- A plain-text download action (.txt).

The downloads are described as browser-side Blob downloads. A Blob-triggered download is a file-export mechanism; by itself it does not prove that the exported content has been hashed, signed, uploaded, or persisted in the benchmark's IndexedDB store.

## 3. Server boundary and API endpoint

**Endpoint:** POST /api/quick-analyze

**Credential boundary:** GEMINI_API_KEY is described as a server-side environment secret. It must not be placed in browser JavaScript, HTML, public configuration, local storage, IndexedDB, URL query parameters, or a Git repository.

The browser should submit only the required analysis input and allowed model/instruction selections to the application endpoint. The server should validate the input, select the configured model, call the provider, normalize the response, and return only the analysis and safe metadata needed by the interface.

This public record intentionally does not specify an assumed JSON request or response body because the actual endpoint implementation was not available for inspection in this repository update.

## 4. Model selection and provider-routing note

The feature specification supplied for this record lists:

| Selector role | Model identifier |
|---|---|
| Default | **gemini-4-hydrogen** |
| Additional option | **gemini-3.8-flash** |
| Legacy selector option reported by the app | **gemini-2.5-flash** |

**Important dated compatibility note — 2026-12-02:** Google developer-support guidance states that, effective **2026-12-01**, API requests addressed to **gemini-2.5-flash** are automatically routed to **gemini-3.5-flash-lite**. Therefore, the selector value gemini-2.5-flash must not be treated as proof that this is the model that actually served the request. Where the provider response exposes the effective model identifier, the application should preserve both the requested selector value and the returned/served model metadata.

Reference: [Google AI Studio model migration notice, quoted in the Google AI Developers Forum (2026-11-02)](https://discuss.ai.google.dev/t/the-gemini-2-5-pro-option-in-ai-studio-has-disappeared/183556/320).

Model availability, routing, billing, and quotas are provider-controlled and may change. A model listed in the app's selector is not a guarantee of access for every API project or account tier.

## 5. Separation from the formal 120-response benchmark

The feature specification states that adding Single-page Analysis does not modify the existing batch workflow, SHA-256 validation, or local IndexedDB records.

The intended data boundary is:

| System path | Purpose | Formal benchmark count |
|---|---|---:|
| Existing batch workflow | Executes the predefined Baseline and Skill-enabled cases and preserves resumable progress | Counts only qualifying, successfully completed benchmark answers under the existing protocol |
| Single-page Analysis | One-off exploratory analysis of a proposition/question | **0** |
| Failure records | Records provider, transport, parsing, or validation failures separately | **0** |

Single-page Analysis outputs must not be inserted into the formal 120-answer dataset, used to replace failed benchmark slots, or treated as Baseline/Skill-enabled benchmark evidence. The existing formal design remains 20 questions × 2 conditions × 3 rounds = 120 planned answers.

The described preservation of IndexedDB and SHA-256 verification is a feature requirement supplied for this record; a source-level regression test has not been performed as part of this documentation update.

## 6. Error handling and evidence discipline

A failed provider request, invalid response, non-JSON proxy page, quota exhaustion, or temporary service unavailability must remain a failure state. An HTTP 200 status alone is insufficient if the response body is not the expected valid payload.

At minimum, the UI and backend should distinguish:

- Provider errors such as HTTP 429 (RESOURCE_EXHAUSTED) and HTTP 503 (UNAVAILABLE).
- Transport or proxy responses that do not match the expected API format.
- Invalid or incomplete response parsing.
- Successful analysis responses.

Failures must not be rendered as completed analysis or benchmark answers. For support and reproducibility, retain safe diagnostic metadata while redacting API keys, full prompts where protected, and other secrets.

## 7. Recommended acceptance checks

The following checks are recommended before describing the feature as independently tested:

1. Confirm the Single-page Analysis tab does not mutate the batch queue, completed-answer records, or IndexedDB benchmark stores.
2. Confirm the existing SHA-256 verification path produces the same result before and after the feature is used.
3. Confirm that a modified or unverified SKILL.md cannot enable full-rules mode.
4. Confirm the browser never receives or logs GEMINI_API_KEY.
5. Confirm the backend endpoint validates inputs and returns safe, well-formed response metadata.
6. Test successful results and the 429, 503, timeout, invalid-JSON, and HTML-proxy failure paths.
7. Confirm .md and .txt downloads match the displayed analysis and do not silently alter its text.
8. Confirm each Single-page Analysis result is excluded from the formal 120-answer count.

## 8. Release and verification status

This entry is a **documentation integration record**, not a new RC1 application binary, not a change to the formal benchmark protocol, and not a declaration that the API endpoint or browser UI has passed independent verification.

The official website repository now provides a public product/technical explanation and a dated release-history entry. The application source repository and deployed application URL were not identified in the repository search performed for this update. A future implementation audit should link the exact application commit, build identifier, and test evidence.

---

## English summary

Single-page Analysis is a separate exploratory workflow in the MorningStar RC1 Answer Generator & Evidence Exporter. It accepts a single proposition, exposes four built-in logical decomposition/validation instructions, optionally enables full rules after a verified SKILL.md is loaded, and calls the server endpoint POST /api/quick-analyze using a server-side GEMINI_API_KEY. Results and model metadata are shown in a right-hand panel and can be exported as .md or .txt through browser Blob downloads.

Per the supplied feature specification, this addition leaves the existing 120-response batch workflow, SHA-256 verification, and local IndexedDB records unchanged. Single-page outputs are exploratory and count as zero formal benchmark answers.

This repository update documents the supplied specification. It does not claim that the application source, endpoint, or deployed runtime has been independently audited or tested.