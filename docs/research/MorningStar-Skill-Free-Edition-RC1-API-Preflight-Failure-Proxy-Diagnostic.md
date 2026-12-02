# MorningStar Skill Free Edition RC1｜API Pre-flight Failure & Proxy Diagnostic Record

**紀錄日期：** 2026-12-02（Asia/Taipei）  
**原創作者：** 陳晨星（MorningStarKaLis / Morning Star KaLis）  
**關聯版本：** MorningStar Skill Free Edition 0.1.0-rc.1  
**紀錄性質：** API pre-flight／網頁代理層診斷紀錄；非模型能力測試結果  
**來源檔案：** `MorningStar-RC1-FAILURES-2026-12-02T01-12-14-277Z.json`（Dropbox）  
**來源匯出時間：** 2026-12-02 01:12:14.277 UTC（台灣時間 09:12:14.277）  
**來源檔案大小：** 38,829 bytes（Dropbox metadata）

> **重要結論：** 原始 Dropbox 匯出檔的頂層欄位宣告 `totalFailures: 7`。目前 Dropbox 文字擷取只回傳 8,683 個字元，內容在第 6 筆紀錄中途結束，因此本報告不宣稱已逐筆核驗全部 7 筆，也不推測第 7 筆的內容。下表只整理原始匯出片段中能辨識的 6 次嘗試；第 6 筆的診斷物件亦只部分可見。此外，使用者另補充 2 筆獨立保存的 FAILURE 事件（HTTP 503 與 HTTP 429），本報告將其另列為補充事件；目前無法確認它們是否已包含在上述 Dropbox 匯出檔內，因此不把它們加進 `totalFailures: 7`，也不計算合併總數。

## 1. 資料完整性與證據邊界

Dropbox metadata 顯示來源檔案大小為 38,829 bytes，伺服器修改時間為 2026-12-02 01:14:55 UTC（台灣時間 09:14:55）。Dropbox 文字擷取本次只回傳 8,683 個字元，並在第 6 筆的 `diagnostic.responseBodySnippet` 中途截斷。這是目前擷取結果的限制，**不能據此判定原始 JSON 檔案本身格式錯誤**。

本紀錄採取以下證據分級：

- **可由可見欄位直接確認：** 匯出檔頂層宣告 7 筆 failure records；部分紀錄的 case、condition、HTTP status、錯誤分類、時間、content type 及部分診斷欄位。
- **尚未完整核驗：** 第 7 筆內容、整份陣列完整性、所有記錄的完整原始回應及所有診斷欄位。
- **不作推論：** 不把 HTTP 200 自動視為成功，也不把 HTTP 200 自動視為模型失敗；不把 HTML Warmup 頁面當成 Gemini 模型答案；不推定未見的上游 HTTP 狀態或故障層。

## 2. 目前可辨識的六次嘗試

以下時間均換算為 Asia/Taipei（UTC+8）。為保護 Benchmark 測試材料，公開表格不包含原始題目文字、完整 prompt、完整 raw response body、完整 failure ID 或任何核心 Skill 指令。

| # | Case／條件 | 可見時間（台灣） | HTTP／分類 | 可確認的觀察 |
|---|---|---|---|---|
| 1 | MSB-001／Baseline／RUN-1 | 08:33:24.429–08:38:10.006 | HTTP 200；`HTTP_200` | 工具將此嘗試記為 FAILURE，但可見片段沒有 content type 或 response body；無法判斷回應本文是否有效。 |
| 2 | MSB-003／Baseline／RUN-1 | 08:41:10.453–08:41:11.857 | HTTP 200；`HTTP_200` | 同樣被記為 FAILURE；可見片段沒有足夠的本文資料判斷原因。 |
| 3 | MSB-003／Skill-enabled／Trial | 08:52:59.100–08:53:03.841 | HTTP 200；`PARSE_FAILURE` | 可見 `contentType: text/html`，本文片段為應用程式啟動等待頁（Warmup HTML），不是預期 JSON API 回應。 |
| 4 | MSB-003／Baseline／RUN-1 | 08:55:14.251–08:55:16.371 | HTTP 200；`PARSE_FAILURE` | 可見 `contentType: text/html`，回應本文為 Warmup HTML；不能視為模型作答。 |
| 5 | MSB-003／Skill-enabled／RUN-1 | 08:55:37.521–08:58:31.680 | HTTP 200；`PARSE_FAILURE` | 可見 `contentType: text/html`，回應本文為 Warmup HTML；不能視為模型作答。 |
| 6 | MSB-003／Skill-enabled／Trial | 08:59:37.486–08:59:45.015 | HTTP 200；`HTML_NON_JSON_RESPONSE` | 可見 POST `/api/generate`、`redirected: false`、`contentType: text/html`、`contentLength: 5435`，回應片段為「Please wait while your application starts...」。診斷物件其餘內容被擷取截斷。 |

