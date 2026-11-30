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

The byte count and SHA-256 were computed from the exact GitHub main-branch file content retrieved at the commit above. The direct raw file's browser-rendering recheck is still pending due to Browser Rendering rate limiting; the page and author register were independently checked as HTTP 200.

## Repository visibility

- `morningstarkalis/MorningStar-First-Principles`: GitHub API returned `private: true`, `visibility: private`.
- `morningstarkalis/morningstar-ai-official-site`: GitHub repository is Public. This is the Pages/website code repository, not the private core repository.

## Candidate state — do not call public Stable releases

| Candidate | ZIP size | SHA-256 | File-level rights state | Current conclusion |
|---|---:|---|---|---|
| v3.1.2 RC8 | 41,645 bytes | `855fc42fed9f987555a0527a413bfc12c21c0e4b88504a04eafeca41cb3af303` | 18/18 pending_review | Package preflight and Preview inventory checks passed; rights approval and full release gates remain incomplete. |
| v3.1.2 RC9 | 49,085 bytes | `cc878c636e46b35665d7089f975ae1f50d0fcae52e4da03fad1ac9b3877dc1c3` | 19/19 pending_review | Package-byte integrity audit passed; RC9-specific source comparison and release gates remain incomplete. |

## Material exposure finding

The public website repository's `feature/two-product-lines-public-nc` branch contains 18 RC9 Base64 package parts at `public/release-parts/rc9/part00.txt` through `part17.txt`. Those parts can reconstruct the candidate archive. The Cloudflare Pages allow-list prevents those files from being deployed as Pages static assets, but **does not make the GitHub repository or branch private**, and does not erase content from Git history. A GitHub-source cleanup/history remediation must be handled separately; this documentation patch does not change repository visibility or rewrite history.

## Release policy

1. v3.1.0 remains the only listed historical free public release and keeps its historical CC BY 4.0 notice.
2. RC8 and RC9 are separate candidates, not formal or Stable public releases.
3. Each candidate requires its own completed rights scope, testing, security/installation review, and explicit release approval.
4. ZIP integrity, source attribution, or a checksum does not substitute for a completed rights review.
5. No candidate ZIP public download link is to be advertised before its version-specific release gates are complete.

## Scope of this patch

This patch changes public wording and pins the v3.1.0 single-file download target. It does not change GitHub repository visibility, remove RC9 parts from public Git history, change D1 rights status, or grant approval to RC8/RC9. The RC9 public GitHub source exposure remains an open P0 remediation item.