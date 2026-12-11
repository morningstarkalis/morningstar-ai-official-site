# VORLYNTA Brand Migration — Prelaunch Draft

**Date:** 2026-12-11  
**Status:** Draft only — global trademark clearance is not complete.  
**Founder / rights evidence:** Chen Chenxing (陳晨星), also historically credited as MorningStarKaLis.

## 1. Naming architecture

- **International product brand (working name):** VORLYNTA AI
- **Reasoning framework / original IP identity:** MorningStar First-Principles Framework
- **Skill display name:** VORLYNTA Skill
- **Historical Skill/repository identifiers:** MorningStar Skill; retain technical slugs and version references for compatibility and auditability.
- **Creator attribution:** Chen Chenxing (陳晨星 / MorningStarKaLis).

VORLYNTA is not represented as a registered or globally cleared trademark. Do not merge this draft into the production branch or deploy public-facing brand changes until the remaining jurisdiction-specific and similar-mark review is complete.

## 2. Assets that must remain historically intact

- The published ebook title **《邏輯無間：晨星起源》** and its Google Play Books URL, publisher metadata, publication records, and sales evidence.
- Original author identity and attribution: **陳晨星**.
- Existing Git commits, version numbers, SHA-256 manifests, source provenance, license notices, third-party attribution, and rights registers.
- GitHub personal account `morningstarkalis`, existing repository slugs, Workers service names, API routes, and package download paths unless a separate compatibility review approves a change.
- Existing historic Skill releases (v3.1.0, RC1), release archives, checksums, notices, and file-level rights scope. Do not rewrite historic archives or their hashes.

## 3. Product display-name mapping

| Surface | Working display name | Do not change in this draft |
|---|---|---|
| Official homepage | VORLYNTA AI | Existing Worker URL, repository slug, historical book and framework references |
| Skill display | VORLYNTA Skill | Plugin name `morningstar-skill`, command, source files, RC8 version, SHA-256 manifest, license notices |
| Claude Code Marketplace | VORLYNTA Marketplace (display text only) | Marketplace slug `morningstar-marketplace`, plugin install coordinate, repository names |
| Police-rights app | VORLYNTA 警察執法檢核 / VORLYNTA Police Rights Checker | Android applicationId, iOS bundleIdentifier, Expo slug, URL scheme, signing credentials |
| Police-rights API | VORLYNTA Police Rights API (display label only) | Worker name, deployed host, API paths, auth scopes, database schema |
| General reasoning API | Not yet a separately validated public API product | Existing `POST /api/quick-analyze` route and provider configuration |

## 4. App identifier preservation

Current source configuration on 2026-12-11:

- Android `applicationId`: `app.rork.chenxing_ai_police_rights`
- iOS `bundleIdentifier`: `app.rork.chenxing-ai-police-rights`
- Expo slug: `chenxing-ai-police-rights`
- URL scheme: `rork-app`

The Android and iOS identifiers differ. Neither is being changed by this draft. Any future change requires a separate migration assessment because store update continuity, signing credentials, and install identity must be preserved.

## 5. App-store trust and government non-affiliation

The product is an independent public-information and incident-recording tool. It must not imply that it is an official government, police, court, or legal-services app. The store description and screenshots must visibly state that it is not affiliated with or endorsed by any government agency and that information is not individual legal advice. Identify and link to authoritative legal sources when the listing is finalized.

Google Play currently limits app names to 30 characters, short descriptions to 80, and full descriptions to 4,000. Its policies prohibit misleading government-affiliation claims in app names, icons, screenshots, and descriptions. Re-check these limits and policies before submission.

## 6. API truth-in-advertising boundary

The app backend is an existing police-rights checking API, not a general-purpose public AI inference API. Historical MorningStar RC1 documents describe `POST /api/quick-analyze` as a single-proposition feature, but a source check of the official website's current `main` Worker on 2026-12-11 found no such route and no `GEMINI_API_KEY` reference. Treat the route as a historical specification, not a live service. The external application's implementation, deployment, key configuration and billing were not independently verified here. Do not advertise a VORLYNTA AI API until its service scope, code, access control, pricing, rate limits, logging, privacy, uptime and supported models are independently documented and tested.

## 7. Unfinished deliverables before production rollout

- Finish independent official-register clearance in the target jurisdictions, including class 9 and 42 similar-mark review.
- Confirm whether the panther/global logo file is the approved master asset. No logo similarity search is included in this draft.
- Approve final master-brand logo, Skill cover, app icon/splash package and media graphics; inspect export dimensions, readability, and licenses.
- Complete final Google Play listing review, including app title, short/full description, screenshots, developer name, data-safety answers, and government non-affiliation disclosures.
- Verify all code references and app UI strings, then build and test Android/iOS output without changing application IDs or signing keys.
- Preserve the source-to-release evidence chain and record SHA-256 for every release asset.

## 8. Rollback and publication rule

All changes are staged on a dedicated branch. No production deployment, Google Play listing update, package identifier change, signing-key change, Worker rename, repository rename, historic artifact rewrite, or relicensing is authorized by this draft alone. Merge and release only after legal and technical checks pass.
