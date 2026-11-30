# RC8 Public Stable 3.1.2｜發布閘門狀態（2026-12-01）

候選包：41,645 bytes；18個項目；SHA-256 855fc42fed9f987555a0527a413bfc12c21c0e4b88504a04eafeca41cb3af303。

## 已完成／已取得證據

- 原始RC8 ZIP bytes已鎖定；SHA-256與sidecar一致。
- ZIP CRC通過；內部SHA256SUMS 17/17相符。
- 使用者確認RC8已在Claude AI網頁版、Gemini、GPT實際安裝並完成問卷作答；不再要求重測。Claude與GPT作答文件存在，Gemini本次未取得獨立輸出檔。
- Chapter09、Chapter11單篇canonical permalink均由Crosswalk v1.5補錄；兩篇各自有CC BY-NC-SA 4.0頁面聲明。
- 18項封裝成員已有逐檔處置表；AC-01模組與獨立notice保持原bytes。
- AC-01 P-14六個來源／書目已有追加查證；2026-12-01已修正USAWC題名、HistoryExtra完整題名及Nature第二作者名。
- PR #2舊的免費Skill會員註冊／登入入口已在功能分支修正為免登入Free Skill說明；Model Series保持獨立入口。此項仍需最新CI／Preview確認，並非Production部署。

## 尚未閉合的阻塞項目

- 權利人對Stable最終封裝中Layer A本人控制的具體表達及雙重授權範圍作最終簽核；AI／第三方例外仍須分離。
- 原著DOCX／EPUB bytes未取得，完整書稿逐段比對未完成。
- ChatGPT／Gemini分享連結及ChatGPT Facebook直播尚無完整原始輸出／逐畫面鏈結；不虛構人類／AI比例。
- AC-01 P-14歷史死亡估計沒有由本專案獨立人口史研究驗證；來源定位不等於數字獨立證實。
- 私有核心repo全Git refs/history secret scan及舊Key撤銷／輪替最終記錄尚未結案。
- Staging D1 export生成成功，但本地SQL檔未下載／未驗hash；不得執行Migration 0010。
- Staging 0010、匿名catalog HTTP、候選下載阻擋與正式下載hash回傳驗收仍未完成。
- Production DB遷移、Worker部署、GitHub Stable Release與正式匿名下載均未完成。
- 若Stable 3.1.2與RC8的18個檔案bytes完全相同、ZIP hash相同，可沿用本次與hash相符的安裝／功能測試；若封裝改變，需重新計算hash並評估測試證據是否適用。

## Go／No-Go

目前為NO-GO for Stable 3.1.2 public launch。這不否定RC8已在指定平台實際可用；只表示權利人最終簽核、私有Git歷史資安、Staging備份／Migration 0010、Production下載驗收仍未閉合。不得建立Stable release或啟用正式下載，直到各關卡有證據。


## 2026-12-01 Staging runtime and HTTP acceptance supplement

- Staging Worker build for commit `fb82fdc737f08b2cbc5f2e5a0c1e6481e26a2fe0`: SUCCESS; version `826f00ff-f23c-4215-9e8a-c72db551d853`.
- Staging Worker build for latest documentation commit `b5d2fc6ff6b13e218d8df52c6fca5b9b348319d5`: SUCCESS; version `2281e684-25ef-4ede-81b7-4554ca0fece4`; no static asset changes were uploaded on the second build.
- Worker config was `wrangler.staging.jsonc`, bound to Staging D1 `morningstar-membership-staging-v311`; all six commercial/privacy feature flags were false.
- Anonymous homepage: HTTP 200; page title correct; old account/login/order portal absent; public release catalog and separate Model Series entry present.
- Anonymous `/api/public/skill/releases`: HTTP 200; authentication not required; no Stable release listed; RC7 candidate remains non-downloadable. RC8 not in Staging catalog because Migration 0010 has not been applied.
- Anonymous RC8 download route: HTTP 404 with the expected “No published stable Skill release exists for this version” response.
- GitHub Actions remains unverified on the current branch head: the latest completed run is still tied to older commit `e24ed3a...` and failed the now-corrected legacy portal assertion. No run on `fb82fdc...` or `b5d2fc6...` was found. Do not claim current CI PASS.
- Pages Preview succeeded on the latest docs commit, but its allow-listed `dist` output is only the historical v3.1.0 page; it is not the Worker homepage deployment.

**Decision unchanged:** RC8 platform usability and exact ZIP integrity are recognized; Stable 3.1.2 remains NO-GO pending rights-holder scope approval, private Git-history security evidence, Staging D1 backup/migration 0010, current-head Actions validation, and Production download verification.