### 觀察摘要

1. 前兩筆的 `HTTP_200` 標籤不足以說明模型是否完成生成；現有片段沒有 response body 或 content type 可供判定。應將其保留為「HTTP 200 下的工具層失敗記錄，原因未明」，而不是當成已證實的模型錯誤。
2. 第 3 至第 6 筆可見 HTML 非 JSON 回應。這表示該次呼叫的客戶端收到的內容不是預期 JSON API payload；Warmup 頁面不是模型答案。
3. 第 6 筆的可見診斷記錄顯示請求未被記為 redirect（`redirected: false`）。但這不能證明後端服務或 Gemini 上游的實際狀態，也不足以單憑該筆資料確定是哪一層產生 HTML。
4. 第 6 筆錯誤訊息的分類文字提及 Preview Proxy／Nginx；可直接檢視的獨立欄位則支持「HTTP 200 + text/html + application warmup page」這個較窄的描述。**本報告不把 Nginx 或特定上游 502／503／504 認定為已證實根因。**

## 3. 重複 slot 與計數規則

可見資料中，MSB-003 的 Baseline／RUN-1 和 Skill-enabled Trial 均有重複的 slotKey 或相同測試槽位的多次嘗試。因此：

- `totalFailures: 7` 是來源匯出檔宣告的**失敗紀錄筆數**，不是 7 個不同 Benchmark 題目，也不是 7 個獨立案例。
- 同一 case／condition／run 出現多次紀錄時，必須依 failure ID、時間戳與請求識別資訊區分每次嘗試，不能直接當成獨立題目計數。
- 來源檔案的 note 明確說明 failure records 獨立儲存，且不計為 completed answers。這些失敗紀錄不得充當正式 Benchmark 的完成答案。

## 4. RC1 Skill 雜湊關聯

可見的 Skill-enabled 記錄包含以下 Skill SHA-256：

`429362102082b873fd31589ac84a5414444028e74b2e5d5363c512f4f1f76276`

此值與已凍結的 RC1 `SKILL.md` SHA-256 登記值一致。這只能支持「該記錄所標示的 Skill 雜湊與 RC1 登記值相符」；不能據此證明 API 呼叫成功、Skill 在模型端完整載入，或模型依照 Skill 完成推理。

## 5. 對正式 Benchmark 的處理

此資料應歸類為 **API pre-flight／transport／response parsing 診斷資料**，不得混入模型答案評分。

| 項目 | 處理方式 |
|---|---|
| 失敗紀錄 | 保留原始匯出檔與時間戳，作為故障追蹤證據。 |
| HTTP 200 + 不明本文 | 標記為原因未明；需取得完整 response metadata/body 才能重新分類。 |
| HTTP 200 + HTML Warmup | 標記為非 JSON 回應／傳輸或服務啟動路徑問題；不計為模型答案。 |
| 重複 slot | 保留為多次嘗試，不視為不同題目。 |
| 正式 120 答案 | 只有符合正式 Benchmark 的獨立上下文、固定條件與答案保存規則的有效完成答案，才可計入。 |

本報告不對 MorningStar Skill 的正確率、效能、能力提升比例或 Baseline 勝率作出任何結論。這些失敗紀錄也不構成平台認證、模型供應商故障定論或第三方驗證。

