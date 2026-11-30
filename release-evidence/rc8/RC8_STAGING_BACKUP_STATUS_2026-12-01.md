# RC8 Staging D1 備份／Migration 0010 狀態紀錄（2026-12-01）

Staging Worker：morningstar-ai-official-site-staging
Staging D1：morningstar-membership-staging-v311
D1 ID：74cd1491-8d8b-4e56-8ab8-69839ccc60e8
Production D1：morningstar-membership（ID 028ea21c-486b-47af-8fec-b929d81f7045；本次未修改）

## Staging歷史

- 專案自訂 schema_migrations ledger 記錄0001–0008。
- 0009_security_audit_indexes.sql建立的索引已存在於Staging，但先前透過D1 API建立，未寫入自訂ledger。
- 現有Staging D1沒有Wrangler d1_migrations tracking table。
- runbook明確禁止對此D1使用 wrangler d1 migrations apply，亦不得重播0006／0007或重建Wrangler migration歷史。
- Migration 0010 RC8 candidate inventory 尚未套用至Staging；Preview D1的0010成功不可與Staging混同。

## 匯出操作

2026-12-01透過Cloudflare D1 Export API啟動並完成D1格式SQL export。Cloudflare回報：
- status：complete
- filename：74cd1491-8d8b-4e56-8ab8-69839ccc60e8-00000040-00000000-00005133-2f5c6e7e819235d27b2b1fa6b34da59b.sql
- bookmark：00000040-00000000-00005133-2f5c6e7e819235d27b2b1fa6b34da59b

**限制：** 本次工具通道無法下載Cloudflare回傳的暫時簽署R2 URL；本地工作目錄沒有取得SQL bytes，尚未計算SHA-256，也未檢查檔案內容。因此本次只證明Cloudflare匯出作業已完成，不是本地備份已安全留存及驗證。

## 未執行操作

- 未對Staging執行Migration 0010。
- 未對Staging做資料寫入。
- 未執行Wrangler migration runner。
- 未修改Production Worker、Production D1或Production Secrets。

## Migration 0010安全前置條件

在本地備份真正下載、保存、計算SHA-256並檢查之前，保持0010 HOLD。下載後需記錄D1 ID、export bookmark、時間、檔名、大小、SHA-256；檢查SQL可讀性、schema、索引、trigger/view及尾端完整性；與目前ledger及0009實際索引比對。之後只審查和執行0010本身的SQL，透過直接D1 API操作，不重播歷史migration，並read-only確認RC8 candidate、18筆rights assets、file_path NULL、無rights approval、無published release。Production保持隔離。

結論：匯出作業完成；本地備份驗證未完成；Staging Migration 0010未執行。不得描述為Staging完成驗收。


## 5. Staging Worker and anonymous HTTP verification — 2026-12-01

The current source branch deploy was independently checked as follows:

- Commit `fb82fdc737f08b2cbc5f2e5a0c1e6481e26a2fe0`: Staging Worker build `17f26cf1-6a87-4a2f-8d69-4d0703e0a492`, success; deployed version `826f00ff-f23c-4215-9e8a-c72db551d853`.
- Latest documentation commit `b5d2fc6ff6b13e218d8df52c6fca5b9b348319d5`: Staging Worker build `53cb7016-2fbd-4a6f-87f4-23e36fc881c6`, success; deployed version `2281e684-25ef-4ede-81b7-4554ca0fece4`.
- Both builds used `wrangler.staging.jsonc`, Staging D1 `morningstar-membership-staging-v311`, and Model Series/order/privacy flags were false. The later build uploaded no new static asset files.
- Staging anonymous homepage returned HTTP 200, correct title, no legacy account/login/order portal markers, public catalog reference present, and separate Model Series link present.
- Staging anonymous public catalog returned HTTP 200 with `authentication_required=false`, no Stable release, and RC7 candidate `downloadable=false`.
- Staging anonymous RC8 download route returned HTTP 404 with the expected no-published-stable-release message.

These HTTP checks do not represent a Staging D1 0010 migration. The catalog only lists RC7 because the RC8 inventory migration 0010 remains unapplied. The local Staging SQL backup is still not downloaded/hashed/inspected; do not proceed to 0010 until that precondition is satisfied.


## 6. Latest feature-branch deployment record — 2026-12-01

After the previous HTTP acceptance, the latest feature-branch documentation commit `6e75eb3762e2fff8b5dd4b960d4b4322f7429fbe` was also deployed by the Staging-only trigger `98c85c9d-d36f-41dd-8d5a-2a3833e54e16`.

- Build UUID: `041808a2-3a2d-46b7-8eaf-9997f49ab5cf`
- Build outcome: `success`
- Worker Version ID: `0c68680b-4003-4cdd-8430-cd823e4cd5a3`
- Config: `wrangler.staging.jsonc`
- D1 binding: `morningstar-membership-staging-v311`
- The build log states: 26 assets read, no updated static asset files to upload; all six Model Series / commercial / privacy flags remain `false`.
- No D1 migration was executed by this build.

The anonymous homepage, catalog and RC8 download HTTP captures above were performed against the same public assets and application logic before this documentation-only deployment; the latest build uploaded no static asset changes. This is not a new Staging D1 migration or Production deployment.
