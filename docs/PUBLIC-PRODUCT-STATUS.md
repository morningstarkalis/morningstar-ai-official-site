# MorningStar AI｜公開產品與版本狀態總表

**核對日期：** 2026-12-11（Asia/Taipei）  
**創辦人暨原創框架提出者：** 陳晨星（MorningStarKaLis）  
**適用範圍：** 對外網站、GitHub README、媒體資料包及公開介紹的版本、功能與授權用語。

> 本文件是目前公開資訊的狀態基準，不是 Stable 認證、法律意見或產品安全審計。若某項目仍屬候選、待審查或未經獨立複驗，對外文字必須保留該限制。

## 1. 品牌定位

**MorningStar AI 是一套以第一性原理為核心的結構化推理框架。**其公開方法聚焦問題界定、定義邊界、前提與依賴關係、反例檢驗、證據校準及可追溯修正。

目前可核對的公開資產包括理論論述、工作流程、Skill 版本、研究與測試紀錄、網站及文件。不得將 MorningStar AI 描述為已完成獨立訓練的基礎模型、大型語言模型或獨立 AI 模型服務。

## 2. 版本狀態卡

| 產品／版本 | 對外狀態 | 可提供的能力／使用方式 | 尚不包含／未完成事項 | 授權與使用邊界 |
|---|---|---|---|---|
| MorningStar Skill v3.1.0 | **歷史公開版** | 單一 `SKILL.md` 檔案；可體驗該歷史版本的公開結構化推理工作流程。 | 不是 ZIP 套件、不是獨立訓練模型，也不是後續 RC1／RC8 的內容或功能保證。 | 依該版本原始隨附的 **CC BY 4.0** 通知處理。此授權只適用於該歷史版本，不得延伸至 RC1、RC8、其他文章或其他作品。 |
| MorningStar Skill Free Edition 0.1.0-rc.1 | **Public Candidate／Not Stable**；可下載供外部試用、評估與回饋 | 安裝候選 ZIP；提供結構化推理工作流程。創作者確認真實平台安裝與行為驗收已完成，但這不是所有平台／環境的通用認證。 | 尚未取得 Stable 核准；正式 120 份 Benchmark 流程未完成；MSB-007 待第三評估者裁決；Gemini B 總分與逐題合計待書面對帳；完整來源與權利範圍清理未結案。 | 權利狀態為 **Conditional Clearance**，不等於整包完整清權。必須閱讀套件內 LICENSE、NOTICE 及 AC-01 獨立授權通知；既有 CC BY-NC-SA 來源表達仍依原始條件處理。不得宣稱完整商業使用權。 |
| MorningStar Skill v3.1.2 RC8 | **審查中的候選版**；沒有核准的正式公開下載 | 候選工作流程與治理文件供內部審查；封裝雜湊可識別候選封包。 | 18 個封裝項目中，14 項為混合表達／來源／權利範圍待確認，2 項為技術／工具中繼資料，2 項為保留獨立授權的 AC-01 繼承檔。尚未 Stable、完整清權或正式發布。 | 根目錄 CC BY-NC-ND 4.0 僅涵蓋作者確實擁有或有權授權的 Layer A 新表達；既有 CC BY-NC-SA 4.0 文章來源與 AC-01 獨立 CC BY-NC-ND 4.0 通知各自保留。不得推定整包或第三方／AI 內容均由根目錄授權涵蓋。 |
| MorningStar Skill v3.1.2 RC9 | **獨立候選紀錄／未核准發布** | 僅可按候選與權利審查紀錄描述。 | 19/19 檔案權利紀錄為 `pending_review`；沒有 Stable 核准，也沒有正式公開下載授權。 | 不得宣稱完整清權、已正式發布或可商業使用。 |
| MorningStar Commercial Suite | **規劃中** | 目前僅可描述為獨立規劃中的產品線。 | 尚未開放購買或公開下載；未完成產品範圍、權利審查、正式授權條款、付款、退款、客服及維運準備。 | 商業授權預設停用；未有正式授權公告前不得收款或承諾商業使用。 |

## 3. 版本授權不可互相套用

