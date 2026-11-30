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


## 2026-12-01 RC8-first correction

### Platform acceptance

The user confirms that RC8 has already been installed and used to answer the questionnaire in Claude AI web, Gemini and GPT. Do not request repeat tests. Claude and GPT output artifacts exist in the Library; a separate Gemini output artifact was not found in the accessible Library during this review, so do not invent a report or hash. Codex was not tested and is not a blocker for this public Skill line; do not claim Codex acceptance.

### Public Skill membership portal

The current PR #2 head had a real CI failure: the public homepage still contained the legacy Skill account/login/order portal, contrary to the no-login Free Skill policy. The feature branch remediation replaces that portal with a no-login Free Skill information section and leaves Model Series at its separate /model.html entry. It removes the legacy form/endpoint handlers from the public homepage while retaining the public published-release catalog. This remediation must pass CI and Preview checks; it is not Production deployment or D1 authorization.

### Rights/source correction

Crosswalk v1.5 restored the Chapter 09 and Chapter 11 single-article canonical permalinks. The earlier C09 missing-permalink statement is stale. Creative Commons confirms non-exclusive licensing and dual licensing by the same rightsholder for their own controlled expression; do not overstate BY-NC-SA/BY-NC-ND incompatibility. AI/third-party material is still not automatically covered.

### Staging boundary

Cloudflare D1 Export API generated a completed SQL export for Staging D1 74cd1491-8d8b-4e56-8ab8-69839ccc60e8, but the signed R2 download could not be retrieved through the current tool route. No local SQL bytes/hash have been captured. Migration 0010 remains unapplied to Staging; no Production Worker/D1/Secrets changed. Keep migration blocked until local backup is downloaded, hashed, inspected and retained.

### Current release posture

Do not count the user's Claude/Gemini/GPT tests as outstanding. Do not conflate Preview D1 0010 with Staging migration 0010. Do not call export task completion a verified local backup. Stable 3.1.2 remains HOLD pending final Layer A rights-holder sign-off, AI/third-party exception separation, private Git-history security scan, Staging backup + Migration 0010 + anonymous HTTP/download acceptance, and explicit Production release approval.


## 2026-12-01 Post-fix Staging and HTTP verification

**Feature branch latest documentation commit:** `b5d2fc6ff6b13e218d8df52c6fca5b9b348319d5`  
**PR #2:** Open / Draft / Unmerged. No merge or Production deployment performed.

### Public Skill portal correction

- [x] `public/index.html` no longer contains `<section id="account">`, `ms-auth-form`, `ms-bootstrap-form`, `/api/orders`, or `/api/auth/` references.
- [x] It retains `GET /api/public/skill/releases` for the no-login public Skill catalog.
- [x] It retains the independent `/model.html` Model Series entry and states that the public Skill requires no account.
- [x] Anonymous Browser Rendering of the Staging homepage returned HTTP 200, title `MorningStar AI — Logic Beyond Learning`; the rendered HTML contains the public catalog reference and separate Model Series entry, and none of the legacy membership portal markers above.

### Staging Worker deployment

- [x] Worker build `17f26cf1-6a87-4a2f-8d69-4d0703e0a492` for commit `fb82fdc737f08b2cbc5f2e5a0c1e6481e26a2fe0` completed successfully using `wrangler.staging.jsonc`; Worker Version `826f00ff-f23c-4215-9e8a-c72db551d853`.
- [x] After the attribution correction commit, Worker build `53cb7016-2fbd-4a6f-87f4-23e36fc881c6` for `b5d2fc6ff6b13e218d8df52c6fca5b9b348319d5` completed successfully; Worker Version `2281e684-25ef-4ede-81b7-4554ca0fece4`. The build log states no updated static assets needed upload.
- [x] Both builds used the Staging D1 binding `morningstar-membership-staging-v311`; Model Series, order requests, processor DPA, cross-border, privacy retention and consumer terms flags were all `false`.
- [x] No Staging D1 migration was run by these Worker deployments.

### Anonymous Staging API checks

- [x] `GET /api/public/skill/releases`: HTTP 200; `authentication_required=false`; `stable_releases=[]`; current catalog contains RC7 as `candidate` with `downloadable=false`.
- [x] `GET /api/public/skill/download/3.1.2-rc.8`: HTTP 404 with `No published stable Skill release exists for this version`. This is the expected guard for an unpublished candidate.
- [ ] RC8 is not yet present in the Staging catalog: Migration 0010 remains unapplied. Do not infer that the Preview D1 candidate row is already present in Staging.

### Pages versus Worker scope

Cloudflare Pages Preview for commit `b5d2fc6ff6b13e218d8df52c6fca5b9b348319d5` also completed successfully. Its build command is `node scripts/build-pages-site.mjs` and its output directory is `dist`, an allow-list that currently emits only the historical v3.1.0 page. Therefore that Pages check does not replace the Staging Worker homepage/API checks above.

### GitHub Actions limitation

- The latest completed GitHub Actions validation run found for this feature branch is run `46446612822`, whose actual `head_sha` is `e24ed3a1e429959f8ae522129a9f924a39c6f160`. It failed at `legacy Skill member portal must be removed` because that older source still contained the legacy account UI.
- No completed GitHub Actions run was found with the later feature branch commits `fb82fdc...` or `b5d2fc6...`. The source and Staging runtime checks now confirm that the old portal is removed, but **the current PR head's GitHub Actions validation remains unverified**. Do not mark CI as PASS.
- PR #2 remains Draft and unmerged. Do not merge based only on Worker/Pages deployment or manual source assertions.

### Remaining release blockers

Stable publication remains HOLD pending: final rights-holder decision for rights-controlled Layer A expression and explicit exclusions for AI/third-party material; full private Git refs/history security scan and old-key disposition evidence; locally downloaded, hashed and inspected Staging SQL backup; safe Staging Migration 0010 and post-migration read-only assertions; latest-head GitHub Actions pass; and explicit Production release approval.
