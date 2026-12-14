# Changelog

## 2026-12-14 — Added second Google Play Books publication

- Added a second published-work card to the official homepage for 《警民攜手APP:合法權利界線》 while preserving the existing 《邏輯無間：晨星起源》 entry.
- Added a separate Schema.org Book record for the new ebook.
- Recorded the public Google Play Books listing details checked on 2026-12-14: December 2026, 92 pages, US$1.49 as displayed on the checked storefront, and a free sample.
- Updated the site README, GitHub profile source, and GitHub profile README with both published works.
- Expanded `docs/BOOK-PUBLICATION-STATUS.md` to distinguish the first title's prior Publisher Center read-only verification from the second title's public product-page check.
- Explicitly avoided describing the product listing as Google certification or endorsement. The second title's Publisher Center backend status was not independently inspected in this update.
- Updated generated `src/site-pages.js` from the canonical `public/index.html` homepage source.



## 2026-12-10 — Consolidated public legal-AI demonstration evidence (prepared for review)

- Added one unified “公開展示與實測證據 / Public Demonstrations & Evidence” panel inside the homepage Evidence & Evaluation section.
- Registered three distinct creator-supplied YouTube video IDs in one place; the alternate share URL for video 01 was deduplicated, and video 02 preserves the requested 02:36 (156-second) start position.
- Added a single research evidence-register document at `docs/research/MorningStar-AI-Public-Demonstrations-and-Evidence.md`.
- Embedded the three videos with privacy-enhanced YouTube embeds and direct fallback links.
- Explicitly marked transcript, dates, product versions, test prompts, original responses, legal-source checks, and scoring criteria as pending verification. No “overall win” or third-party-certification claim is made.
- Prepared on a review branch only. This entry does not mean the changes have been merged or deployed to Production.

## 2026-12-07 — Published ebook listing

- Added a bilingual Published Book section to the homepage for Chen Chenxing's ebook, 《邏輯無間：晨星起源》.
- Added the Google Play Books purchase link and source-verified listing metadata: ebook format, December 2026 publication month, and 21 pages.
- Added Book structured data to the homepage and a cross-link from the First-Principles essay page.
- Updated the public repository README to distinguish the separately sold ebook from the unreleased MorningStar Skill Commercial Suite.
- Updated the homepage display version to SITE v0.1.2.
- The book listing does not change the release, licensing, or availability status of MorningStar Skill or the Commercial Suite.


This file records changes to the public MorningStar AI website and repository documentation. It does not imply that separately maintained applications have been rebuilt or released.

## 2026-12-02 — Documentation update: RC1 Single-page Analysis

- Added a public product and technical record for the separate Single-page Analysis tab in MorningStar RC1 Answer Generator & Evidence Exporter.
- Documented the described POST /api/quick-analyze server route and server-side GEMINI_API_KEY boundary.
- Documented the default model selector and additional model options supplied for the feature.
- Added a dated migration note: Google developer-support guidance says gemini-2.5-flash requests are routed to gemini-3.5-flash-lite from 2026-12-01.
- Explicitly separated one-off analysis from the formal 120-answer benchmark and noted that its outputs count as zero formal answers.
- Recorded that the feature specification says the existing batch workflow, SHA-256 validation, and local IndexedDB records remain unchanged.
- Added a homepage entry and public guide.
- **Verification note:** this is a documentation update based on the creator-supplied feature description. The application source, endpoint, and deployed runtime were not independently audited or tested in this update. No RC1 application version bump or Stable certification is asserted.
