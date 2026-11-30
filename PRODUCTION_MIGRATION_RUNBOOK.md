# Production D1 Migration Runbook

**Target database:** morningstar-membership  
**Target Worker:** morningstar-ai-official-site  
**Status:** NOT EXECUTED — requires a durable backup and explicit operator approval.

## Preflight facts verified on 2026-11-28

- Production database currently contains 1 administrator, 1 session, 0 ordinary members, 0 orders and 0 licenses.
- The legacy v3.0.0 product row is present with commercial use disabled.
- New tables such as `schema_migrations`, `skill_releases`, `model_members`, `model_api_quotas` and `release_gate_records` are absent.
- Production does not currently have `model_legal_documents` or `model_artifacts`, so migrations 0006 and 0007 have no existing target tables to conflict with.
- The production Worker secret-name list was empty on 2026-11-28. ADMIN_TOTP_SECRET must be configured before deploying the new MFA-protected admin API.
- Staging D1 has schema_migrations records through 0008. Migration 0009's audit index was already applied to Staging through the Cloudflare D1 API and independently verified; it is not recorded in schema_migrations. Production has not received migration 0009. Do not replay 0009 on Staging.

## Revalidation on 2026-11-30 (read-only)

The following Production facts were rechecked against Cloudflare after the original 2026-11-28 preflight. No Production Worker, D1 row, D1 schema, or Production Secret was changed during these checks.

| Item | Verified current value |
|---|---|
| Production Worker active version | `96ea2857-9ab1-4d69-b518-63a325b07cec` (Version 26, 100% traffic) |
| Production active deployment | `d62bb0de-82ee-4b92-b191-5209f54d5e18` |
| Production D1 | `morningstar-membership` / `028ea21c-486b-47af-8fec-b929d81f7045` |
| Production D1 application tables | 13 |
| Migration tracking | Neither `schema_migrations` nor `d1_migrations` exists in Production |
| Active administrator / active sessions | 1 / 1 |
| Ordinary members / orders / licenses | 0 / 0 / 0 |
| Model Series tables | Not yet present |
| Production `ADMIN_TOTP_SECRET` | Not configured |
| Production audit lookup index `idx_audit_log_security_dedupe` | Not present |

Additional read-only observations:

