# P0 Release Visibility and Download Audit — 2026-11-30

## Status

This record separates live visitor checks, GitHub repository visibility, candidate inventory evidence, and release approval. A passing HTTP check or checksum is not a rights decision.

## Public visitor checks (no cookies or account credentials supplied)

| Resource | Check | Result |
|---|---|---|
| Official Worker homepage | Cloudflare Browser Rendering | HTTP 200; title `MorningStar AI — Logic Beyond Learning` |
| Author / CC register | Cloudflare Browser Rendering | HTTP 307 from `/authors-and-cc.html` to `/authors-and-cc`, then HTTP 200 |
| Pages v3.1.0 landing page | Cloudflare Browser Rendering | HTTP 200; title `MorningStar Skill v3.1.0｜免費公開版` |

The Pages landing page links to the v3.1.0 canonical `SKILL.md`. The existing link was a GitHub `blob` page, not a direct raw file; this patch changes it to a pinned raw URL at commit `4aa61adf44edeb35c7ece0760fcf6cbb708060bd` and adds a download filename. The Pages landing page itself is not the ZIP file.

## Exact currently listed public file

- Product: MorningStar Skill v3.1.0
- File: `skills/morningstar-skill-v3.1.0/SKILL.md`
- Version in frontmatter: `3.1.0`
- License in frontmatter: `CC-BY-4.0`
- UTF-8 size: 10,211 bytes
- SHA-256: `d5405cb7e55a7ff99e67089b3da52f24d7dea27df7513d8bba9cc7a7adeb3e3`
- Git blob SHA-1: `033b44d4c6f2b7eab17691f167e83d0d2a735a69`
- Pinned raw URL: https://raw.githubusercontent.com/morningstarkalis/morningstar-ai-official-site/4aa61adf44edeb35c7ece0760fcf6cbb708060bd/skills/morningstar-skill-v3.1.0/SKILL.md

The byte count and SHA-256 were computed from the exact GitHub main-branch file content retrieved at the commit above. The pinned raw URL was then fetched through an unauthenticated browser: HTTP 200, `Content-Type: text/plain; charset=utf-8`, and the returned text displayed frontmatter `version: 3.1.0`. The Pages branch Preview v3.1.0 page also returned HTTP 200 and rendered the pinned raw URL with a download filename.

## Repository visibility

- `morningstarkalis/MorningStar-First-Principles`: GitHub API returned `private: true`, `visibility: private`.
- `morningstarkalis/morningstar-ai-official-site`: GitHub repository is Public. This is the Pages/website code repository, not the private core repository.

## Candidate state — do not call public Stable releases

| Candidate | ZIP size | SHA-256 | File-level rights state | Current conclusion |
|---|---:|---|---|---|
| v3.1.2 RC8 | 41,645 bytes | `855fc42fed9f987555a0527a413bfc12c21c0e4b88504a04eafeca41cb3af303` | 18/18 pending_review | Package preflight and Preview inventory checks passed; rights approval and full release gates remain incomplete. |
| v3.1.2 RC9 | 49,085 bytes | `cc878c636e46b35665d7089f975ae1f50d0fcae52e4da03fad1ac9b3877dc1c3` | 19/19 pending_review | Package-byte integrity audit passed; RC9-specific source comparison and release gates remain incomplete. |

## Material exposure finding

The public website repository's `feature/two-product-lines-public-nc` and `publish/benchmark-2026-11-30` branches each contain 18 RC9 Base64 package parts at `public/release-parts/rc9/part00.txt` through `part17.txt`. A current branch-tree comparison confirms that all 18 corresponding Git blob SHAs match exactly across the two branches; either branch contains the same reconstructable candidate archive. The Cloudflare Pages allow-list prevents those files from being deployed as Pages static assets, and `public/.assetsignore` excludes them from Worker static-asset uploads, but **neither control makes the GitHub repository or branches private**, and neither erases content from Git history. A GitHub-source cleanup/history remediation must be handled separately; this documentation patch does not change repository visibility or rewrite history.

## Release policy

