# RC8 Preview Candidate Inventory Acceptance — 2026-11-30

**Scope:** Draft PR #2 / isolated Cloudflare Preview D1 only.  
**Commit:** `710c264ee0f849ed845d3d9cd709b0802bb76bff`  
**Preview Worker URL:** https://feature-two-product-lines-public-n-morningstar-ai-official-site.morningstarkalis.workers.dev  
**Preview D1:** `morningstar-membership-preview` / `4cb678c5-a9a3-4d81-acc4-634e06a6affc`  
**RC8 archive:** `MorningStar-Skill-v3.1.2-rc.8-Public-NC-Installable.zip`  
**Archive SHA-256:** `855fc42fed9f987555a0527a413bfc12c21c0e4b88504a04eafeca41cb3af303`  
**Archive size:** 41,645 bytes; 18 entries; ZIP CRC pass; internal 17/17 manifest checks previously verified.

## 1. Build evidence

| Check | Result |
|---|---|
| GitHub Actions validation run 46373103657 | PASS |
| Cloudflare Pages Preview | PASS |
| Cloudflare Workers Preview build | PASS; build UUID `a36b48b3-6f33-409a-a64d-c025c15f0d34` |
| Cloudflare Staging Worker build | PASS; build UUID `7bbb70a0-84d6-48c1-a20c-7c3b27fe96bb` |
| Staging Worker deployment | PASS; version `340ebe9d-31d0-43cd-83e1-19f76542004d` |
| PR #2 | Open, Draft, unmerged |

The Staging Worker build used `wrangler.staging.jsonc`, bound to the Staging D1, and retained the six Model Series / legal / privacy feature flags as false. The Preview Worker used `npx wrangler preview` and the isolated Preview D1 configured in `wrangler.jsonc`.

## 2. Preview D1 migration 0010

The exact `migrations/0010_rc8_candidate_inventory.sql` was applied to the isolated Preview D1 through the Cloudflare D1 API, followed by its Wrangler `d1_migrations` tracking record. Read-only verification afterward returned `changed_db=false` and `rows_written=0` for all verification queries.

| Read-only assertion | Verified result |
|---|---|
| Wrangler migration tracking | `0010_rc8_candidate_inventory.sql` present as migration ID 10 |
| Project schema migration tracking | `0010_rc8_candidate_inventory` present |
| RC8 Skill release | `3.1.2-rc.8`, status `candidate` |
| RC8 release path | `file_path=NULL` |
| RC8 package SHA-256 | Exact match to `855fc42...` |
| RC8 package manifest | 18 files; checksums manifest verified |
| RC8 file-level rights assets | 18 total; all 18 `pending_review` |
| RC8 commercial use / redistribution flags | Both false for all 18 assets |
| RC8 product catalog row | `archived`; `commercial_enabled=0` |
| RC8 rights review rows | 0 |
| RC8 published release rows | 0 |
| Preview stable published Skill releases | 0 |
| Preview ordinary users / sessions / orders / licenses | All 0 |

The Preview database contains both RC7 and RC8 as non-downloadable candidates. The migration did not create a rights approval, a public asset path, or a published release.

## 3. Boundaries and limitations

- This is Preview D1 evidence, not Staging D1 or Production evidence.
- The existing Staging D1 still has its special migration history (custom schema records through 0008; 0009 index added through a prior direct D1 API operation; no Wrangler `d1_migrations` table). Do not run Wrangler migration apply on it. No Staging D1 0010 write was performed.
- Production Worker, Production D1 and Production secrets were not accessed or modified by this Preview migration.
- Cloudflare Preview build success is not a browser/HTTP smoke test. The Preview URL was not independently fetched by the available browser verifier; public catalog/download HTTP behavior remains to be tested.
- Code inspection confirms the route lists only `published` releases as stable downloads and returns candidates with `downloadable:false`; the download route requires `status='published'` and a non-null `file_path`. The RC8 DB state meets neither condition. This is code-plus-database evidence, not a live HTTP response capture.
- The 18 RC8 rights assets remain pending. No Stable release, public download, license approval, or commercial authorization is granted by this acceptance.

**Result:** RC8 candidate inventory and schema behavior PASS in isolated Preview D1. Public Stable release remains HOLD pending WordPress/rights closure, private Git history/security closure, and final publication-path acceptance.