- A fresh Production D1 schema inventory on 2026-11-30 returned 13 application tables (plus Cloudflare's internal `_cf_KV` table). The 10 base application tables match the table definitions in `0001_initial.sql`; the existing rights tables `commercial_package_manifests`, `commercial_rights_assets`, and `commercial_rights_reviews` match the corresponding `0003_rights_and_model_controls.sql` definitions. These checks used SELECT queries only; Cloudflare reported `changed_db=false` and `rows_written=0`.
- Production contains 26 rights-inventory rows for Skill v3.0.0, all currently `pending_review`; this is not evidence of commercial clearance.
- The current Product rows are Skill v3.0.0 (`available`, commercial disabled) and Skill v3.1.0 (`available`, commercial disabled).
- Migration 0002 changes only the Product row with ID `morningstar-skill-v3` from `available` to `archived` and keeps commercial use disabled. This is an intentional catalog-state change and must be reviewed as part of Production approval.
- The complete feature-branch `migrations/` directory contains exactly eleven flat SQL files: `0001_initial.sql`, `0001_membership.sql`, and `0002_two_product_lines.sql` through `0009_security_audit_indexes.sql` and `0010_rc8_candidate_inventory.sql`. `0001_membership.sql` already exists on `main` (blob `27fb3a924452a6622daa22f65c053949fa436fd7`) and is also present in the feature branch; it was omitted from the earlier PR changed-file-based inspection because it was inherited from the base branch. The two `0001` files are separate Wrangler migrations. Wrangler's `compareMigrationPaths()` sorts by numeric prefix and then lexicographically, so this exact directory order is `0001_initial.sql` before `0001_membership.sql`, followed by 0002–0010. Do not omit, rename, or reorder either `0001` file.
- Migration 0010 `0010_rc8_candidate_inventory.sql` adds the exact RC8 Public-NC package identity (41,645 bytes; SHA-256 `855fc42fed9f987555a0527a413bfc12c21c0e4b88504a04eafeca41cb3af303`), an 18-file package manifest and 18 `pending_review` asset rows. It keeps the product archived with commerce disabled and the Skill release at `candidate` with `file_path=NULL`; it intentionally creates no rights-review approval and does not authorize a public download. This candidate inventory is not a Stable-release decision.
- Migration 0004 seeds a v3.1.2-rc.7 rights inventory. Verify that this historical candidate inventory is still intended to be added to Production; do not treat its presence as proof that RC7 (or any later candidate) is cleared or released.
- Staging D1 has the `idx_audit_log_security_dedupe` index with columns `actor_user_id, action, target_type, target_id, created_at`. Its `schema_migrations` table still ends at 0008 because 0009 was applied as direct DDL, not as a migration-runner operation. Historical acceptance deployed the homepage candidate as Staging Version 17, followed by the documentation-only Version 18 (`ad264923-4e75-418c-b480-b731a9cbd4a0`). A newer branch-head deployment is recorded in the additional 2026-11-30 revalidation below.

### Additional Staging and build revalidation on 2026-11-30

The latest Draft-branch commit `2dd52ef6f89e800c0aa5be555334a66f3618e460` was checked through Cloudflare Workers Builds, Cloudflare Pages, GitHub Actions and read-only Cloudflare deployment/D1 queries:

- Feature-branch Worker Preview build `8a9e99e3-3085-46bc-afbc-04e0d02bf784`: **success**. It executed `npx wrangler preview` and published the branch preview. The preview D1 is `morningstar-membership-preview` / `4cb678c5-a9a3-4d81-acc4-634e06a6affc`, distinct from both Production and Staging D1.
- Cloudflare Pages Preview check `eaebfedb-93cb-4862-aac3-21b4b1d69779`: **success**.
- GitHub Actions validation run `46287640439`: **success**, including compilation of `scripts/rehearse_production_migrations.py`.
- Staging Worker build `6ce4a2c7-d598-480f-be58-6c94d3c0306b`: **success**. It ran `npx wrangler deploy --config ./wrangler.staging.jsonc`, bound only to Staging D1 `74cd1491-8d8b-4e56-8ab8-69839ccc60e8`, and kept all six Model Series / legal / privacy flags false.
- Current Staging Worker Version 22: `2791835e-2f0a-4c7f-8b9b-a40db90cd68a`; deployment `d5cd2071-b358-4276-9be3-6c2194c6c064`; 100% Staging traffic.
- Staging still has `ADMIN_TOTP_SECRET` configured. Its `schema_migrations` rows remain 0001–0008, and `idx_audit_log_security_dedupe` remains present. Read-only D1 calls returned `changed_db=false` and `rows_written=0`; the deployment did not apply D1 migrations.
- Production remained on Version 26 (`96ea2857-9ab1-4d69-b518-63a325b07cec), 100% traffic). Production Secret names remain empty; Production D1 remains at 335,872 bytes, has no `schema_migrations` or `d1_migrations` tables, and the two existing Skill catalog rows remain `available` with commerce disabled. Read-only D1 calls returned `changed_db=false` and `rows_written=0`.

#### Cloudflare Workers Builds failures reconciled

The failure on baseline `536fc8a85aa4759a7f42314752fdfe0721c193be` is no longer undiagnosed:

1. Build `5834d680-be8f-420d-8d9f-45fe1800812c` failed because the `wrangler.jsonc` at that commit had no `previews` block. The current Draft branch now has a dedicated Preview D1 binding, and the latest feature-branch Preview build above succeeded. This specific missing-Preview-config cause is therefore corrected on the current branch.
2. A separate broad `Preview branches (non-main)` trigger still failed on the latest branch commit with Cloudflare's message that its Build Token belongs to a user who left the organization. The current feature-branch-specific Preview trigger succeeded, but the broad trigger failure remains an infrastructure cleanup item. Do not claim every Cloudflare Build trigger is green. Repair the token or remove/re-scope the redundant trigger in Cloudflare Dashboard, then verify the latest branch commit's Build checks again.
3. The Staging Worker deployment is a separate build and succeeded; it is not evidence that the broad Preview trigger's token issue is fixed.

The PR must remain Draft until the duplicate/broad trigger issue is reconciled and the full release gates are satisfied. No Production change follows from any Preview or Staging build.

### Current Production export artifact

A second Cloudflare D1 export was completed and downloaded locally on 2026-11-30:

- Export object: `028ea21c-486b-47af-8fec-b929d81f7045-00000052-00000000-00005132-66a55bb9dd5324854268faa87bffac16.sql`
- Bookmark: `00000052-00000000-00005132-66a55bb9dd5324854268faa87bffac16`
- Local operator-held filename: `MorningStar-Production-D1-before-vNext-2026-11-30.sql`
- Local file size: `179658` bytes.
- Local SHA-256: `3443AC11D1136BF5EE89D9BDAAB28C749EB09AAE0CF32B76DEEDE5193A2EB36A`.
- The operator confirmed the file exists in a private local `Backups` directory. The personal machine path and signed bearer URL are intentionally not recorded in this public repository.

The local file-presence, byte-length and SHA-256 checks passed. This proves the saved file has a stable fingerprint; it does not by itself prove that the SQL dump can be restored or that every subsequent migration will execute successfully. An offline restore-and-migration rehearsal against a disposable copy is still required before Production migration approval. Keep this file private; it contains authentication and personal metadata. Do not commit it or its signed download URL to GitHub.



## 1. Verify the operator-held backup

The local download and SHA-256 check have already completed successfully. Recheck the saved file before the migration rehearsal:

```powershell
$BackupDir = 'C:\path\to\private\Backups'
$BackupPath = Join-Path $BackupDir 'MorningStar-Production-D1-before-vNext-2026-11-30.sql'

$File = Get-Item -LiteralPath $BackupPath -ErrorAction Stop
$Hash = (Get-FileHash -LiteralPath $BackupPath -Algorithm SHA256).Hash.ToUpperInvariant()

if ($File.Length -ne 179658) { throw "Unexpected backup length: $($File.Length)" }
if ($Hash -ne '3443AC11D1136BF5EE89D9BDAAB28C749EB09AAE0CF32B76DEEDE5193A2EB36A') {
    throw 'Backup SHA-256 mismatch. Stop.'
}

$File | Select-Object FullName,Length,LastWriteTime
$Hash
```

The verified copy is operator-held and private. Before any Production write, preserve an additional protected copy on separate storage and complete the offline restore/migration rehearsal. Do not overwrite or edit the original SQL export. A Wrangler post-migration backup is not a substitute for this pre-migration backup.



## 2. Confirm migration files and target (local-only)

Do not run `wrangler d1 migrations list --remote` against Production as a read-only inspection command. In the current Wrangler source, this command calls `initMigrationsTable` before listing and issues `CREATE TABLE IF NOT EXISTS d1_migrations (...)`. Production currently has no `d1_migrations` table, so this command would create a table and change the Production schema. The command's implementation is visible in the [Wrangler migrations list source](https://github.com/cloudflare/workers-sdk/blob/main/packages/wrangler/src/d1/migrations/list.ts) and [migration helpers](https://github.com/cloudflare/workers-sdk/blob/main/packages/wrangler/src/d1/migrations/helpers.ts).

Use only local filesystem inspection and the pinned Wrangler version check at this stage:

```powershell
$Expected = @(
    '0001_initial.sql',
    '0001_membership.sql',
    '0002_two_product_lines.sql',
    '0003_rights_and_model_controls.sql',
    '0004_rc7_rights_inventory.sql',
    '0005_release_gates_and_retention.sql',
    '0006_model_api_quotas_and_legal_review.sql',
    '0007_model_artifact_review_evidence.sql',
    '0008_atomic_model_api_quota_counters.sql',
    '0009_security_audit_indexes.sql'
)

$Actual = @(Get-ChildItem '.\migrations' -File -Filter '*.sql' |
    Sort-Object Name |
    Select-Object -ExpandProperty Name)

$Actual

if (($Actual -join "`n") -ne ($Expected -join "`n")) {
    throw 'Migration file manifest mismatch. Stop; do not access Production.'
}

node --version
npx.cmd --yes wrangler@4.169.1 --version
```

As of 2026-11-30, npm's stable `latest` tag is Wrangler `4.169.1`. The migration discovery implementation sorts by the leading numeric prefix and then lexicographically when prefixes match. This directory deliberately contains two `0001` files; the expected order is `0001_initial.sql` then `0001_membership.sql` because `initial` sorts before `membership`. The exact order is represented in both validation scripts and must be checked against the pinned CLI. See [Wrangler D1 migration file ordering](https://github.com/cloudflare/workers-sdk/blob/wrangler@4.169.1/packages/workers-utils/src/d1-migrations.ts) and [the Wrangler 4.80.0 sorting fix](https://github.com/cloudflare/workers-sdk/issues/13568). Do not use an unpinned `npx wrangler` invocation for the eventual migration.

Confirm the target configuration without changing it:
- Production: `wrangler.jsonc` → Worker `morningstar-ai-official-site`, D1 `morningstar-membership`, ID `028ea21c-486b-47af-8fec-b929d81f7045`.
- Staging: `wrangler.staging.jsonc` → Worker `morningstar-ai-official-site-staging`, D1 ID `74cd1491-8d8b-4e56-8ab8-69839ccc60e8`.
- Never use the Staging config for Production or the Production config for Staging.



## 2A. Production administrator MFA sequencing (NOT STARTED)

Production already has one administrator account. Do not run first-admin bootstrap.

The currently active Production Worker is the older Version 26 and does not contain the new MFA enforcement code; the Production `ADMIN_TOTP_SECRET` is not configured. Do not install the secret yet.

**Do not run `wrangler secret put ADMIN_TOTP_SECRET` or add the secret in the Dashboard and click Deploy at this stage.** Cloudflare documents that `wrangler secret put` creates a new Worker version and deploys it immediately. A secret-only change now could deploy the old Worker code. See [Cloudflare Secrets documentation](https://developers.cloudflare.com/workers/configuration/secrets/).

At the approved cutover preparation stage:

1. Generate a unique Base32 TOTP secret locally; never paste it into chat, command history, Git, an issue, or a report.
2. Add it to the trusted authenticator application.
3. Prepare the new Worker candidate and its secret together using a version-upload workflow (for example, `wrangler versions upload --secrets-file <private-local-file>`), not the immediate-deploy `secret put` command.
4. Verify the candidate version metadata, code identity, Production D1 binding, and secret name before any deployment.
5. Deploy the exact reviewed candidate only under a separate explicit Production deployment approval.

Never reuse the Staging TOTP secret. Never print or record the secret value. Exact cutover commands must be prepared and checked against the pinned Wrangler version before execution.



## 3. Apply the migrations (NOT AUTHORIZED)

Production D1 currently has neither `schema_migrations` nor Wrangler's `d1_migrations` table. The custom `schema_migrations` table is created by `0001_initial.sql`; Wrangler tracks files separately in `d1_migrations`. Wrangler does not treat the custom table as proof that its own migrations have already been applied.

If the eventual Production apply command is approved, the absent Wrangler tracking table means the runner will initialize it and treat all ten files as unapplied. The exact order is `0001_initial.sql`, `0001_membership.sql`, then `0002_two_product_lines.sql` through `0009_security_audit_indexes.sql`. Although both first files share numeric prefix `0001`, Wrangler records them as two distinct filenames in `d1_migrations`; the lexicographical tie-break places `initial` before `membership`. The local SQL restore/migration rehearsal must execute and verify both files against the verified backup.

Important baseline-migration behavior:

- `0001_initial.sql` is a reconstructed baseline schema file. It creates `schema_migrations` and its `0001_initial` marker, then creates base tables and indexes with `IF NOT EXISTS`.
- `0001_membership.sql` is the older membership/licensing baseline file. It also uses `CREATE TABLE IF NOT EXISTS` / `CREATE INDEX IF NOT EXISTS`, and contains three `INSERT OR IGNORE` seed statements for Product `morningstar-skill-v3` and legal-document IDs `ms-original-license-v3` and `ms-commercial-terms-v0.1`. The 2026-11-30 Production read-only inspection confirmed that all three IDs already exist. The offline rehearsal must verify those IDs in the operator-held backup and confirm the row counts remain unchanged after both 0001 files are applied.
- `0001_membership.sql` does not insert a custom `schema_migrations` marker. It is still a distinct Wrangler migration and must appear as its own row in `d1_migrations`.

Important one-time operations:
- `0002_two_product_lines.sql` changes the existing `morningstar-skill-v3` Product from `available` to `archived` and keeps commercial use disabled. This is an intentional product-catalog change requiring operator approval.
- `0004_rc7_rights_inventory.sql` seeds the RC7 candidate Product, manifest and 18 file-level rights records. These records remain `pending_review`; this is not rights clearance or release authorization.
- `0006`, `0007` and `0008` contain `ALTER TABLE ... ADD COLUMN` statements and are not safe to replay after their columns have been added. They must run exactly once in sequence.
- Migration `0009` was already applied to Staging by direct D1 DDL and read-only verified. Do not run the Wrangler migration runner against that existing Staging database. Production has not received 0009.

Only after the offline rehearsal, manifest review, Staging revalidation, verified backup, resolution of the outstanding Cloudflare Workers Builds failure, and explicit operator approval may the Production command be considered:

```powershell
npx.cmd --yes wrangler@4.169.1 d1 migrations apply morningstar-membership --remote
```

Run it only in an interactive terminal, read the full ten-file confirmation list, and abort unless the target name/ID and all ten filenames match the approved manifest. Do not use `--force`, CI, or a non-interactive shell. This is a Production schema write. Wrangler captures a post-apply backup, but that does not replace the verified pre-migration export.



## 4. Verify read-only

```powershell
npx.cmd --yes wrangler@4.169.1 d1 execute morningstar-membership --remote --command "SELECT name FROM d1_migrations ORDER BY id;"
npx.cmd --yes wrangler@4.169.1 d1 execute morningstar-membership --remote --command "SELECT version FROM schema_migrations ORDER BY version;"
npx.cmd --yes wrangler@4.169.1 d1 execute morningstar-membership --remote --command "SELECT version,status,sha256,file_path FROM skill_releases;"
npx.cmd --yes wrangler@4.169.1 d1 execute morningstar-membership --remote --command "SELECT product_version,status,COUNT(*) AS count FROM commercial_rights_assets GROUP BY product_version,status;"
npx.cmd --yes wrangler@4.169.1 d1 execute morningstar-membership --remote --command "SELECT id,status,commercial_enabled FROM model_products;"
```

Expected initial state after migrations:
- RC7 exists only as a candidate and has no public file path.
- RC7 rights assets remain pending review.
- Model Series product remains draft and commercially disabled.
- No model members, orders, licenses, API keys, quotas, or consent receipts are created.
- No release gate is passed.

## 5. Deployment is a separate decision

Do not deploy the new Worker until:
- the Production migration rehearsal and approved D1 migration have completed and the post-migration read-only checks match expected results;
- a candidate Worker version containing the new MFA code and the unique Production TOTP secret has been uploaded without deploying;
- the exact candidate code, bindings, assets, secret names, rollback version, and rollout plan have been reviewed;
- GitHub Actions `validate` and Cloudflare Workers Builds both pass on the exact release/merge commit; the previously recorded Cloudflare Workers Builds failure on code baseline `536fc8a` must be investigated and closed, not inferred to be fixed from a separate passing validation workflow;
- the latest Staging Worker and D1 are re-queried and the current code's public pages and admin MFA flow are verified;
- an explicit Production deployment approval is recorded.

The existing Production administrator account must be retained. Do not re-run first-admin bootstrap. Generate the unique Production TOTP secret locally and test MFA only after the new Worker candidate is staged and the controlled deployment plan is approved.

Model Series feature flags must remain false until R2, inference, legal documents, privacy/retention, cross-border and consumer transaction gates have been completed.

## Rollback

Do not reverse schema changes by dropping tables or columns. If the Worker deployment fails, roll back the Worker version while preserving the additive D1 schema. Restore the D1 backup only if data corruption is established and after reviewing the impact on writes made since the backup.


### RC8 candidate inventory update — 2026-11-30

Draft PR #2 now contains `migrations/0010_rc8_candidate_inventory.sql`. The migration is included in the 11-file ordered manifest and the offline rehearsal must verify it before any Production migration is considered. It registers RC8 only as a non-downloadable candidate with all 18 assets pending; it must not insert a passed rights review or a published release. The current PR head is `6031f95d720a37c6c8b7ea54efdac97e4faa7f59`; GitHub validation run `46372064994` passed, and the feature branch's Cloudflare Staging Worker deployment build succeeded. These are Draft/Staging facts, not Production authorization.

The Staging D1's existing migration history is special: migrations 0001–0008 are recorded in its custom `schema_migrations`; 0009 was applied directly through the D1 API and is not in that table; Wrangler's `d1_migrations` table was never initialized. Never run `wrangler d1 migrations apply` against that existing Staging database. Before any future Staging 0010 write, retain and SHA-256 verify a local D1 export, inspect the exact migration, apply only that SQL through the approved D1 API operation, and then run read-only verification. Production remains untouched and its migration procedure remains NOT EXECUTED.