1. v3.1.0 remains the only listed historical free public release and keeps its historical CC BY 4.0 notice.
2. RC8 and RC9 are separate candidates, not formal or Stable public releases.
3. Each candidate requires its own completed rights scope, testing, security/installation review, and explicit release approval.
4. ZIP integrity, source attribution, or a checksum does not substitute for a completed rights review.
5. No candidate ZIP public download link is to be advertised before its version-specific release gates are complete.

## Scope of this patch

This patch changes public wording and pins the v3.1.0 single-file download target. It does not change GitHub repository visibility, remove RC9 parts from public Git history, change D1 rights status, or grant approval to RC8/RC9. The RC9 public GitHub source exposure remains an open P0 remediation item.
## Workers Preview build configuration follow-up

The first Workers Builds run for this documentation PR failed before deploying a Preview because Wrangler 4.169.1 requires a top-level `previews` configuration block for `npx wrangler preview`. This was a configuration precondition, not an application build error.

The follow-up patch adds a `previews` block in `wrangler.jsonc` with all six commerce/privacy/legal feature flags explicitly set to `false`, and binds `DB` only to the isolated `morningstar-membership-preview` database (`4cb678c5-a9a3-4d81-acc4-634e06a6affc`). The top-level Production D1 binding remains unchanged (`morningstar-membership`, `028ea21c-486b-47af-8fec-b929d81f7045`). No D1 migration, schema write, production binding change, or production deploy is performed by this configuration edit.

Cloudflare documents that `previews` settings do not inherit production settings and recommends separate test resources for D1 Preview bindings. The follow-up Workers Preview build result must be checked before treating this PR's Worker preview as passing.

## Worker static asset exclusion

The RC9 source parts are inside the Worker's configured static asset directory (`public/`). The Preview build was cancelled before upload after this separate exposure path was identified. The follow-up adds `public/.assetsignore` with `release-parts/`, using Cloudflare Workers Static Assets' documented `.assetsignore` mechanism. The subsequent official Worker Preview build completed successfully. Its build log reported: `Read 4 files from the assets directory /opt/buildhome/repo/public`; only `/authors-and-cc.html` and `/index.html` were uploaded. No `release-parts/` asset appeared in the upload list. The Worker Preview hostname responded with HTTP 302 to Cloudflare Access login for an unauthenticated browser. The GitHub branch and history remain public regardless of this deployment exclusion.

## Direct anonymous source and Pages path checks

- On 2026-11-30, the RC9 part file on `feature/two-product-lines-public-nc` returned HTTP 200 to an unauthenticated browser with `Content-Type: text/plain; charset=utf-8`; the response contained the Base64 package fragment. On 2026-12-01, GitHub branch-tree enumeration confirmed the same 18 parts exist on both `feature/two-product-lines-public-nc` and `publish/benchmark-2026-11-30`, with all 18 corresponding Git blob SHAs identical. The GitHub connector retrieved `part00.txt` contents from both branches. A fresh anonymous Browser Rendering retry on 2026-12-01 was rate-limited (HTTP 429), so this addendum does not claim a new anonymous HTTP 200 on that date.
- The latest Pages branch Preview (`https://7e2fde8f.morningstar-skill-v3-1.pages.dev`) returned HTTP 404 for `/release-parts/rc9/part00.txt`. The Pages build allow-list remains effective for the Pages deployment.
- The latest Pages branch Preview v3.1.0 download landing page returned HTTP 200 and displayed the pinned raw v3.1.0 URL with the download filename. The pinned raw file URL returned HTTP 200 with `Content-Type: text/plain; charset=utf-8` and frontmatter `version: 3.1.0`.

## Additional CI issue outside the official Worker Preview

The same PR head also triggered a separate Cloudflare Worker named `feature-two-product-lines-public-n`. That separate build failed because its configured Cloudflare Build Token belongs to a user who has left the organization and is no longer valid. This is not the `morningstar-ai-official-site` Worker Preview build: the latter completed successfully. The orphaned token/trigger remains an independent CI maintenance issue and was not changed by this P0 patch.

## PR / production deployment state

PR #5 was merged on 2026-11-30 into `main` as merge commit `2a991e4d1d1dce0f3722cde885cf74fe7e29ab4c`.

