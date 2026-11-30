# MorningStar Release Blockers & Acceptance Gates

**As-of:** 2026-11-30 (Asia/Taipei)  
**Candidates:** MorningStar Skill v3.1.2 RC8 and RC9 Public Non-Commercial  
**Current state:** Draft PR #2 updated; RC8 and RC9 remain non-downloadable candidates. The official website and historical v3.1.0 page are deployed, but no RC8/RC9 package has a Production download route or Stable-release approval; no candidate D1 migration has been applied to Production.

## Verified Draft/Preview implementation status — 2026-11-30

- [x] Exact RC8 package and 18 pending file-level records registered in Draft PR #2.
- [x] GitHub Actions validation, Cloudflare Pages Preview, Cloudflare Worker Preview and Staging Worker build/deploy pass on current commit `710c264ee0f849ed845d3d9cd709b0802bb76bff`.
- [x] RC8 candidate migration 0010 applied and read-only verified in isolated Preview D1 only; 18/18 rights assets remain pending, release path is NULL, candidate status remains non-downloadable, no review approval or published release exists.
- [ ] Preview HTTP smoke capture for `/api/public/skill/releases` and the RC8 download route remains outstanding. Do not equate a successful build or database assertions with a live HTTP test.
- [ ] Staging D1 migration 0010 remains unapplied; use the existing Staging runbook's backup and direct-API safeguards. Production remains untouched.

## P0 — Must close before public Stable Skill release

- [ ] Complete source and rights decisions for all 18 RC8 package members against the exact package SHA-256 `855fc42fed9f987555a0527a413bfc12c21c0e4b88504a04eafeca41cb3af303`.
- [ ] Reconcile the existing WordPress source archive and v2.2 source chain with RC8's per-file source/contribution matrix. Preserve the article-level license of every historical WordPress work; do not infer one site-wide license.
- [ ] Review Chapter 09 and Chapter 11 source-expression relationships, including their historical CC BY-NC-SA 4.0 notices, against the RC8 Layer A terms. Obtain qualified legal review or exclude/rewrite material whose rights basis is not established.
- [ ] Preserve AC-01 as a separate inherited Layer B module with its own CC BY-NC-ND 4.0 notice; do not merge its notice into the general Layer A grant.
- [ ] Resolve third-party quotations, references, images, and AI-assisted/mixed expression or explicitly exclude the affected material from the exact release package.
- [ ] Complete full private Git repository/ref/history secret scanning, remediation, old-key rotation/revocation evidence where applicable, and clean re-scan.
- [ ] Complete clean-install acceptance for the exact RC8 package and supported surfaces. Claude.ai and Claude Code user tests are already reported complete; do not rerun merely to recreate evidence. Codex is not a mandatory release blocker and is not claimed as tested.
- [ ] Preserve the historical v3.1.0 CC BY 4.0 release/grant record. RC8 terms must not be applied retroactively.
- [ ] Record the rights, security, and installation gate decisions against the exact RC8 ZIP SHA-256 before enabling a stable public download.

## Engineering implementation in Draft PR #2

The following implementation changes are present on `feature/two-product-lines-public-nc`. They do not, by themselves, constitute Production acceptance:

- [x] Public MorningStar Skill and private/commercial Model Series are separate product lines.
- [x] Public Skill access does not require member login.
- [x] Candidate release pages are non-downloadable unless a release is explicitly marked published.
- [x] Exact RC8 package identity and 18 file-level pending-rights records are represented by migration `0010_rc8_candidate_inventory.sql`.
- [x] Release validator checks the RC8 package SHA, 18 pending rights records, archived/non-commercial-disabled product state, candidate status, and absence of a rights approval record.
- [x] GitHub Actions validation run `46372064994` passed on commit `6031f95d720a37c6c8b7ea54efdac97e4faa7f59`.
- [x] Cloudflare Workers Builds deployed that same commit successfully to the isolated Staging Worker; Staging only, using `wrangler.staging.jsonc` and the Staging D1 binding.
- [ ] Staging D1 candidate inventory migration `0010` remains pending. The existing Staging D1 must not use `wrangler d1 migrations apply`; first retain and hash a local D1 export, then apply only the reviewed SQL through the approved D1 API procedure and verify read-only queries.
- [ ] Staging HTTP/browser smoke tests against the newly deployed branch head remain to be recorded. A successful build/deploy is not an HTTP acceptance test.
- [ ] Resolve the remaining feature-specific Cloudflare Workers Build / trigger status and confirm the final PR head's build state before PR merge.
- [ ] Keep PR #2 Draft and unmerged until rights/security gates and the publication path are accepted.

## P0 — Must close before enabling public signup or commercial Model Series

- [ ] Publish and review Taiwanese PDPA privacy notice and data map.
- [ ] Map processors, subprocessors, cross-border locations, DPA and security measures.
- [ ] Establish data retention/deletion schedule and fully evidenced privacy-request lifecycle.
- [ ] Configure and prove administrator MFA enrollment, recovery, replay prevention and enforcement before Production cutover.
- [ ] Complete independent security review, SAST/SCA/DAST, penetration testing and backup restoration.
- [ ] Review actual consumer terms, contracts, settlement, refund/cancellation, support and tax requirements.
- [ ] Configure a real model inference service only after model rights, security, runtime and operational readiness are verified. The current gateway is not a deployed AI model.

## P1 — Market-specific applicability