## 6. 待完成的稽核

要把本報告提升為完整逐筆稽核，仍需取得原始 JSON 的完整 bytes 或完整、未截斷的內容，並完成：

1. 解析原始 JSON，確認 7 筆記錄均可成功讀取。
2. 逐筆比對 failure ID、slotKey、case、condition、時間戳、HTTP 狀態、content type、錯誤分類及 response metadata。
3. 對重複 slot 建立 attempt-level 對照，不把重試計為額外題目。
4. 依完整回應欄位判斷哪些是工具／解析失敗，哪些仍無法分類；不從 HTML 頁面反推未觀察到的 Gemini 上游狀態。

在上述核驗完成前，本文件維持為**部分可讀資料的保守診斷摘要**，不標示為完整七筆逐筆審計。

## 7. 後續補充的兩筆 FAILURE 事件（與原始匯出分開列示）

以下兩筆由使用者在本次對話補充，並明確表示已各自獨立保存為 FAILURE，未標記為完成，且不計入正式答案數量。這兩筆沒有提供原始 timestamp、完整匯出 JSON 路徑或可供本次重新讀取的完整記錄，因此只按使用者提供的錯誤回應摘要記錄；不聲稱已從原始 JSON 再次獨立驗證。

| 補充事件 | Case／條件 | HTTP／錯誤狀態 | 來源回應可確認內容 | 分類 |
|---|---|---|---|---|
| A | `TRIAL::MSB-003::skill-enabled` | HTTP 503／`SERVICE_UNAVAILABLE`／`UNAVAILABLE` | 模型服務回報「currently experiencing high demand」，並提示需求尖峰通常暫時，建議稍後重試。 | 服務端暫時不可用／高需求；不等同 HTML Warmup，也不能據此判為模型答案錯誤。 |
| B | `MSB-001::baseline::RUN-3` | HTTP 429／`RATE_LIMIT`／`RESOURCE_EXHAUSTED` | 回應指出 `generativelanguage.googleapis.com/generate_content_free_tier_requests` 的每日免費層請求配額已超限；模型為 `gemini-3.8-flash`，quotaValue 為 `20`，quotaId 為 `GenerateRequestsPerDayPerProjectPerModel-FreeTier`，location 為 `global`，retryDelay 為 `23919s`（約 6 小時 38 分 39 秒）。 | 供應商 API 配額耗盡；不是模型推理失敗，也不是 Skill 載入錯誤。 |

### 對批次與正式答案數的影響

- 503 與 429 是兩種不同故障：前者是服務暫時不可用／高需求，後者是 API 免費層每日請求配額耗盡。
- 429 回應明確指出免費層每日配額為 20 次請求（該次回應中的模型與專案配額維度）；這是該錯誤訊息所報告的當下配額，不應推廣為所有 Gemini 型號、所有帳戶或未來時段的固定配額。
- 錯誤回應中的 `retryDelay: 23919s` 是該次服務回傳的等待資訊，不代表配額已自動重設或稍後重試必定成功。
- 兩筆都已由使用者明確表示獨立保存為 FAILURE；保留原始錯誤分類，不改寫成 completed、答案或模型分數。
- 由於無法確認兩筆補充事件是否已包含在原始 Dropbox 匯出檔內，**原始檔宣告的 7 筆與這 2 筆補充事件分開呈現，不推算 9 筆總數**。
- 正式 Benchmark 只計入符合獨立上下文、固定條件及答案保存規則的有效完成答案；這兩筆均不計入正式 120 份答案。

## 8. 公開與隱私範圍

公開版本只保留必要的錯誤分類、時間區間、測試條件與診斷限制。完整 JSON、原始題目、完整 prompt、原始回應本文、內部請求識別值與受保護的 Skill 核心內容不放入公開網站或公開 GitHub 文件。

---

**紀錄維護：** MorningStar AI Official Website / Research Records  
**狀態：** Partial extraction reviewed; full 7-record audit pending.