- Cloudflare Pages Production: deployment `f1a09ba6-30d3-473b-81b7-29600f251f2c`, commit `2a991e4`, queued / initialize / clone / build / deploy all succeeded.
- Cloudflare Worker Production: build `3a9c399e-37c9-4394-9ded-e39b1f9fad8a`, commit `2a991e4`, outcome `success`; live homepage and author/CC page both returned HTTP 200 to an unauthenticated browser.
- Pages production v3.1.0 download landing page returned HTTP 200 and renders the pinned raw URL with `download="MorningStar-Skill-v3.1.0-SKILL.md"`.
- The pinned raw v3.1.0 file URL returned HTTP 200 before deployment with `Content-Type: text/plain; charset=utf-8` and frontmatter `version: 3.1.0`; exact file size and SHA-256 are documented above.
- The production Worker returned HTTP 404 for `/release-parts/rc9/part00.txt`, confirming the candidate fragment is not served as a Worker static asset.
- A separate Cloudflare Worker `feature-two-product-lines-public-n` had an unrelated failed Preview build because its configured Build Token belongs to a departed organization member. It is not the official site Worker and does not change the successful production build above.

The GitHub RC9 source fragment remains reachable from the public GitHub branch/raw URL (HTTP 200). Deployment 404s do not conceal the public GitHub repository or erase Git history. That repository/history exposure remains open and requires a separate decision on repository visibility and/or history remediation.
## Revalidation — 2026-12-01 (Asia/Taipei)

### Current repository state

- Current `main` commit: `27f20971ba7556609fbe36d4dded5504d74de4d6`.
- GitHub API repository metadata: `morningstarkalis/morningstar-ai-official-site` is Public; `morningstarkalis/MorningStar-First-Principles` is Private.
- PR #5 remains merged.
- The current branch listing contains 11 branches, including the P0 follow-up branch `fix/p0-two-branch-exposure-2026-12-01`. The RC9 `release-parts` directory is not present in the `main` tree; it is present in two other Public branches: `feature/two-product-lines-public-nc` and `publish/benchmark-2026-11-30`.
- Each of those two branches contains 18 files (`part00.txt`–`part17.txt`). A tree-object comparison confirms all 18 Git blob SHAs are identical across the branches. The GitHub connector retrieved the Base64 content of `part00.txt` from both branches.
- The current 11-branch tree scan found no `public/release-parts/rc8/` fragments or RC8 ZIP file path in those branches. The separate RC8 candidate inventory still records `file_path=NULL`, 18/18 file-level rights rows `pending_review`, and zero rights approvals. This is a branch-tree scan, not a claim about every possible external copy or GitHub account.

### Fresh visitor and deployment checks

- Official Worker homepage: HTTP 200; current page states the core repository is Private, the website repository is Public, and RC8/RC9 are candidates only.
- Official author/CC page: HTTP 200; current page displays the RC8 and RC9 candidate hashes and pending rights counts.
- Pages Production v3.1.0 page: HTTP 200; title identifies v3.1.0 and its download control points to the pinned Raw URL with the `MorningStar-Skill-v3.1.0-SKILL.md` download filename.
- Pinned Raw v3.1.0 file: HTTP 200; `Content-Type: text/plain; charset=utf-8`; returned body exactly matched the GitHub API file content. Frontmatter identifies `version: 3.1.0` and `license: CC-BY-4.0`.
- Exact file digest recomputed from both the anonymous Raw response body and GitHub API content: 10,211 UTF-8 bytes; SHA-256 `d5405cb7e55a7ff99e67089b3da52f24d7dea27df7513d8bba9cc7a7adeb3e3`. The JavaScript string length is 10,176 characters; it is not the UTF-8 byte count.
- Production Worker `/release-parts/rc9/part00.txt`: HTTP 404. This verifies the part is not served as a Worker static asset on the current Production deployment.
- Cloudflare Pages Production deployment for current main commit `27f2097`: deployment `1fd8ed30-53c2-4179-96ef-ba5ee476357f`, all stages successful. Official Worker production build for current main commit `27f2097`: build `3a8ee235-7435-47d4-8c29-763096bb8458`, success.
- A new anonymous Browser Rendering request to recheck the RC9 raw GitHub part on 2026-12-01 was rate-limited (HTTP 429). The last confirmed anonymous HTTP 200 for that raw part was 2026-11-30; current branch metadata and tree contents still confirm that the files remain in the Public repository.

### Current release decision

