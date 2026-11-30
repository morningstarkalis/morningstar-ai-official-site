# Staging Worker Deployment Runbook

**Purpose:** Deploy and verify the feature branch only against the isolated Staging Worker and Staging D1.  
**Last verified:** 2026-11-28 (UTC)  
**Worker:** `morningstar-ai-official-site-staging`  
**D1:** `morningstar-membership-staging-v311`  
**Current acceptance record:** [MorningStar Staging Integration Acceptance Report v1.0](STAGING_INTEGRATION_ACCEPTANCE_REPORT_v1.0.md)  
**Production boundary:** No Production deployment or D1 migration is authorized by this runbook.

## 1. Current verified Staging state

As of 2026-11-28:

| Item | Verified state |
|---|---|
| Worker URL | https://morningstar-ai-official-site-staging.morningstarkalis.workers.dev |
| Active Worker Version ID | `2e6a3c62-261e-433b-8cb0-5a4e48fe11ec` |
| Deployment ID | `e10bcba6-5f0e-4b25-ba3a-c8f9aa36a8a5` |
| Traffic | 100% to the version above |
| Staging D1 name | `morningstar-membership-staging-v311` |
| Staging D1 ID | `74cd1491-8d8b-4e56-8ab8-69839ccc60e8` |
| Model Series flags | `MODEL_SERIES_ENABLED=false`; `MODEL_ORDER_REQUESTS_ENABLED=false` |
| Setup status | `needs_admin=false`; `bootstrap_configured=false` |

The Staging Worker deployment was created at 2026-11-28 02:24:57.602281 UTC using the Staging configuration. Cloudflare deployment metadata confirms that 100% of Staging Worker traffic points to the version shown above.

The administrator was already initialized before this deployment. Do not run Bootstrap again, do not create another administrator, and do not rotate the existing Staging TOTP secret as part of routine verification.

## 2. Staging migration state and mandatory safeguards

Migrations 0001–0008 had previously been applied to this Staging D1. The security-audit index migration, `0009_security_audit_indexes.sql`, was subsequently applied to **Staging only** through the Cloudflare D1 API using:

```sql
CREATE INDEX IF NOT EXISTS idx_audit_log_security_dedupe
ON audit_log (actor_user_id, action, target_type, target_id, created_at);
```

Read-only verification confirmed that `sqlite_master` contains `idx_audit_log_security_dedupe` and `PRAGMA index_info` returns these columns in order:

1. `actor_user_id`
2. `action`
3. `target_type`
4. `target_id`
5. `created_at`

**Migration 0009 is already applied to Staging. Do not apply it again as a new operation. Production has not received migration 0009.**

### Critical Wrangler migration warning

The existing Staging D1 has the project-level `schema_migrations` table, but Wrangler's own `d1_migrations` tracking table was not initialized through Wrangler. Therefore:

- **Never run `wrangler d1 migrations apply` against this existing Staging D1.**
- Do not attempt to initialize Wrangler's migration history by replaying all migration files.
- In particular, migrations 0006 and 0007 contain additive ALTER operations that must not be blindly replayed.
- Do not run a Production migration as part of Staging verification.
- For any future Staging schema change, inspect the exact SQL and live schema first; use the approved, reviewed Cloudflare D1 API operation for this existing database, then verify with read-only SQL.
- A newly created database may use Wrangler migrations from the beginning, after a separate initialization plan is approved.

## 2A. RC8 candidate inventory — 2026-11-30

The Draft PR #2 branch now contains `migrations/0010_rc8_candidate_inventory.sql` for RC8 package SHA-256 `855fc42fed9f987555a0527a413bfc12c21c0e4b88504a04eafeca41cb3af303`. It creates a package manifest and 18 file-level rights records, all `pending_review`; the product remains `archived` with commerce disabled and the Skill release remains `candidate`, `file_path=NULL`. No approval or download is enabled by this migration.

