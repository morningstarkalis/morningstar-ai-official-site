# Changelog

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