RC8 remains a candidate with 18/18 rights records pending review. RC9 remains a candidate with 19/19 rights records pending review and its RC9-specific Chapter 09/11 source comparison not complete. No current evidence establishes formal Stable approval for either version. v3.1.0 remains the only listed free public download.
## Post-merge and production confirmation — 2026-12-01

### GitHub state

- PR #6 (P0 revalidation: disclose RC9 exposure on both public branches) was merged into `main` as `954c2754ef3c00aef08fd646bcd74ba5b56f6d54`.
- PR #6 established the two-branch exposure disclosure in `main` at merge commit `954c2754ef3c00aef08fd646bcd74ba5b56f6d54`. The final post-deployment audit was then appended in a documentation-only follow-up commit; at the time of this correction, `main` points to `c53adccd2c8ad7bca3548b9173fb42a4d1ce3c7c`. The follow-up aligns the homepage, README, author/CC register and Pages policy with the two-branch RC9 exposure finding. README's duplicated `The The` typo was removed, and the 18-row author matrix is explicitly scoped to RC8.
- GitHub API repository metadata still identifies the official website repository as Public and the separate `MorningStar-First-Principles` core repository as Private.

### Production deployment for merge commit `954c2754`

- Cloudflare Pages Production deployment `c2e336bb-d259-46fa-b962-0db87b306a14` completed successfully for merge commit `954c2754` (queued, initialize, clone, build, deploy all succeeded).
- Cloudflare Worker Production build `909da10f-a580-403a-b8c3-8b03e2930c25` completed successfully for `main` / merge commit `954c2754`.
- Worker production version `ac5c6a88-a938-41f3-a21b-341c7da93c22` is assigned 100% traffic in deployment `59516db0-d616-40fa-bf38-8095aaad92dc`.
- A fresh anonymous browser check of the official homepage returned HTTP 200 and confirmed both public branch names, the Private/Public repository distinction, and RC8/RC9 candidate-only wording.
- A fresh anonymous browser check of `/authors-and-cc` returned HTTP 200 and confirmed both candidate SHA-256 values, the 18/18 and 19/19 pending counts, and the two-branch RC9 exposure notice.
- A fresh anonymous request to the Production Worker path `/release-parts/rc9/part00.txt` returned HTTP 404. The Worker build log for the merge commit reported reading four files from `public/` and no asset upload was necessary; this confirms the route is not served by the current Worker static-assets deployment.

### v3.1.0 file revalidation

- The Pages v3.1.0 landing page and its direct-download link were independently checked earlier on 2026-12-01 in this review sequence: HTTP 200, historical version title, pinned Raw URL and the `MorningStar-Skill-v3.1.0-SKILL.md` download filename.
- The pinned Raw file returned HTTP 200 with `Content-Type: text/plain; charset=utf-8`. Its exact response body matched the GitHub API content byte-for-byte.
- Recomputed from both the Raw response and GitHub API content: frontmatter `version: 3.1.0`, `license: CC-BY-4.0`, 10,211 UTF-8 bytes, SHA-256 `d5405cb7e55a7ff99e67089b3da52f24d7dea27df7513d8bba9cc7a7adeb3e3`. The JavaScript string length is 10,176 characters and must not be confused with the byte count.

### Remaining limitation — GitHub source exposure

- Both Public branches still contain the same 18 RC9 Base64 package fragments; all 18 corresponding Git blob SHAs are identical across the two branch trees. The `main` tree has no `public/release-parts/rc9/` directory, and the Worker Production route returns 404, but neither fact makes the two other GitHub branches private or removes their history.
- The fresh anonymous Browser Rendering attempt against the RC9 Raw GitHub part on 2026-12-01 was rate-limited (HTTP 429). The last confirmed anonymous HTTP 200 for that Raw part was on 2026-11-30; on 2026-12-01, the current Public branch trees were enumerated and the GitHub connector retrieved `part00.txt` from both branches. This audit does not claim a fresh anonymous HTTP 200 on 2026-12-01.
- RC8 remains a candidate with 18/18 rights records `pending_review`. RC9 remains a candidate with 19/19 rights records `pending_review`, and RC9-specific source comparison remains incomplete. Neither version is approved as a Stable or formal public release. v3.1.0 remains the only listed free public download.