**Current database state (read-only, 2026-11-30):**
- `schema_migrations` contains 0001–0008.
- Migration 0009's audit index is present from a previous direct D1 API operation but is not recorded in `schema_migrations`.
- The existing Staging D1 has no Wrangler `d1_migrations` tracking table.
- RC7 still has exactly 18 `pending_review` assets; RC8 inventory has not yet been applied.

**Do not use Wrangler's migration runner on this existing Staging D1.** Before applying 0010, export the Staging D1, download and retain the SQL backup locally, calculate and record its SHA-256, and inspect the backup file. Only then apply the exact reviewed SQL through the Cloudflare D1 API. Afterward, verify read-only that the RC8 candidate SHA, package manifest (18 entries), 18 pending asset rows, archived product, `file_path=NULL`, zero rights-review rows, and absence of any published/available RC8 download all match expectations. Do not modify Production.

The 2026-11-30 Staging Worker build for PR head `6031f95d720a37c6c8b7ea54efdac97e4faa7f59` completed successfully and deployed to the isolated Staging Worker with `wrangler.staging.jsonc`; the D1 was not migrated by that deployment. This successful build is not itself a database or HTTP acceptance test.

## 3. Local prerequisites and environment isolation

- Node.js and npm installed.
- Cloudflare account access limited to the required Worker and Staging D1 operations.
- Repository checked out at the intended feature branch and reviewed commit.
- Use `wrangler.staging.jsonc` for Staging deployment.
- Confirm the Worker name and D1 ID in the Staging config before every deploy.
- Never copy Production secrets into Staging or print secret values.
- Do not commit local-only configuration changes or credentials.

The Staging Worker must bind to the Staging D1 ID shown above. Never substitute the Production Worker name, Production D1 name, or Production D1 ID.

## 4. Staging deployment

The current verified deployment is already active. For a future, separately reviewed Staging code update, run from the repository root:

```powershell
npx.cmd wrangler deploy --config .\wrangler.staging.jsonc
```

After deployment, capture the new Worker Version ID and Deployment ID from the command output and verify through Cloudflare deployments metadata that:

- the script is `morningstar-ai-official-site-staging`;
- the D1 binding points to the Staging D1 ID;
- the expected version receives 100% of Staging traffic;
- the feature flags remain false unless a separately approved activation plan proves all dependencies are ready.

Do not infer successful deployment from a local command alone; verify the Cloudflare deployment record and live HTTP behavior.

## 5. Staging administrator and secret handling

- The Staging administrator already exists.
- `ADMIN_BOOTSTRAP_TOKEN` has been removed; `/api/setup-status` returned `bootstrap_configured=false`.
- `ADMIN_TOTP_SECRET` is configured as a Staging Worker secret binding. Never display, paste into chat, commit, or include its value in evidence.
- Do not run Bootstrap again, recreate a Bootstrap Token, create another administrator, or rotate the existing TOTP secret during routine testing.
- Use the existing administrator account and a fresh TOTP time-step for each privileged operation.
- Logout tests must verify that the current Session is revoked. Do not revoke unrelated administrator Sessions.

## 6. Verified code and HTTP checks

The acceptance baseline code commit was `536fc8a85aa4759a7f42314752fdfe0721c193be`. The following local checks passed:

```powershell
node --check .\src\worker.js
node .\scripts\test_password_kdf.mjs
node .\scripts\test_auth_audit.mjs
python .\scripts\validate_release.py
```

