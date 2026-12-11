# VORLYNTA AI｜Powered by the MorningStar First-Principles Framework

**VORLYNTA AI 是陳晨星的國際 AI 產品品牌；MorningStar First-Principles Framework 是其原創推理框架。**品牌名稱目前仍屬商標清查中的工作名稱，未取得全球商標核准或排他權利聲明。此倉庫保留 MorningStar 歷史版本、既有著作與技術證據。

**唯一官方主入口 / Official primary entry:** [VORLYNTA AI 官方網站](https://morningstar-ai-official-site.morningstarkalis.workers.dev/)

**聯絡方式 / Contact:** [morningstarkalis@gmail.com](mailto:morningstarkalis@gmail.com) · [LinkedIn 個人檔案](<https://www.linkedin.com/in/morningstarkalis/>)

**先看三組推理示範：** [Before / After 示範頁](https://morningstar-ai-official-site.morningstarkalis.workers.dev/reports/morningstar-three-before-after-examples.html)（說明性示範，不是正式 Benchmark 或受控模型比較。）

This GitHub repository contains the public website source, release disclosures, and supporting records. The official website is the single primary entry for visitors; repository files are supporting source material, not a separate product landing page.



## Product editions at a glance

VORLYNTA is the international product identity. The MorningStar First-Principles Framework remains the original intellectual framework, and the historical release names below are preserved for version and rights traceability. They are not interchangeable builds of one downloadable AI model.

**Canonical version and license status (checked 2026-12-11):** [Public Product & Release Status](docs/PUBLIC-PRODUCT-STATUS.md). The same status matrix is used by the website version cards and the Media Kit.

| Edition | Purpose | Verified status |
|---|---|---|
| **Official Website / 官方網站版** | The public information hub for the first-principles ideas, technical architecture, research, release notes, and product entry points. | Public website and source repository. |
| **Free Skill / 免費 Skill 版** | The public structured-reasoning Skill for visitors who want to experience the workflow. | Historical **v3.1.0** remains a separate release under its original CC BY 4.0 notice. **0.1.0-rc.1** is formally adopted as a **Public Candidate (Not Stable)**; the creator confirms live-platform installation and behavior acceptance is complete. Benchmark adjudication, Gemini aggregate reconciliation, final rights-scope closure, and final ZIP hash verification remain Stable gates. |
| **Commercial Suite / 商業套件版** | A separate commercial product line, distinct from the public website and the free Skill release. | **Planned; not currently for sale or public download.** Commercial licensing is disabled by default pending rights review and publication of final product scope and terms. |

**Important distinction:** the creator's ebook listed below is a separately published work sold through Google Play Books. Its availability does **not** mean that the MorningStar Skill Commercial Suite has been released or that this website's membership area is a working checkout. No payment provider is connected to this website. Do not describe the Commercial Suite as released until its rights, product, security, and licensing gates have been completed and the release is explicitly announced.



## Media Kit / 媒體資料包

- [MorningStar AI Media Kit](press/README.md)
- [Canonical Public Product & Release Status](docs/PUBLIC-PRODUCT-STATUS.md)

## Published book / 已出版電子書

**《邏輯無間：晨星起源》 — 陳晨星**

The creator's ebook is listed for sale on Google Play Books. The product page identifies it as an ebook, published in **December 2026**, with **21 pages**. A read-only Publisher Center check on **2026-12-11** confirmed the listing status as **Live on Google Play** and showed **2026-12-06** as the book-list last-updated date. That is a Publisher Center listing update date, **not** the original publication date or a new-edition release date. Pricing and sales territories were not exposed in this review.

作者陳晨星的電子書《邏輯無間：晨星起源》已於 Google Play Books 上架販售；商品頁標示出版月份為 **2026 年 12 月**，共 **21 頁**。2026 年 12 月 11 日以唯讀方式核對 Publisher Center，確認狀態為 **Live on Google Play**，書籍清單顯示最後更新日為 **2026 年 12 月 6 日**。該日期僅為 Publisher Center 清單更新日期，**不是**原始出版日或新版發行日。本次檢視未取得定價及銷售地區明細。

- [View and buy on Google Play Books](https://play.google.com/store/books/details/%E9%99%B3%E6%99%A8%E6%98%9F_%E9%82%8F%E8%BC%AF%E7%84%A1%E9%96%93_%E6%99%A8%E6%98%9F%E8%B5%B7%E6%BA%90?id=auYxEgAAQBAJ)
- [Official website book section](https://morningstar-ai-official-site.morningstarkalis.workers.dev/#book)

This is a separately published author work. It is not the MorningStar Skill package, does not change any Skill release status, and does not by itself grant commercial-use rights to the framework, Skill, or other assets. The audit record is maintained in [docs/BOOK-PUBLICATION-STATUS.md](docs/BOOK-PUBLICATION-STATUS.md).

## Stack
- Cloudflare Workers + Static Assets
- Cloudflare D1 database: `morningstar-membership`
- GitHub Workers Builds on `main`
- Private package bytes stored in D1 for the current 38 KB package; migrate to a private R2 bucket when package size or downloads warrant it.

## Modules
- Public theory, research, and bilingual landing page
- Member registration and sign-in
- HttpOnly, Secure, SameSite=Lax session cookies; server-side session hashes
- Manual email verification by administrator (email delivery provider not configured)
- Personal/research license request, manual order review, license issuance
- Authenticated package download with SHA-256 verification
- Admin bootstrap, member verification, order review, package upload, audit log
- Commercial terms publication is gated and disabled by default pending rights review
- Product status, release state, and license scope are tracked separately; candidate status is not Stable or full rights clearance



## RC1 Answer Generator — Single-page Analysis

The MorningStar RC1 Answer Generator & Evidence Exporter includes a separately described **Single-page Analysis** tab for one-off exploratory analysis. Its documented flow accepts a proposition or example question, exposes four built-in logical decomposition and validation instructions, and permits full-rules mode only after a SKILL.md has passed the application's verification gate.

The supplied feature specification describes a server call to **POST /api/quick-analyze** using a server-side **GEMINI_API_KEY**, a right-side result/model-metadata panel, and browser Blob downloads in Markdown (.md) and plain text (.txt).

**Formal benchmark boundary:** Single-page Analysis is not part of the batch runner. Its outputs count as **zero** formal answers and must not be used to fill benchmark slots. The feature specification says the existing 120-answer batch workflow, SHA-256 verification, and local IndexedDB records remain unchanged. This statement is documented from the supplied feature description; the application source and endpoint were not independently audited in this website-repository update.

**Zero-cash / availability boundary:** The documented feature uses a server-side Gemini API. This repository update has not independently audited the external application source, deployed endpoint, Gemini billing account, quota, or spending controls. Do not describe this API feature as guaranteed free, always available, or incapable of generating charges. Until account billing conditions are verified, it must not be promoted as a zero-cost service.

**Model compatibility note (2026-12-02):** Google developer-support guidance states that requests using gemini-2.5-flash are routed to gemini-3.5-flash-lite from 2026-12-01. The requested selector model and actual serving-model metadata should therefore be recorded separately where available. [Migration notice](https://discuss.ai.google.dev/t/the-gemini-2-5-pro-option-in-ai-studio-has-disappeared/183556/320).

- [Public feature guide](https://morningstar-ai-official-site.morningstarkalis.workers.dev/reports/morningstar-rc1-single-page-analysis.html)
- [Technical record](docs/technical/MorningStar-RC1-Single-Page-Analysis.md)
- [Dated documentation release record](docs/releases/2026-12-02-single-page-analysis.md)
- [Repository changelog](CHANGELOG.md)

## Deploy
Cloudflare Workers Builds settings:
- Git repository: `morningstarkalis/morningstar-ai-official-site`
- Production branch: `main`
- Deploy command: `npx wrangler deploy`
- Root directory: `/`
- Config: `wrangler.jsonc`
- Static assets: `public/`
- Worker API routes: `/api/*`
- D1 binding: `DB`

## First administrator setup
1. In Cloudflare Dashboard, open Worker `morningstar-ai-official-site`.
2. Settings → Variables and Secrets → Production → Add secret.
3. Name: `ADMIN_BOOTSTRAP_TOKEN`. Value: generate at least 32 random bytes (64+ hex characters). Never commit it to GitHub.
4. Deploy the new version.
5. Open the site, create an account only if desired, then use **First administrator setup**. The bootstrap token can be used exactly once. Bootstrap creates the initial admin account and signs it in.
6. Delete or rotate the bootstrap secret after successful initialization.

## Customer workflow
1. Customer registers and signs in.
2. Administrator verifies the customer email (manual; email sending is not yet configured).
3. Customer accepts the original-work license notice and submits a personal/research request.
4. Administrator reviews payment/reference separately and approves/rejects the order.
5. On approval a license is issued. The license key is displayed once to the administrator; the member account has the entitlement and authenticated download.
6. Download requests require a valid session, verified email, and active license. Files are not publicly linked.

## Commercial licensing
Commercial licensing is **disabled by default**. The site's original-work notice must not be treated as a blanket license for every Skill release or all materials. Historical v3.1.0 retains its own CC BY 4.0 notice; RC1 remains at Conditional Clearance with its package-specific LICENSE / NOTICE and AC-01's separate notice; prior CC BY-NC-SA source expression remains subject to its original terms. RC8's root CC BY-NC-ND 4.0 applies only to author-controlled Layer A expression, not every package member or third-party / AI content. Before enabling commercial requests, the rights holder must confirm ownership/authorization for each commercial addition, exclude non-commercial original content and third-party material, and publish final terms in the administrator console. This workflow is an operational gate, not legal advice. Obtain qualified legal review before taking money.

## Payment and email
- No payment provider is connected. Orders are manual-review requests only; this site does not collect card data or claim that payment is completed.
- No transactional email provider is connected. Email verification is currently performed manually by an administrator.
- Do not enter card numbers, passwords, or secrets into the optional order reference field.

## Security notes / production gate
- Passwords are PBKDF2-HMAC-SHA256 hashes with unique random salts (31,000 iterations); this is a starter configuration optimized for the Workers Free CPU budget, not a substitute for an independent security audit or a dedicated identity provider.
- Sessions are random 256-bit opaque tokens; only SHA-256 hashes are stored in D1.
- Same-origin JSON POST requests, parameterized D1 queries, upload size limits, SHA-256 validation, no-store protected downloads, and admin audit logs are implemented.
- Add managed email verification, password reset, MFA/passkeys, stronger rate limiting, payment-provider webhooks, privacy policy, terms, and security testing before public commercial launch.
- D1 Free plan current limits apply; package storage is capped at 1 MiB per upload in this starter implementation. Move artifacts to private R2 for larger files. R2 is not enabled in the current Cloudflare account connection.

## Public policy proposal

- **《防範僱用通緝犯管理條例》草案**: [Public policy proposal page](https://morningstar-ai-official-site.morningstarkalis.workers.dev/wanted-employment-law.html). The page attributes the policy framework to Chenxing Chen's MorningStar first-principles approach, preserves the Dropbox draft text, and separates the proposal's 30–50% forecast from independently verified outcomes. It is a proposal, not current law or a proven AI enforcement system.

## RC1 Public Candidate — evidence and release governance

**Formal decision:** MorningStar Skill Free Edition 0.1.0-rc.1 is approved for **Public Candidate** distribution, effective 2026-12-02. It is **not Stable**.

- [Public evidence register](docs/releases/2026-12-02-RC1-PUBLIC-EVIDENCE-REGISTER.md)
- [Release decision](docs/releases/2026-12-02-RC1-PUBLIC-CANDIDATE-DECISION.md)
- [Evidence page](https://morningstar-ai-official-site.morningstarkalis.workers.dev/reports/morningstar-rc1-public-candidate-evidence.html)

Key disclosures:
- Creator-confirmed platform installation and behavior acceptance: complete.
- ChatGPT revised evaluator: 393/400 (98.25%), 20/20 cases, zero observed critical failures. The revision withdraws the initial MSB-018 CF-01 finding but retains a D3 deduction for inaccurate bibliographic attribution and imprecise effect-size wording.
- Gemini evaluator B: declared 388/400, while its 20 case totals sum to 393/400; its dimension means also do not reconcile. Written correction/confirmation is pending.
- After the ChatGPT revision, MSB-007 remains a two-point cross-evaluator difference (Gemini B 20, ChatGPT C 18), requiring third-evaluator adjudication. MSB-018 is now 19 vs 18, with no CF-01 observed by either evaluator.
- The Claude 20-question archive is supplemental only: one continuing conversation, memory enabled, no Baseline, not blind, one run, model label self-declared. It does not count toward the formal 120 raw answers.
- Rights status remains Conditional Clearance; no full legal clearance or Stable approval is claimed.

The public register publishes aggregate summaries and creator-supplied public Dropbox links only. Private raw benchmark materials, answer keys, reviewer mappings, signed personal PDFs and credentials are not mirrored into this public repository.

## Repository
https://github.com/morningstarkalis/morningstar-ai-official-site


## Creator music

- All streaming platforms: https://goto.ss/a/fast-lane-taiwan

**Chenxing Chen (Morning Star KaLis / Taiwan KaLis)** is also an independent music artist. The release **Fast Lane Taiwan** is listed by the creator as globally released on 2026-11-30.

- Official website music section: https://morningstar-ai-official-site.morningstarkalis.workers.dev/#music
- Spotify: https://open.spotify.com/album/4487WtsIal6LzN3ZUoyICv
- Apple Music: https://music.apple.com/album/6836258171
- YouTube Music: https://music.youtube.com/playlist?list=OLAK5uy_mY-2TH0FctlSKl_vU_8pPfMoeSK4wBoEc
- KKBOX: https://www.kkbox.com/album/TZWfUDqfIu_YfjzKT3
- LINE MUSIC (TW): https://music-tw.line.me/album/8163142
- JOOX: https://joox.com/album/e4cvJUxPnFs8845E80I0sQ==
- Deezer: https://www.deezer.com/album/1148211061
- TIDAL: https://tidal.com/browse/album/579594306
- FLO: https://www.music-flo.com/detail/album/467397398/albuminfo
- LINE MUSIC (JP): https://music.line.me/webapp/album/mb0000000005fd9f48

A Spotify album embed is available on the official website; visitors must initiate playback, and platform/account/region restrictions may apply.


## P0 — Repository visibility and release status (2026-12-01)

**The two repositories have different purposes and visibility:**
- `morningstarkalis/MorningStar-First-Principles` is the **Private** core/source repository.
- `morningstarkalis/morningstar-ai-official-site` is the **Public** website/build repository. Its branches and Git history are publicly readable.
- Pages output allow-lists and Worker static-asset exclusions limit deployed files; they do **not** make this public GitHub repository or its branches private.
- **Prior candidate-exposure remediation:** the previously identified RC9 package-part files were removed from the two affected branch tips by ref rewrites. A recursive path audit of the 11 currently listed public branch trees found no matching package-part paths or RC9 reconstruction assets in those current trees. This is a statement about current branch-tree paths only. Unreachable Git objects, GitHub caches, forks, mirrors, clones, screenshots, archives and previously downloaded copies may persist; no absolute historical erasure is claimed.
- **RC8 rights inventory:** all 18 archive members are inventoried as N=2 technical/tool-metadata items, M=14 mixed items with expression/provenance/rights scope still pending, and K=2 inherited AC-01 items retained with their separate license notice outside the Layer A root grant. This is not 18/18 rights clearance.
- **RC8:** v3.1.2 candidate only; ZIP SHA-256 `855fc42fed9f987555a0527a413bfc12c21e0c4b88504a04eafeca41cb3af303`. It is not Stable and is not an approved public download.
- Historical **v3.1.0** remains a single-file `SKILL.md` download (10,211 bytes; SHA-256 `d5405cb7e55a7ff99e67089b3da52f24d7dea27df7513d8bba9cc7a7adeb3e3`) under its unchanged historical CC BY 4.0 notice. A separate **MorningStar Skill Free Edition 0.1.0-rc.1** installable ZIP candidate is listed for public-candidate download (22,667 bytes; SHA-256 `465184fae7b1102ef4700c33bfff04d8c16308fd598cb184d865fd4681ea83eb`). RC1 remains **Public Candidate / Not Stable**. The creator confirms real-platform installation and behavior acceptance is complete; this is not universal certification and does not close the open Benchmark or rights gates.

**Release wording rule:** describe v3.1.2 RC8 as a candidate / review pending until its own rights-scope, test, security/installation and release-approval gates pass. A checksum or package-integrity pass does not constitute rights clearance.
## Free public MorningStar Skill

- **Installable candidate ZIP:** [MorningStar Skill Free Edition 0.1.0-rc.1](https://morningstar-ai-official-site.morningstarkalis.workers.dev/downloads/free-edition-0.1.0-rc.1/MorningStar-Skill-Free-Edition-0.1.0-rc.1.zip) — 22,667 bytes; SHA-256 `465184fae7b1102ef4700c33bfff04d8c16308fd598cb184d865fd4681ea83eb`. [Checksum file](https://morningstar-ai-official-site.morningstarkalis.workers.dev/downloads/free-edition-0.1.0-rc.1/MorningStar-Skill-Free-Edition-0.1.0-rc.1.sha256).
- **Candidate status:** 0.1.0-rc.1 is a downloadable **Public Candidate**, not Stable. The creator confirms real-platform installation and behavior acceptance is complete. This does not complete the formal 120-answer Benchmark, resolve MSB-007 or Gemini B's score discrepancy, or close the rights review. Rights status remains **Conditional Clearance**; publication and checksum do not prove package-wide rights clearance or commercial-use approval.
- **Historical v3.1.0 download:** [MorningStar Skill v3.1.0](https://morningstar-skill-v3-1.pages.dev/v3.1.0/) — one `SKILL.md` file only (10,211 bytes; SHA-256 `d5405cb7e55a7ff99e67089b3da52f24d7dea27df7513d8bba9cc7a7adeb3e3`), not a ZIP. Its historical CC BY 4.0 notice remains unchanged and is not retroactively altered by later releases.
- **Separate RC8 status:** v3.1.2 RC8 remains a review candidate, not a published Stable download. No RC8 package link is presented as public.
- **Authorship and license register:** [Public HTML register](https://morningstar-ai-official-site.morningstarkalis.workers.dev/authors-and-cc.html) · [Source Markdown](https://github.com/morningstarkalis/morningstar-ai-official-site/blob/main/AUTHORS_AND_CC_ATTRIBUTION.md)

The register separates author-controlled expression, individual WordPress articles and their CC BY-NC-SA 4.0 notices, disclosed AI-collaboration clues, the inherited AC-01 module and its independent CC BY-NC-ND 4.0 notice, third-party material, tool-generated metadata, and historical releases. No blanket relicensing or package-wide rights clearance is claimed.

## Public trial record — Google AI Studio Web UI (2026-12-02)

A sanitized public record documents the **MorningStar Skill Free Edition RC1｜Google AI Studio Web UI Integrated Trial**. The supplied transcript shows one continuous web conversation using the RC1 ZIP and the 20-question Immediate Test DOCX, followed by one response containing MSB-001–MSB-020.

This is an exploratory integrated-session record only. The AI Studio response explicitly stated that it did not run tests/verify_package.py or perform SHA-256 verification. The supplied excerpt does not identify the model version or exact execution timestamp. Because all 20 answers were produced in one conversation, this is not an isolated-case benchmark, Baseline comparison, independent blind review, or part of the formal 120-answer dataset. **Zero answers from this trial are counted toward the formal 120.**

- [Official website trial record](https://morningstar-ai-official-site.morningstarkalis.workers.dev/reports/morningstar-skill-free-edition-rc1-google-ai-studio-web-ui-trial.html)
- [GitHub source record](https://github.com/morningstarkalis/morningstar-ai-official-site/blob/main/docs/research/MorningStar-Skill-Free-Edition-RC1-Google-AI-Studio-Web-UI-Trial.md)

The public record intentionally excludes the complete private question set, answer key, full raw 20-answer output, and protected Skill core instructions. It lists preliminary qualitative observations and review checkpoints without claiming a score, accuracy rate, improvement percentage, Stable certification, or third-party endorsement.

## Public API pre-flight failure record — RC1 (2026-12-02)

A separate, sanitized diagnostic record documents the RC1 API pre-flight / response-parsing failures exported on 2026-12-02. The Dropbox export declares **7 failure records**. Its metadata reports 38,829 bytes, while the available text extraction returned only 8,683 characters and stopped partway through the sixth record. The public record therefore documents only six identifiable attempts (the sixth diagnostic object is partial), explicitly leaves the seventh entry unreviewed, and does not claim a complete seven-record audit.

The visible subset includes two HTTP 200 entries classified by the harness as `HTTP_200` without enough response-body metadata to determine what was returned, and several MSB-003 attempts where the visible response was `text/html` Warmup HTML rather than the expected JSON API payload. The visible diagnostics do not establish Gemini upstream status or prove a specific Nginx / proxy root cause. Repeated slot keys also mean failure-record count is not unique-question count. Failure records are not completed answers and do not count toward the formal 120-answer benchmark.

- [Official website diagnostic report](https://morningstar-ai-official-site.morningstarkalis.workers.dev/reports/morningstar-skill-free-edition-rc1-api-preflight-failure-proxy-diagnostic.html)
- [GitHub source record](https://github.com/morningstarkalis/morningstar-ai-official-site/blob/main/docs/research/MorningStar-Skill-Free-Edition-RC1-API-Preflight-Failure-Proxy-Diagnostic.md)

The public report excludes the original JSON, prompt text, raw response bodies, request identifiers, and protected Skill core instructions. It makes no claim about model accuracy, improvement percentage, provider fault, or third-party certification. The status remains **partial extraction reviewed; full 7-record audit pending**.

The user subsequently supplied two additional, independently saved FAILURE incidents: (1) HTTP 503 / SERVICE_UNAVAILABLE for `TRIAL::MSB-003::skill-enabled`, with the provider response reporting temporary high demand; and (2) HTTP 429 / RESOURCE_EXHAUSTED for `MSB-001::baseline::RUN-3`, with the API response reporting that the Gemini 3.8 Flash free-tier daily request quota (quotaValue 20, global dimension) had been exceeded and `retryDelay: 23919s`. Both are failures, not completed answers. Their original timestamps and complete JSON entries were not supplied here, and it is not known whether they are already included in the source export's seven declared records. They are therefore listed separately; no combined total is asserted. The public report does not infer a Gemini upstream status from the earlier HTML Warmup response, and makes no claim about model accuracy or improvement percentage.

## Primary First-Principles Entry

The official homepage now leads visitors through a deliberate sequence:

1. **Understand the foundational idea first:** “Reality precedes theory. Existence precedes description.”
2. **Explore the next MorningStar proposition:** “Creation precedes learning; learning depends on creation.”
3. **Then experience the practical tool:** the historical public v3.1.0 single-file release or the separate downloadable RC1 Public Candidate (Not Stable).
4. **Continue to evidence and research:** review experiment design, validation status, and research materials.

The dedicated bilingual First-Principles page presents Chen Chenxing's original argument from objective reality as its lead entry. The homepage hero, primary navigation, overview cards, and theory section all direct visitors to this argument before introducing the Skill. The free Skill section follows the theory section immediately; experiments and research follow the practical entry point. Creator music is placed after the main research and product journey.

- **Primary argument:** https://morningstar-ai-official-site.morningstarkalis.workers.dev/first-principles.html#objective-reality
- **Homepage foundation feature:** https://morningstar-ai-official-site.morningstarkalis.workers.dev/#theory-core
- **Next proposition — creation and learning:** https://morningstar-ai-official-site.morningstarkalis.workers.dev/first-principles.html#creation-learning
- **Published free Skill v3.1.0:** https://morningstar-skill-v3-1.pages.dev/v3.1.0/
- **Homepage source:** [public/index.html](https://github.com/morningstarkalis/morningstar-ai-official-site/blob/main/public/index.html)
- **First-Principles page source:** [public/first-principles.html](https://github.com/morningstarkalis/morningstar-ai-official-site/blob/main/public/first-principles.html)
- **Originator:** Chen Chenxing (MorningStarKaLis)
- **Framework:** MorningStar First-Principles Framework

The Einstein passage remains framed as a rhetorical question, not as an attribution that Einstein claimed mathematics and physics created the world. The v3.1.0 Skill remains separately identified as the published free edition; candidate versions are not presented as stable downloads.