Assess privacy, consumer, AI governance, accessibility, export-control and tax requirements in every intended market before offering the commercial Model Series there.

## Go / No-Go rule

A public Stable Skill release requires an exact, rights-reviewed package and a verified public download route. A Stable release must not be inferred from a successful ZIP hash, CI workflow, or Staging deployment. Model Series commercial activation has separate and stricter gates.

**Current decision:** RC8 is an integrity-verified, installable candidate; it is not yet rights-cleared or approved for a Stable public download. The live model benchmark is separate research and does not block the Skill release; it only limits performance/superiority claims.


## Current RC9 and Pages deployment boundary addendum — 2026-11-30

### RC9 package integrity (candidate only)

- [x] Reconstructed the exact RC9 ZIP from the 18 feature-branch Base64 segments and verified 49,085 bytes plus outer SHA-256 `cc878c636e46b35665d7089f975ae1f50d0fcae52e4da03fad1ac9b3877dc1c3`.
- [x] Parsed the ZIP and confirmed 19 archive entries (18 payload members plus `SHA256SUMS.txt`).
- [x] Compared all 18 internal `SHA256SUMS.txt` records to extracted member bytes: 18/18 match, zero missing entries.
- [x] Compared all 19 migration 0011 `asset_sha256` values to the exact archive members: 19/19 match, zero mismatches, zero missing package members.
- [x] Corrected the narrative `evidence_reference` text in the `rc9-sha256sums` migration row. Its `asset_sha256` was already correct; only the narrative reference had incorrectly repeated the SKILL.md hash. The package bytes and all member hashes were not changed.
- [ ] All 19 RC9 file-level rights records remain `pending_review`; no rights approval or passed release gate exists. RC9's product remains archived/non-commercial and its `skill_releases.file_path` remains NULL.

Evidence: [RC9 package integrity audit](RC9_PACKAGE_INTEGRITY_AUDIT_2026-11-30.md) and [RC9 candidate inventory](RC9_PREVIEW_CANDIDATE_INVENTORY_ACCEPTANCE_2026-11-30.md).

### Cloudflare Pages static-output exposure and remediation

- [x] Verified an actual Preview exposure: with repository-root output `.`, a feature-branch Pages Preview returned the RC9 Base64 archive segment at `/public/release-parts/rc9/part00.txt`. This was a Pages static-asset path separate from the Worker API route.
- [x] Added `scripts/build-pages-site.mjs`, which recreates `dist` from an explicit allow-list containing only `v3.1.0/index.html`, and configured the Pages project to run that script with `dist` as its output directory.
- [x] Preview browser verification returned HTTP 200 for `/v3.1.0/` and HTTP 404 for the RC9 segment, repository-root path and internal build-script path.
- [x] Production Pages was deployed with the `dist` allow-list. Its historical v3.1.0 page remains available; candidate segment and internal repository paths return 404.
- [x] Deleted 221 older feature-branch Preview deployments that had used repository-root output. All deletion requests succeeded; the previously tested exposed Preview deployment ID no longer exists.
- [x] The current feature-branch Pages Preview uses `dist` and completed successfully; the current Production Pages configuration also uses `dist`.

**Visibility limit:** the GitHub repository and feature branch remain public. RC9's 18 Base64 source segments are still visible on GitHub and can be retrieved from the public repository history. The Pages allow-list protects this Pages deployment surface; it does not privatize GitHub or erase public Git history. The homepage now states that RC8/RC9 candidate packages are visible in the public GitHub source branch, are not approved Stable releases, and are not offered as official website downloads.

### Current branch and Production state

- PR #2 remains Draft, open, unmerged and mergeable.
- Feature branch is synchronized with main (0 commits behind at this addendum).
- Current branch Pages Preview build is successful and uses `dist`.
- The official Worker homepage is deployed; live Browser Rendering confirms one Free Skill section, v3.1.0 link, authorship/CC register link, music section, and accurate RC8/RC9 candidate disclosure. No RC9 ZIP download link is present.
- No Production RC8/RC9 D1 migration, rights approval, Stable release record, or candidate download route was created.

### Chapter 09 / Chapter 11 source comparison boundary

The existing `MorningStar_RC8_Chapter09_11_Comparison_Matrix_2026-11-30.csv` is an RC8 matrix, not an RC9 legal clearance. RC9's SKILL.md SHA-256 (`8898bbd...`) differs from RC8's (`699be01f...`), so the RC8 similarity findings must not be transferred to RC9 without a new comparison.

The prior matrix records: Chapter 09 C09-01 as a near-translation lead with adaptation status unresolved (P1); Chapter 09 AI collaboration clues without sentence-level attribution (P1); Chapter 11 C11-01 as strong conceptual correspondence but not proof every sentence is adapted (P1); and Chapter 11 ChatGPT livestream disclosure as a contribution-chain clue, not sentence-level authorship proof. It also records that the original manuscript DOCX/EPUB bytes were not located in the Library during that review and that Chapter 09's public permalink could not be recovered from the post-ID record.

The RC9-specific comparison and closure requirements are recorded in [RC9 Chapter 09 / Chapter 11 Source Comparison Status](RC9_CHAPTER09_11_SOURCE_COMPARISON_STATUS_2026-11-30.md). Until the exact RC9 text is mapped against source expression and available AI/human contribution evidence, these rights items remain pending; do not treat RC8 source findings as RC9 clearance.
