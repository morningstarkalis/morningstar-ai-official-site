# Website Brand Integration Record — 2026-12-11

**State:** Prelaunch review branch only. This record is not a production release approval.
**Base:** `main` at `5a0433e66caf17c101398b4a340d55d3680facfa`.
**Working brand:** VORLYNTA AI. Global trademark and similar-mark clearance is not complete; no registration, exclusivity, or legal availability is claimed.
**Framework and origin:** MorningStar First-Principles Framework; creator/originator attribution remains Chen Chenxing (陳晨星 / MorningStarKaLis).

## Source pull requests reviewed

- PR #2 — two-product-line architecture and publication records.
- PR #10 — stacked site information architecture; its base is PR #2's feature branch.
- PR #9 — creator profile and founder attribution; its source branch is based on an older main and overlaps the homepage and README.
- PR #16 — VORLYNTA prelaunch label and media/API identity; it is based on the current main head used for this integration.

## Resolution

1. Use PR #16's current-head VORLYNTA homepage and brand-documentation work as the starting point.
2. Add the static creator, publication, contact, privacy and terms pages sourced from PR #10. Update their shared identity, canonical, and copyright notices for the VORLYNTA working-brand architecture while retaining MorningStar framework and historical release attribution.
3. Carry forward PR #9's creator profile source records and make the Creator page a visible primary-navigation destination.
4. Keep the 20% education pledge explicitly future-facing: no distributable profit, active scholarship/fund, or disbursement is claimed.
5. Correct the public-facing API statement: the production `main` Worker source checked on 2026-12-11 contains neither `POST /api/quick-analyze` nor `GEMINI_API_KEY`. The historical Single-page Analysis documentation is retained as a specification/history record, not represented as a live official-site API.
6. Preserve the separate product architecture: VORLYNTA AI (working product brand); MorningStar First-Principles Framework (original framework); VORLYNTA Skill and VORLYNTA Marketplace (prelaunch display labels with historical technical identifiers retained); VORLYNTA Police Rights Checker (separately managed Rork draft, not changed by this website PR).
7. Preserve the published ebook 《邏輯無間：晨星起源》 and its Google Play Books listing; the book is not a Skill or Commercial Suite release.

## Deliberately not imported from PR #2 / #10

The stacked branches contain substantial Worker, D1 migration, admin, member, Model Series, licensing, and deployment changes. These overlap current production code and are not safe to transplant as a homepage/content merge. This integration does **not** replace `src/worker.js`, `wrangler.jsonc`, D1 schemas/data, secrets, production bindings, or Cloudflare configuration. Those backend changes require a separate route-by-route code review, migration rehearsal, and staging/production isolation check.

The `/releases.html` and `/model.html` pages are not imported as part of this pass because the former depends on a release-catalog API not present in the current Worker source, and the latter belongs to the separately gated Model Series portal.

## Release safeguards

- No production `main` branch is modified.
- No Cloudflare deployment or D1 migration is performed.
- No GitHub repository slug, Worker name, API route, historic package, checksum, license, or app identifier is renamed.
- VORLYNTA remains a working name until the global trademark and similar-mark review is complete.
- This branch is for review; formal publication requires separate legal, technical, accessibility, mobile/desktop, route and content acceptance.
