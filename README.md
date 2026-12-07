# MorningStar AI｜Official Website

MorningStar AI 官方網站與公開產品資訊入口。本站以「現實先於理論，存在先於描述」作為核心論述入口，並將思想、免費 Skill、候選版本、商業 Model Series 與發布證據分開呈現。

## Public website map

| Route | Purpose |
|---|---|
| `/` | 首頁：六個主要導覽入口與目前建議版本 |
| `/first-principles.html` | 第一性原理核心論述與相關既有思想脈絡 |
| `/creator.html` | 創作者介紹與原創範圍說明 |
| `/releases.html` | 版本、狀態、下載與授權紀錄 |
| `/authors-and-cc.html` | 作者歸屬、來源與 Creative Commons 授權分層 |
| `/book.html` | 《邏輯無間：晨星起源》正式出版資訊、Google Play 購買與 Google 圖書試閱 |
| `/wanted-employment-law.html` | 公共政策草案與法律審查界線 |
| `/model.html` | 獨立 Model Series 產品入口；未開放狀態 |
| `/privacy.html` | 隱私與資料處理說明草案 |
| `/terms.html` | 網站使用條款草案 |
| `/contact.html` | GitHub 問題回報與合作入口 |
| `/admin.html` | 不從公開導覽連結的管理控制台；需管理員驗證與 MFA |

首頁導覽最多保留六個主要項目。歷史研究、政策、作品與法律文件不再全部塞進首頁導覽列。

## Published ebook / 已正式出版電子書

**《邏輯無間：晨星起源》 — 作者：陳晨星（MorningStarKaLis）**

本書已於 **Google Play 圖書正式上架販售**；並已於 **Google 圖書開放線上試閱**。

- [Google Play 圖書：公開商品頁與購買入口](https://play.google.com/store/books/details?id=auYxEgAAQBAJ)
- [Google 圖書：線上試閱](https://books.google.com/books/about?id=auYxEgAAQBAJ)
- 商品 ID：`auYxEgAAQBAJ`
- 販售地區（共 65 個代碼，依作者提供的 Google Play 商店資訊）：  
  `AR, AT, AU, BE, BO, BR, BY, CA, CH, CL, CO, CR, CZ, DE, DK, DO, EC, EE, ES, FI, FR, GB, GR, GT, HK, HN, HU, ID, IE, IN, IT, JP, KG, KR, KZ, LT, LU, LV, MX, MY, NI, NL, NO, NZ, PA, PE, PH, PL, PT, PY, RO, RU, SE, SG, SK, SV, TH, TR, UA, US, UY, UZ, VE, VN, ZA`

**出版狀態與 MorningStar 其他產品線分開管理：** 本書已出版，不代表 MorningStar Skill Commercial Suite 或 MorningStar AI Model Series 也已公開發售。

## Product lines and release status

### Official Website
公開思想、研究、原始資料界線、政策提案與版本治理資訊。網站不是可下載的 AI 模型，也不代表獨立模型推論服務已完成。

### Free MorningStar Skill
- **Currently public:** v3.1.0（單一 `SKILL.md` 檔），免會員登入。
- **Historical license:** CC BY 4.0，依 v3.1.0 發布時隨附的原始授權與 NOTICE。
- **Candidate:** v3.1.2 RC8 Public-NC 仍是候選版／HOLD，不是 Stable 公開下載。其 18 個成員檔案仍有待完成的權利審查；不得由 ZIP 完整性或部分平台測試推論為整包清權。
- 舊版本授權不因新版本而追溯變更。

### MorningStar AI Model Series
獨立商業產品線，使用獨立會員、契約、API 權限、模型執行環境與私有資產。公開註冊、購買、正式推論及商業授權維持關閉，直到權利、隱私、資料保存、消費者條款、私有儲存、資安與營運關卡全部完成。

## Contact and notifications

- **GitHub Issues** 是目前可確認的公開問題回報入口：[專案 Issues](https://github.com/morningstarkalis/morningstar-ai-official-site/issues)。
- 本站目前沒有已設定的郵件服務，因此不宣稱電子郵件候補名單或自動通知已啟用。
- 目前沒有可核實的 LINE 官方帳號加入網址；不得在網站放入佔位符或猜測連結。
- 在電子郵件候補、LINE 或其他名單收集功能正式啟用前，必須先完成資料用途、告知、保存／刪除、退訂與服務供應商審查。

## Privacy and terms

`/privacy.html` 與 `/terms.html` 目前標示為草案。不得將其描述為已完成律師審查或完整法遵驗收。Model Series 在正式隱私告知、保存／刪除政策、權利請求生命週期與其他發布條件完成前應維持關閉。

## Technology

- Cloudflare Workers + Static Assets
- Cloudflare D1
- GitHub repository: `morningstarkalis/morningstar-ai-official-site`
- Public site root and pages are served from `public/`.
- API routes are served from `src/worker.js`.
- Staging and Production environments must remain separate.
- Secrets, private artifacts, customer data and private model assets must never be committed to this public repository.

## Administrator and security

The administration interface is at `/admin.html` and is intentionally not linked from the public navigation or sitemap. Sensitive administrative operations require server-side authorization and fresh TOTP MFA. Bootstrap requires the one-time `ADMIN_BOOTSTRAP_TOKEN`; after the first administrator is created, remove that secret in the target Cloudflare environment. The bootstrap API rejects a second initialization.

Do not treat a hidden URL, `robots.txt`, or a client-side UI condition as an access-control boundary. Backend authorization and MFA are the security boundary.

## Build, verification and deployment

- Run the repository validation workflow before merging.
- Verify all page routes and links in an anonymous browser.
- Verify the homepage canonical, Open Graph and Twitter metadata.
- Verify OG image MIME type, dimensions and rendering with LinkedIn Post Inspector and LINE sharing.
- Check the privacy and terms notices before enabling any collection or commercial workflow.
- A successful branch preview or CI run does not mean Production was deployed. Production deployment and D1 migration must be separately evidenced.

## License and notices

There is no blanket repository-wide license grant implied by this README. Each file, historical Skill version, article, third-party asset and inherited component remains subject to its own LICENSE, NOTICE and source record. See [authors-and-cc.html](public/authors-and-cc.html) and the corresponding source register.