1. **v3.1.0：**原始 CC BY 4.0 通知僅屬該歷史公開版本，不因後續版本而追溯變更，也不自動套用至其他版本。
2. **RC1：**以候選 ZIP 內的 LICENSE、NOTICE 及各組件獨立授權通知為準。公開候選發布決議並未宣告整包完整法律清權；來源／授權狀態仍為 Conditional Clearance。
3. **RC8：**根目錄 CC BY-NC-ND 4.0 僅適用於授權人實際擁有或有權授權的 Layer A 新表達。對來源文章、AI 混合內容、第三方素材及 AC-01 不得套用一份總授權取代原有權利條件。
4. **RC9：**與 RC8 是不同候選封裝；RC8 的逐檔矩陣不得套用至 RC9。
5. **完整性不等於權利：**SHA-256／ZIP CRC 可以核對位元或封裝完整性，不能證明作者身分、著作權歸屬、授權相容性、資安、效能或 Stable 核准。

## 4. 功能與服務狀態

### 官方網站

網站是理論、研究、版本狀態與公開資產入口，不是可下載的獨立 AI 模型。首頁的邏輯題示範使用前端規則式回饋，不是模型 API，也不是正式 Benchmark。

### MorningStar Skill

Skill 是可供相容 AI 平台採用的結構化推理工作流程，不代表自行訓練的基礎模型，也不保證零錯誤、絕對正確或特定成功率。公開能力以各版本實際封裝與發布紀錄為準。

### Single-page Analysis

現有功能規格描述其透過伺服器端 Gemini API 進行單一命題探索，並可產生 Markdown／純文字下載。該功能的外部應用程式原始碼、API 端點、部署版本及實際帳務設定未由網站 README 更新獨立審查；可能受供應商配額、可用性及帳務條款影響，不能保證零成本。它不屬正式 120 份 Benchmark 批次，輸出不得填補正式測試答案。

### 會員與授權流程

網站有帳戶註冊／登入、個人或研究授權申請及管理員審核流程。電子郵件核驗與申請審核由管理員人工處理；目前沒有連接付款服務或交易郵件服務。因此不可描述為自動付款商店、即時核驗或自動授權。

## 5. 對外不可使用的描述

- 「MorningStar AI 已完成獨立訓練的基礎模型」。
- 「RC1／RC8／RC9 已是 Stable」或「Benchmark 全面通過」。
- 「所有版本均採 CC BY 4.0」或「所有內容均由同一份 CC 授權涵蓋」。
- 「RC1／RC8 已完成整包權利清理」或「可自由商業使用」。
- 「SHA-256 通過即代表著作權、資安或品質已獲認證」。
- 「會員頁已串接自動付款」或「Single-page Analysis 保證免費且持續可用」。
- 「教育基金或獎學金已開始撥款」。目前沒有可分配商業淨利及實際撥款紀錄。

## 6. 核對來源

- [RC1 Public Candidate Release Decision](https://github.com/morningstarkalis/morningstar-ai-official-site/blob/main/docs/releases/2026-12-02-RC1-PUBLIC-CANDIDATE-DECISION.md)
- [RC1 Public Evidence Register](https://github.com/morningstarkalis/morningstar-ai-official-site/blob/main/docs/releases/2026-12-02-RC1-PUBLIC-EVIDENCE-REGISTER.md)
- [Authorship and CC Attribution Register (RC8／RC9 scope)](https://github.com/morningstarkalis/morningstar-ai-official-site/blob/main/AUTHORS_AND_CC_ATTRIBUTION.md)
- [Official Website](https://morningstar-ai-official-site.morningstarkalis.workers.dev/)
- [GitHub Website Repository](https://github.com/morningstarkalis/morningstar-ai-official-site)
- [Historical v3.1.0 release](https://morningstar-skill-v3-1.pages.dev/v3.1.0/)
- [RC1 candidate download and evidence links](https://morningstar-ai-official-site.morningstarkalis.workers.dev/#free-rc1)

**Last reconciled:** 2026-12-11. Any later release, license, or acceptance change must be supported by a dated record before public copy is changed.
