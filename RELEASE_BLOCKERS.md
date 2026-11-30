# MorningStar Release Blockers & Acceptance Gates

**As-of:** 2026-11-30 (Asia/Taipei)  
**Candidate under review:** MorningStar Skill v3.1.2 RC8 Public Non-Commercial  
**Current state:** Draft PR #2 updated; RC8 remains a non-downloadable candidate. The official website and historical v3.1.0 page are deployed, but RC8 has no Production download route or Stable-release approval; no candidate D1 migration has been applied to Production.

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