The GitHub Actions `validate` job for this commit passed in [workflow run 46097236610](https://github.com/morningstarkalis/morningstar-ai-official-site/actions/runs/46097236610).

The following live Staging tests were also completed:

| Test | Observed result |
|---|---|
| `GET /api/health` | HTTP 200; database connected |
| `GET /api/setup-status` | HTTP 200; admin initialized; Bootstrap not configured |
| Invalid login attempts 1–8 | HTTP 401 each |
| Invalid login attempt 9 | HTTP 429 |
| Administrator login | HTTP 200 |
| Invalid TOTP | HTTP 401 |
| Valid TOTP | HTTP 200 |
| Replayed TOTP time-step | HTTP 409 |
| Administrator logout | HTTP 200 |
| Stale Session after logout | HTTP 401 |
| Authenticated member on `GET /api/admin/overview` | HTTP 403 |

For the login rate-limit test, supply the correct same-origin `Origin` header. A request failing the Origin check is a separate HTTP 403 and must not be counted as an invalid-password attempt.

### CI exception requiring follow-up

The Cloudflare `Workers Builds: morningstar-ai-official-site` Check Run on commit `536fc8a` concluded `failure` (Check Run ID `140831508571`). The GitHub Check Run response did not provide diagnostic annotations or a root cause. Track and resolve this build failure before PR #2 is merged. Do not report every CI/build system as green merely because the GitHub Actions `validate` job passed.

## 7. Database audit counts and fixture cleanup

A read-only Staging D1 query confirmed these audit action totals at the time of acceptance:

| Audit action | Count |
|---|---:|
| `admin.login.failed` | 8 |
| `admin.login.rate_limited` | 1 |
| `admin.login.succeeded` | 2 |
| `admin.totp.invalid` | 1 |
| `admin.mfa.accepted` | 1 |
| `admin.totp.replay_rejected` | 1 |
| `admin.logout` | 2 |
| `admin.access.denied` | 1 |

The temporary normal-member fixture and its Session were deleted after the HTTP 403 test. Post-cleanup read-only checks returned:

- temporary member rows: 0;
- temporary Session rows: 0;
- retained `admin.access.denied` audit record for `GET /api/admin/overview`: 1;
- active Staging administrators: 1;
- rate-limit test `auth_attempts` residue: 0.

The audit evidence is intentionally retained. Do not delete it as part of fixture cleanup. The read-only verification queries returned `changed_db=false` and `rows_written=0`.

Refer to [MorningStar Staging Integration Acceptance Report v1.0](STAGING_INTEGRATION_ACCEPTANCE_REPORT_v1.0.md) for the full three-layer evidence record, including deployment IDs, HTTP response results, index verification, audit counts and Production boundary.

## 8. Production isolation status

The Production Worker remains `morningstar-ai-official-site`. A read-only Cloudflare deployments query after the Staging deployment showed the latest Production deployment still at:

- Active Version ID: `96ea2857-9ab1-4d69-b518-63a325b07cec`
- Deployment ID: `d62bb0de-82ee-4b92-b191-5209f54d5e18`
- Traffic: 100%
- Created: 2026-11-27 18:11:22.583465 UTC

No Production Worker deployment, Production D1 migration, Production D1 write, or Production Secret modification was performed for this Staging acceptance. Re-check the Production active deployment before and after any future Production change; do not treat Staging acceptance as Production approval.

## 9. Remaining feature and release restrictions

The following are intentionally not enabled or not yet accepted:

- Model Series registration, order requests and inference remain disabled.
- R2 private artifact storage and a real model inference service are not configured; private artifact delivery and live inference cannot pass end-to-end verification.
- MorningStar Skill RC7 remains a candidate; its 18 rights assets are pending rights review.
- Production migration, deployment and website cutover have not occurred.
- This acceptance is not an independent penetration test, legal opinion, certification or public-release approval.

Keep PR #2 Draft and unmerged until the separate merge and release blockers, including the Cloudflare Workers Builds failure, have been reviewed and resolved.


## 10. Preview D1 RC8 candidate acceptance — 2026-11-30

The Draft PR #2 branch has a separate Preview D1 `4cb678c5-a9a3-4d81-acc4-634e06a6affc` distinct from this Staging D1. Its RC8 0010 migration was successfully applied and read-only verified. Preview D1 now records RC8 as a non-downloadable candidate, 18 pending rights assets, 18-file verified package manifest, no rights-review decision, no published Skill releases, and zero users/sessions/orders/licenses. See `RC8_PREVIEW_CANDIDATE_INVENTORY_ACCEPTANCE_2026-11-30.md`.

**No migration 0010 was applied to this Staging D1.** Current Staging D1 migration records remain 0001–0008 and the separately applied 0009 security index; no Wrangler `d1_migrations` table exists. The Staging Worker code deployment on the current PR head succeeded and was bound only to this Staging D1. Continue to follow the backup-first/direct-D1-API procedure in §2A. Production remains separate and untouched.


## 11. Current RC8 release-path deployment record — 2026-11-30

This section records the code deployment and database state for PR #2 head commit
`9e135497407f1cc735ea0771bf41ec7b6b948c0f`. It supplements, and does not rewrite,
the earlier dated acceptance records above.

### 11.1 Source and code validation

- Canonical PR: [#2 — two product lines / public non-commercial Skill](https://github.com/morningstarkalis/morningstar-ai-official-site/pull/2)
- Branch: `feature/two-product-lines-public-nc`
- Commit: `9e135497407f1cc735ea0771bf41ec7b6b948c0f`
- GitHub Actions `validate`: **success** for this commit. The completed job included Worker JavaScript syntax, password KDF tests, administrator authentication/audit tests, migration/release guard validation, and compilation of the offline Production migration rehearsal tool.
- Cloudflare Pages Preview: **success** — `https://1e46ec40.morningstar-skill-v3-1.pages.dev`
- Cloudflare Workers branch Preview: **success** — `https://feature-two-product-lines-public-n-morningstar-ai-official-site.morningstarkalis.workers.dev`
- Cloudflare Workers Staging deployment: **success** — `https://morningstar-ai-official-site-staging.morningstarkalis.workers.dev`
- Staging Worker Version ID: `36b15c0d-5961-4d36-b2c4-63ea9383ca31`
- Staging D1 binding: `morningstar-membership-staging-v311`, ID `74cd1491-8d8b-4e56-8ab8-69839ccc60e8`
- The two branch-specific Preview and Staging Build Triggers now reference the Build Token created 2026-11-29. No generic or Production trigger was changed.

### 11.2 Release-path code changes present in this commit

- Requests to `/releases/skill/*` are routed through the Worker and rejected; Skill ZIPs must be served through the published-release API.
- Both Production and Staging Wrangler configurations route `/releases/skill/*` through `run_worker_first`.
- Rights-review persistence resolves the exact registered `product_id` for the package version instead of hard-coding the RC7 product ID.
- The package-asset path validator checks a literal `.zip` suffix.
- The public Skill homepage reads `GET /api/public/skill/releases` and only creates download links for releases returned as published.
- The release validator checks these routing, product-mapping, file-path and homepage contracts.

### 11.3 Database state — do not conflate Preview and Staging

**Preview D1** (`4cb678c5-a9a3-4d81-acc4-634e06a6affc`):
- RC8 `3.1.2-rc.8` is recorded as `candidate`, with the pinned SHA-256 `855fc42fed9f987555a0527a413bfc12c21c0e4b88504a04eafeca41cb3af303`.
- `file_path` is `NULL`; the candidate is not downloadable.
- The package manifest has 18 entries; all 18 included file-level rights records remain `pending_review`.
- No package rights-review decision or passed release-gate record is present.

**Staging D1** (`74cd1491-8d8b-4e56-8ab8-69839ccc60e8`):
- The Worker code deployment succeeded and is bound to Staging only.
- Migration 0010 was **not** applied. Read-only queries found no RC8 `skill_releases`, `commercial_rights_assets`, `commercial_rights_reviews` or `release_gate_records` rows in Staging.
- This is an unapplied candidate-inventory migration, not an approval, rejection or publication decision.
- Follow §2A exactly before applying 0010 to Staging: export, retain and hash the backup, inspect it, then use the reviewed direct D1 API operation and read-only verification. Do not use Wrangler's migration runner on this existing Staging D1.

### 11.4 Production boundary and acceptance limits

- No Production Worker deployment, Production D1 migration/write, or Production Secret modification was performed.
- This record confirms CI and deployment/build results, not live HTTP acceptance of every endpoint.
- RC8 remains a non-downloadable Release Candidate; it is not Stable and is not commercially cleared.
- PR #2 remains Draft and unmerged. Continue the canonical publication workflow in PR #2; the separate simplified-download PR #4 was closed as superseded and must not be merged.

