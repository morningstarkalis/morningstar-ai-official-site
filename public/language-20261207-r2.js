(function () {
  "use strict";
  var path = (location.pathname || "/").replace(new RegExp("/+$"), "") || "/";
  var canonicalNode = document.querySelector('link[rel="canonical"]');
  if (canonicalNode) {
    try {
      var canonicalPath = new URL(canonicalNode.href, location.href).pathname.replace(new RegExp("/+$"), "") || "/";
      if (canonicalPath) path = canonicalPath;
    } catch (_) {}
  }
  if (path === "/index.html") path = "/";
  var translations = {
    "/": {
      "跳到主要內容":"Skip to main content","選單":"Menu","核心命題":"Core propositions","推理框架":"Reasoning framework","免費 Skill":"Free Skill","證據與版本":"Evidence & releases","作者與作品":"Creator & works","合作聯絡":"Contact",
      "現實先於理論，存在先於描述。":"Reality precedes theory; existence precedes description.",
      "創造優先於學習。":"Creation precedes learning.",
      "先承認既定現實，再以規則、反例與證據檢驗結論。":"Begin with established reality, then test conclusions through rules, counterexamples, and evidence.",
      "這是陳晨星（MorningStarKaLis）提出並發展的 MorningStar 核心命題，也是推理框架的起點。MorningStar 將思想轉化為可檢視的問題拆解與推理步驟。":"These are the core propositions advanced by Chen Chenxing (MorningStarKaLis) and the starting point of the MorningStar reasoning framework. MorningStar turns these ideas into inspectable problem decomposition and reasoning steps.",
      "閱讀核心論述":"Read the core thesis","免費下載 Skill v3.1.0 ↗":"Get the free Skill v3.1.0 ↗","公開版本：":"Public release: ","MorningStar Skill v3.1.0（歷史公開穩定版）。":"MorningStar Skill v3.1.0 (historical public stable release).",
      "RC8 Public-NC 仍為候選版／HOLD，尚非 Stable 公開下載。":"RC8 Public-NC remains a candidate / HOLD and is not a public Stable download.",
      "PROPOSITION 01":"PROPOSITION 01","現實先於理論，存在先於描述。":"Reality precedes theory; existence precedes description.",
      "在人類建立數學、物理、文字與各種理論之前，世界中的人、事、物與自然現象已經存在。理論、語言與數學是人類描述及理解現實的工具，不是現實存在的創造者。":"People, things, and natural phenomena existed before humans developed mathematics, physics, writing, or theories. Theories, language, and mathematics are tools for describing and understanding reality; they do not create existence itself.",
      "描述現實，不等於創造現實。":"Describing reality is not the same as creating it.",
      "這個命題要求先區分客觀存在與人類對存在的描述，再檢查描述是否符合可觀察的事實。":"This proposition asks us to distinguish objective existence from human descriptions of it, then examine whether those descriptions fit observable facts.",
      "閱讀完整核心論述 ↗":"Read the full thesis ↗","PROPOSITION 02":"PROPOSITION 02","創造優先於學習；學習卻必須依附創造。":"Creation precedes learning; learning depends on creation.",
      "晨星理論的核心表述是：知識的根源來於意識中的先行創造概念，無關學習。創造可以不以先行學習為必要條件；而學習某個已被提出、發現或表述的知識對象，則必須以該對象已經存在為前提。":"A central MorningStar thesis is that knowledge originates in prior creative concepts within consciousness, rather than learning alone. Creation need not be preceded by formal learning; learning a particular object of knowledge, however, presupposes that the object has already been proposed, discovered, or expressed.",
      "創造優先於學習，學習卻必須依附創造。":"Creation precedes learning; learning depends on creation.",
      "這裡討論的是創造與學習在知識對象成立上的先後依賴，不應將其誤讀為所有創造活動都不受既有經驗影響。":"This concerns the order of dependency in the formation of a knowledge object. It should not be read as claiming that all creation is unaffected by prior experience.",
      "閱讀創造與學習論述 ↗":"Read the creation-and-learning thesis ↗","FROM PRINCIPLES TO PRACTICE":"FROM PRINCIPLES TO PRACTICE","從命題到推理流程":"From propositions to a reasoning workflow",
      "MorningStar 將核心命題轉化為一套結構化推理流程。以下是方法示意，不代表已完成一個獨立大型語言模型或自動化推論服務。":"MorningStar translates its core propositions into a structured reasoning workflow. The steps below illustrate the method; they do not claim that an independent large language model or automated inference service has been completed.",
      "查看 MorningStar AI Model Series 的獨立產品狀態 ↗":"View the separate product status of MorningStar AI Model Series ↗",
      "01":"01","先驗概念與問題表徵":"Prior concepts and problem framing","界定問題、對象、條件與已知事實。":"Define the problem, subject, conditions, and known facts.",
      "02":"02","規則與約束":"Rules and constraints","明確列出成立條件、限制及不可違反的規則。":"State the conditions, limitations, and rules that must not be violated.",
      "03":"03","候選解生成與比較":"Generate and compare candidate solutions","提出可能解釋，逐一檢查其依據與適用範圍。":"Propose possible explanations and examine the basis and scope of each.",
      "04":"04","反例檢查與歷史紀錄":"Counterexample checks and history",
      "尋找反例，保留推理過程及可追溯紀錄。":"Look for counterexamples and preserve traceable reasoning records.",
      "05":"05","評估、追蹤與版本管理":"Evaluation, tracking, and version control","標示驗證結果、尚未解決的問題及版本差異。":"Record verification results, unresolved issues, and version differences.",
      "FREE PUBLIC EDITION":"FREE PUBLIC EDITION","免費 MorningStar Skill":"Free MorningStar Skill",
      "目前公開提供的版本是 v3.1.0，單一 SKILL.md 檔案，無需註冊會員即可取得。請依各版本隨附的授權與 NOTICE 使用。":"The currently public release is v3.1.0, provided as a single SKILL.md file and available without membership registration. Use each release according to its accompanying license and NOTICE.",
      "PUBLIC / v3.1.0":"PUBLIC / v3.1.0","免費公開版":"Free public edition","目前可公開取得的歷史穩定版。單一 SKILL.md，依該版原始通知採 CC BY 4.0。":"The historical stable release currently available to the public. A single SKILL.md file, licensed under CC BY 4.0 according to that release's original notice.",
      "取得 v3.1.0 ↗":"Get v3.1.0 ↗","CANDIDATE / HOLD":"CANDIDATE / HOLD","v3.1.2 RC8 Public-NC":"v3.1.2 RC8 Public-NC",
      "候選版，尚未完成全部權利審查，不是 Stable，也沒有正式公開下載。":"Candidate release. Rights review is not yet complete; it is not Stable and has no official public download.",
      "查看發布閘門與版本紀錄 ↗":"View release gates and version history ↗","MODEL SERIES":"MODEL SERIES","MorningStar AI Model Series":"MorningStar AI Model Series",
      "與免費 Skill 分離的獨立產品線。目前尚未開放公開註冊、購買或正式模型推論。":"A separate product line from the free Skill. Public registration, purchases, and production model inference are not yet available.",
      "查看產品線狀態 ↗":"View product-line status ↗","不同版本的授權分別適用，不會因為新版本發布而追溯改變舊版本的授權。":"Licenses apply to their respective releases. Publishing a new version does not retroactively change the license of an earlier release.",
      "EVIDENCE / RELEASE GOVERNANCE":"EVIDENCE / RELEASE GOVERNANCE","證據與版本紀錄":"Evidence and release history",
      "性能、測試與發布狀態必須能連回原始資料、測試集、版本及評分方法。尚未完成的項目明確標示為待辦，不將候選版描述成穩定版。":"Performance, testing, and release status must be traceable to source data, test sets, versions, and scoring methods. Incomplete items are marked as pending; candidate releases are not described as stable.",
      "查看版本與發布紀錄 ↗":"View release history ↗","版本狀態分開標示":"Release statuses are distinguished","已公開版本、候選版本與尚未開放產品線各自呈現。":"Public releases, candidate releases, and unopened product lines are presented separately.",
      "授權依版本管理":"Licensing is version-specific","每個版本須對應自己的授權、來源及權利紀錄。":"Each release must have its own license, source, and rights record.",
      "證據不以宣稱取代":"Claims do not replace evidence","測試結果、評估分歧與發布阻塞項目以可追溯資料為準。":"Test results, evaluation disagreements, and release blockers are governed by traceable records.",
      "CREATOR / WORKS":"CREATOR / WORKS","陳晨星（MorningStarKaLis）":"Chen Chenxing (MorningStarKaLis)",
      "MorningStar AI 創辦人及 MorningStar 第一性原理框架提出者。以下為核心論述的延伸、作品與實際應用。":"Founder of MorningStar AI and originator of the MorningStar first-principles framework. The following sections present related writing, creative works, and applications.",
      "《邏輯無間：晨星起源》":"Logic Without Bounds: MorningStar Origin","電子書作品。出版資料與可核對的書籍資訊集中於作品頁。":"An e-book. Publication details and verifiable book information are provided on its dedicated page.",
      "查看書籍與出版資料 ↗":"View book and publication information ↗","公共政策草案":"Public policy proposal",
      "以第一性原理分析制度問題的政策提案。本文為草案，不是現行法律或法律意見。":"A policy proposal applying first-principles analysis to institutional issues. This is a draft, not enacted law or legal advice.",
      "閱讀政策草案 ↗":"Read the policy proposal ↗","獨立音樂作品。透過作品入口查看串流平台資訊。":"An independent music release. Visit the work page for streaming-platform information.",
      "前往音樂作品入口 ↗":"Visit the music release ↗","閱讀創作者介紹與原創範圍 ↗":"Read the creator profile and originality scope ↗",
      "CONTACT / COLLABORATION":"CONTACT / COLLABORATION","研究、回報與合作":"Research, reports, and collaboration",
      "歡迎提出研究討論、技術回報與合作提案。公開聯絡入口以目前已確認可用的管道為準；本站不放置未設定的電子郵件或 LINE 佔位連結。":"Research discussions, technical reports, and collaboration proposals are welcome. Only verified public contact channels are listed; this site does not publish unconfigured email or LINE placeholders.",
      "前往聯絡與合作頁 ↗":"Go to contact and collaboration ↗","作者介紹":"Creator profile","書籍":"Book","版本紀錄":"Release history","授權與歸屬":"Licensing and attribution",
      "隱私與資料處理":"Privacy and data handling","使用條款":"Terms of use","GitHub":"GitHub",
      "創辦人暨原創框架提出者：陳晨星（MorningStarKaLis）":"Founder and originator of the framework: Chen Chenxing (MorningStarKaLis)",
      "© 2026 MorningStar AI。公開資訊以各頁標示的版本、來源與證據為準。":"© 2026 MorningStar AI. Public information is governed by the versions, sources, and evidence identified on each page."
    },
    "/first-principles.html": {
      "金／藍":"Gold / Blue",
      "相關既有論述與原創範圍":"Related prior discourse and originality scope",
      "「現實先於理論，存在先於描述」所涉及的外在世界獨立性，與哲學實在論、形上學實在論及科學哲學有長期交會。將理論、模型或語言視為對世界的描述，也與「表徵不等於其所指對象」的既有討論相近。":"The independence of the external world involved in “reality precedes theory; existence precedes description” has long intersected with philosophical realism, metaphysical realism, and philosophy of science. Treating theories, models, or language as descriptions of the world also relates to the established distinction between a representation and the object it represents.",
      "因此，MorningStar 的原創主張應限於陳晨星所提出的具體表述、問題拆解方式、論證組織，以及這套框架在 Skill、研究與政策上的應用；不主張首次發明「實在論」或一般性的「地圖不等於疆域」思想。":"Accordingly, MorningStar’s originality claim is limited to Chen Chenxing’s specific formulations, methods of problem decomposition, organization of arguments, and applications of the framework in Skill, research, and policy. It does not claim to have invented realism or the general “map is not the territory” idea.",
      "延伸閱讀：":"Further reading: ",
      "這些文獻僅供比較，不表示 MorningStar 與任一學派完全相同。":"These references are provided for comparison and do not mean that MorningStar is identical to any particular school of thought.",
      "作者：台灣 陳晨星（Morning Star KaLis / Taiwan KaLis）。本文為《邏輯無間：晨星起源》的延伸論述草案。引用資料各依其原始出版來源。":"Author: Chen Chenxing, Taiwan (Morning Star KaLis / Taiwan KaLis). This is an extended essay draft related to Logic Without Bounds: MorningStar Origin. Each reference remains attributed to its original publisher."
    },
    "/contact.html": {
      "聯絡與合作":"Contact & Collaboration","回報網站問題、提出研究討論或合作提案，請使用以下公開專案入口。請勿在 GitHub 公開議題貼上密碼、API 金鑰、身分證號、會員資料或其他機密資訊。":"For website reports, research discussions, or collaboration proposals, use the public project channels below. Do not post passwords, API keys, identity numbers, member information, or other confidential data in public GitHub issues.",
      "GitHub 專案回報":"GitHub project reports","適合網站錯誤、文件更正、版本問題、技術回報與功能建議。":"Use this channel for website bugs, document corrections, release issues, technical reports, and feature suggestions.",
      "前往 MorningStar 官方網站 GitHub Issues ↗":"Open MorningStar official website GitHub Issues ↗","研究與合作":"Research & collaboration",
      "請在議題中簡要說明合作主題、預期成果與聯絡方式；公開議題內容會依 GitHub 平台的公開設定顯示。":"Briefly describe the collaboration topic, expected outcome, and a way to contact you in the issue. Public issues are visible according to GitHub's settings.",
      "MorningStarKaLis GitHub 個人頁 ↗":"MorningStarKaLis GitHub profile ↗",
      "本網站尚未配置可核實的公開聯絡信箱或 LINE 官方帳號加入網址，因此不刊登猜測或佔位連結。":"This site has no verified public email address or LINE Official Account join URL configured, so no guessed or placeholder links are published.",
      "返回首頁":"Back to home","隱私與資料處理說明":"Privacy and data handling notice","使用條款":"Terms of use"
    },
    "/releases.html": {
      "版本與發布紀錄":"Release & Version History","版本號、下載狀態、授權與證據是不同欄位。只有通過各自發布關卡的版本，才會標示為 Stable 或提供正式下載。":"Version numbers, download status, licensing, and evidence are separate fields. A release is labelled Stable or made available for official download only after it passes its applicable release gates.",
      "MorningStar Skill":"MorningStar Skill","版本":"Version","狀態":"Status","下載／授權":"Download / License","說明":"Description","已公開歷史穩定版":"Historical public stable release",
      "下載／閱讀 SKILL.md ↗":"Download / view SKILL.md ↗","CC BY 4.0（依該版原始通知）":"CC BY 4.0 (according to the original notice for that release)",
      "目前可公開取得的歷史版本，單一 SKILL.md 檔。其原始授權不因後續版本改變。":"The historical release currently available to the public, provided as a single SKILL.md file. Its original license is not changed by later releases.",
      "候選版／HOLD":"Candidate / HOLD","目前沒有 Stable 公開下載":"No public Stable download is available",
      "18 個檔案的權利審查仍有待完成項目；不應視為已完成整包清權。":"Rights review for 18 files still has outstanding items; the package must not be treated as fully cleared.",
      "RC8 已有特定平台的安裝／使用紀錄，但平台可用性、檔案完整性、權利審查與 Stable 發布批准是不同判定，不可互相替代。":"RC8 has installation or usage records on certain platforms. Platform availability, file integrity, rights review, and Stable-release approval are separate determinations and must not be treated as interchangeable.",
      "規劃中／尚未開放":"Planned / not yet available",
      "Model Series 是獨立的商業產品線，涉及獨立會員、契約、API 權限、私有模型資產與推論服務。目前商業啟用條件尚未全部完成，沒有公開購買或正式推論服務。":"Model Series is a separate commercial product line with its own membership, contracts, API permissions, private model assets, and inference service. Its commercial launch requirements are not all complete; there is no public purchase flow or production inference service.",
      "查看 Model Series 目前狀態 ↗":"View the current Model Series status ↗","可追溯發布證據":"Traceable release evidence",
      "公開發布阻塞清單 ↗":"Public release blockers ↗","RC8 發布閘門狀態 ↗":"RC8 release-gate status ↗","GitHub 發布治理說明 ↗":"GitHub release governance ↗",
      "返回首頁":"Back to home","聯絡與合作":"Contact & collaboration"
    },
    "/privacy.html": {
      "隱私與資料處理說明":"Privacy & Data Handling Notice","本文為網站資料處理說明草案，尚待資料控制者身分、保存期限、刪除實作與法律審查最終確認。Model Series 在這些項目完成前維持不開放狀態；本文不表示產品已完成法遵驗收。":"This is a draft description of website data handling. The data controller's identity, retention periods, deletion implementation, and legal review remain subject to final confirmation. Model Series remains unavailable until these items are completed. This notice does not represent completed compliance verification.",
      "文件版本：":"Document version: ","更新日期：":"Last updated: ","一、適用範圍":"1. Scope",
      "本說明涵蓋 MorningStar AI 官方網站、免費公開 MorningStar Skill 的瀏覽與下載，以及另行規劃的 Model Series。免費 Skill 公開下載不需要會員帳號；Model Series 使用獨立帳戶和服務流程，目前尚未開放一般註冊、購買或模型推論。":"This notice covers the MorningStar AI official website, browsing and downloading the free public MorningStar Skill, and the separately planned Model Series. The free Skill download does not require a member account. Model Series uses a separate account and service flow and is not yet open for general registration, purchases, or model inference.",
      "二、目前網站是否收集候補名單":"2. Does the site currently collect a waitlist?",
      "首頁目前不設電子郵件候補表單，也不收集電子報或商業套件候補名單。網站尚未配置交易郵件服務，因此不會宣稱已提供自動郵件通知。正式聯絡入口請使用":"The homepage currently has no email waitlist form and does not collect newsletter or commercial-suite waitlist registrations. No transactional email service is configured, so the site does not claim to provide automatic email notifications. For official contact, use the ",
      "聯絡頁":"contact page","三、可能涉及的資料類型":"3. Types of data that may be involved",
      "當你瀏覽公開網站時，網站託管與安全服務可能依服務運作處理連線、請求與安全日誌資料。":"When you browse the public website, hosting and security services may process connection, request, and security-log data as part of service operations.",
      "如果未來 Model Series 開放，帳戶流程可能處理電子郵件、顯示名稱、密碼雜湊、登入 Session、授權、API 金鑰中繼資料、用量與必要的稽核事件。":"If Model Series opens in the future, its account flow may process email addresses, display names, password hashes, login sessions, licenses, API-key metadata, usage data, and necessary audit events.",
      "如未來啟用支援或個資權利請求流程，可能處理你主動提交的請求內容與處理紀錄。":"If support or personal-data-rights request workflows are enabled in the future, the submitted request content and handling records may be processed.",
      "目前不能把上述「未來可能處理」描述成已經啟用的商業會員服務。正式開放前應公布實際欄位、蒐集目的、處理依據與完整資料流程。":"The future data processing described above must not be presented as an already active commercial membership service. Before launch, the actual fields, collection purposes, legal bases, and complete data flows should be disclosed.",
      "四、服務供應商與跨境處理":"4. Service providers and cross-border processing",
      "目前網站使用 Cloudflare Workers、Static Assets 與 D1 等服務。專案內部資料盤點曾記錄 D1 區域為 APAC，但不能因此宣稱所有資料僅儲存在台灣。其他郵件、付款、分析或模型推論處理者，尚未確認為正式啟用服務；未經核實不應推定已配置或不存在。":"The site currently uses services including Cloudflare Workers, Static Assets, and D1. An internal project inventory recorded the D1 region as APAC, but this does not establish that all data is stored only in Taiwan. Other email, payment, analytics, or model-inference processors have not been confirmed as active services; their configuration or absence should not be assumed without verification.",
      "五、保存、刪除與安全":"5. Retention, deletion, and security",
      "正式資料保存期限與備份刪除週期尚待核准。不能在未完成決定和系統驗收前宣稱已設置固定保存天數或完整刪除流程。未來若啟用個人資料處理，應先完成目的限制、最小化、權限控管、加密、稽核、事件應變與資料主體權利流程。":"Formal data-retention periods and backup-deletion cycles are still awaiting approval. Fixed retention periods or a complete deletion process must not be claimed before decisions and system verification are complete. Before personal-data processing is enabled, purpose limitation, data minimization, access controls, encryption, auditing, incident response, and data-subject-rights procedures should be completed.",
      "六、你的權利與聯絡方式":"6. Your rights and contact",
      "依適用法規，你可能得就個人資料請求查詢或閱覽、製給複製本、補充或更正、停止蒐集處理利用及刪除。正式請求管道、身分核驗與處理期限，應於服務啟用前由資料控制者確認。現階段可先透過":"Subject to applicable law, you may be entitled to request access to or review of your personal data, obtain copies, supplement or correct it, stop its collection, processing, or use, and request deletion. The formal request channel, identity verification, and response periods must be confirmed by the data controller before service launch. At this stage, you may use the ",
      "聯絡頁提交一般問題；公開 GitHub 議題請勿附上敏感個資。":"to submit general questions. Do not include sensitive personal data in public GitHub issues.",
      "七、版本更新":"7. Updates",
      "本說明如有重大變更，將更新本頁版本及日期。啟用會員註冊、電子郵件候補、付款或推論服務前，必須先完成適用的正式告知、契約與資料流程審查。":"Material changes to this notice will be reflected in the version and date on this page. Before enabling membership registration, an email waitlist, payments, or inference services, the applicable formal notices, contracts, and data-flow reviews must be completed.",
      "法規核對入口：":"Legal reference: ","個人資料保護法（全國法規資料庫）":"Personal Data Protection Act (Laws & Regulations Database)",
      "返回首頁":"Back to home","使用條款":"Terms of use"
    },
    "/terms.html": {
      "使用條款":"Terms of Use","本文為一般網站使用條款草案，尚待正式營運者資料、交易條款與適用法規審查。Model Series 尚未開放購買或正式提供推論服務。":"This is a draft of general website terms of use. The operating entity's details, transaction terms, and applicable legal review remain to be confirmed. Model Series is not yet open for purchase or production inference services.",
      "文件版本：":"Document version: ","更新日期：":"Last updated: ","一、網站內容與用途":"1. Website content and purpose",
      "本網站用於介紹 MorningStar 的思想框架、Skill 工作流程、研究文件、作品與版本發布狀態。網站中的理論主張、研究假說、政策草案與實驗紀錄，應依各頁明示的來源、證據與限制理解。":"This website introduces the MorningStar framework, Skill workflow, research documents, creative works, and release status. Theoretical claims, research hypotheses, policy proposals, and experiment records must be understood in light of the sources, evidence, and limitations stated on each page.",
      "二、Skill 與版本授權":"2. Skill and version licensing",
      "每個 MorningStar Skill 版本均應依該版本隨附的 LICENSE、NOTICE、來源紀錄及授權頁面判定。歷史版本的授權不因後續發布而追溯變更。v3.1.0 的歷史公開版本依其原始 CC BY 4.0 通知使用；後續候選版本不因版本號較新而自動取得相同授權。":"Each MorningStar Skill release is governed by its accompanying LICENSE, NOTICE, source records, and licensing page. The license of a historical release is not retroactively changed by later publications. The historical public v3.1.0 release is used under its original CC BY 4.0 notice; later candidate releases do not automatically receive the same license simply because their version numbers are newer.",
      "本網站沒有授予未明確列出的商業使用、再散布、改作、轉授權或模型部署權利。第三方素材、承襲文章與獨立授權模組，仍依其各自權利聲明處理。":"This website grants no commercial-use, redistribution, adaptation, sublicensing, or model-deployment rights unless expressly stated. Third-party materials, inherited articles, and separately licensed modules remain subject to their own rights notices.",
      "三、研究與政策內容的界線":"3. Limits of research and policy content",
      "研究論述與政策草案不是法律、醫療、財務或其他專業意見。政策草案不是現行法規，也不授權任何人採取只有法律或主管機關才能行使的權力。請依頁面所列日期與權威來源自行核對。":"Research discussions and policy proposals are not legal, medical, financial, or other professional advice. A policy proposal is not current law and does not authorize anyone to exercise powers reserved to law or competent authorities. Verify information against the dates and authoritative sources listed on each page.",
      "四、產品狀態":"4. Product status",
      "免費 Skill 公開版不需登入。MorningStar AI Model Series 是獨立產品線，目前尚未開放公開註冊、購買或正式模型推論。不得將候選版本、預覽部署或規劃內容描述為正式 Stable 產品。":"The public free Skill does not require login. MorningStar AI Model Series is a separate product line and is not yet open for public registration, purchase, or production model inference. Candidate releases, preview deployments, and planned features must not be described as production Stable products.",
      "五、外部服務與連結":"5. External services and links",
      "本網站可能連結至 GitHub、Google Play Books、音樂串流平台或其他第三方網站。第三方服務的內容、可用性、隱私與使用條款由其各自提供者管理。":"This website may link to GitHub, Google Play Books, music-streaming platforms, or other third-party websites. The content, availability, privacy, and terms of those services are managed by their respective providers.",
      "六、內容更正與聯絡":"6. Corrections and contact",
      "如發現內容錯誤、來源問題或授權疑慮，請透過":"To report an error, source issue, or licensing concern, use the ",
      "聯絡與合作頁":"Contact & Collaboration page","提交回報。請勿在公開議題中張貼密碼、API 金鑰或他人個人資料。":" to submit a report. Do not post passwords, API keys, or another person's personal data in public issues.",
      "返回首頁":"Back to home","隱私說明":"Privacy notice","聯絡頁":"Contact page"
    },
    "/book.html": {
      "← 返回官方網站":"← Back to official site","BOOK / DIGITAL PUBLICATION":"BOOK / DIGITAL PUBLICATION",
      "邏輯無間：晨星起源":"Logic Without Bounds: MorningStar Origin",
      "當你以為自己在自由選擇，其實只是在執行一組無法篡改的出廠參數":"When you think you are choosing freely, you may be operating within a set of factory parameters that cannot be rewritten.",
      "電子書":"E-book","書籍資訊":"Book information",
      "一部以「零誤差第一性原理」為手術刀，深度拆解現代社會制度、人類認知陷阱與自由意志幻覺的哲學思辨之作。":"A philosophical work that uses a “zero-error first-principles” approach to examine modern social systems, cognitive traps, and the perceived illusion of free will.",
      "後台截圖縮圖｜非原始高解析封面":"Publisher-dashboard screenshot thumbnail | Not the original high-resolution cover",
      "出版狀態說明｜帳戶初步審核不等於本書已公開上架":"Publication status | Initial account review does not mean this book is publicly available",
      "使用者提供的 Google Play 圖書出版者後台截圖顯示：出版者帳戶當時正在進行「初步政策審核」。該訊息是帳戶層級狀態，不足以證明本書已通過個別審查。":"A Google Play Books Publisher Center screenshot supplied by the creator showed that the publisher account was undergoing an “initial policy review” at that time. This is an account-level status and does not prove that this particular book passed its individual review.",
      "這是帳戶層級的初步政策審核訊息；截圖本身不能證明本書已通過審核，也不能證明讀者目前可以購買／閱讀。本站不列出未經驗證的 Google Play 商品頁作為上架證據；待公開商品頁能以未登入瀏覽器核實後，再增補連結。":"This is an initial policy-review message at the account level. The screenshot alone does not prove that the book passed review or that readers can currently purchase or read it. This site does not present an unverified Google Play product page as proof of publication; a link may be added after the public product page can be verified in a logged-out browser.",
      "書籍介紹":"About the book",
      "【當你以為自己在自由選擇，其實只是在執行一組無法篡改的出廠參數】":"【When you think you are choosing freely, you may be operating within a set of factory parameters that cannot be rewritten.】",
      "《邏輯無間：晨星起源》是一部以「零誤差第一性原理」為手術刀，深度拆解現代社會制度、人類認知陷阱與自由意志幻覺的哲學思辨之作。":"Logic Without Bounds: MorningStar Origin is a philosophical work that uses a “zero-error first-principles” approach to examine modern social systems, cognitive traps, and the perceived illusion of free will.",
      "從降生於世的那一刻起，我們的性別、父母、星座、生肖乃至原生家庭環境，皆如同寫死在系統底層的「出廠唯讀參數（BIOS）」，從未經過本人的同意或選擇。然而，在這個週遭都毫無選擇權的世界裡，社會與體制卻不斷向個體灌輸「自由」的定義陷阱，並透過精密設計的「多巴胺成癮工程」、娛樂幻象與無止盡的社會內耗，讓大眾在追逐虛假自由的過程中，心甘情願地交出真正的清醒與思考權。":"From the moment we are born, attributes such as sex, parents, zodiac signs, birth-year symbols, and family environment resemble read-only factory parameters (BIOS) written into the system before we can consent or choose. Yet, in a world where so much is beyond individual choice, society and institutions continually impose traps in the definition of “freedom.” Through engineered dopamine loops, entertainment illusions, and endless social competition, people may surrender clear-minded judgment and independent thought while pursuing an apparent freedom.",
      "以上文字依據截圖中可讀取的書籍說明欄整理；截圖下方仍有未完整顯示的後續內容，因此本站不補寫未看見的段落，也不將此節稱為完整書籍摘要。":"The text above is based on the readable portion of the book description in the screenshot. Further text below was not fully visible, so this page does not reconstruct unseen passages or describe this section as a complete book summary.",
      "截圖中可確認的書籍資訊":"Book information visible in the screenshot","書名":"Title","媒體形式":"Format","管理平台":"Platform","後台畫面":"Dashboard view","帳戶審核訊息":"Account review message",
      "初步政策審核中（依截圖）":"Initial policy review (according to the screenshot)",
      "截圖未能證實的欄位":"Details not established by the screenshot",
      "作者／撰稿者正式顯示名稱、ISBN、出版日期、語言欄位、價格、銷售地區、正式商品頁網址，以及本書個別審核結果，均未在這張截圖中完整呈現。":"The screenshot does not fully show the official author/contributor display name, ISBN, publication date, language, price, sales territories, public product-page URL, or the individual review result for this book.",
      "為避免錯誤，本頁不推定上述欄位，也不公開畫面中的內部書籍識別碼或出版者帳戶資訊。取得可公開驗證的商品頁或完整書籍資料後再補充。":"To avoid errors, this page does not infer those details or disclose internal book identifiers or publisher-account information visible in the screenshot. Additional information may be provided when a publicly verifiable product page or complete book record is available.",
      "與 MorningStar 產品線的關係":"Relationship to MorningStar product lines",
      "《邏輯無間：晨星起源》是獨立呈現的出版著作。它與 MorningStar Skill 軟體套件，以及 MorningStar AI Model Series 商業模型產品分別管理。":"Logic Without Bounds: MorningStar Origin is a separately presented publication. It is managed independently from the MorningStar Skill software package and the commercial MorningStar AI Model Series.",
      "本書的出版資訊不代表讀者因此取得 Skill 特定版本授權、Model Series API 權限、模型權重或商業部署權利；各產品的權利與使用條款仍以其各自公布的文件為準。":"Publication information for this book does not grant readers a license to a particular Skill release, Model Series API access, model weights, or commercial deployment rights. The rights and terms for each product are governed by its own published documents.",
      "資料來源與可驗證範圍":"Sources and verification scope",
      "本頁依據使用者於 2026-11-28 提供的 Google Play 圖書出版者後台截圖整理。本站僅以截圖中可見的 64 × 103 像素封面縮圖原尺寸展示，並標記為後台截圖縮圖；未將它冒充為原始高解析封面。":"This page is based on a Google Play Books Publisher Center screenshot supplied by the creator on 2026-11-28. The site displays only the 64 × 103 pixel cover thumbnail visible in the screenshot, at its original size, and labels it as a dashboard screenshot thumbnail—not as the original high-resolution cover.",
      "可確認範圍：後台書名欄、電子書標示、部分書籍介紹文字及帳戶初步政策審核通知。不能由此推導正式上架、販售、ISBN、作者欄或個別書籍核准結果。":"What can be confirmed: the book-title field in the dashboard, the e-book label, part of the book description, and the account-level initial policy-review notice. These do not establish public availability, sales, ISBN, author listing, or individual approval of the book.",
      "© 2026 MorningStar AI · 書籍資訊依出版者後台截圖整理。正式平台狀態以 Google Play 圖書公開商品頁及出版者後台最新記錄為準。":"© 2026 MorningStar AI · Book information is based on a publisher-dashboard screenshot. Official platform status is determined by the public Google Play Books product page and the latest Publisher Center record."
    },
    "/creator.html": {
      "← 返回官方網站":"← Back to official site","陳晨星":"Chen Chenxing",
      "MorningStar 晨星理論框架提出者、MorningStar Skill 發起人，以及 MorningStar AI 專案創作者。從對知識根源的追問出發，將思想逐步整理為理論、AI 推理流程與長期技術探索。":"Originator of the MorningStar first-principles framework, initiator of MorningStar Skill, and creator of the MorningStar AI project. Beginning with questions about the roots of knowledge, he has developed these ideas into theory, AI reasoning workflows, and long-term technical exploration.",
      "MorningStar 晨星理論創作者":"Creator of MorningStar Theory","MorningStar Skill 發起人":"Initiator of MorningStar Skill","MorningStar AI 專案創作者":"Creator of the MorningStar AI project","《邏輯無間：晨星起源》作者":"Author of Logic Without Bounds: MorningStar Origin",
      "相關既有論述與原創範圍":"Related prior discourse and originality scope",
      "「現實先於理論」涉及哲學實在論、外在世界獨立性與科學表徵等長期討論；「地圖不等於疆域」也早已被用來提醒讀者：表徵不等於其所指涉的對象。MorningStar 的原創範圍應限於陳晨星對框架的具體表述、問題拆解方式、論證組織，以及後續 Skill 與政策應用，不宣稱首次提出實在論或「描述不等於創造」的一般思想。":"“Reality precedes theory” intersects with long-standing discussions in philosophical realism, the independence of the external world, and scientific representation. The phrase “the map is not the territory” has also long been used to remind readers that a representation is not the object it represents. MorningStar's originality should be confined to Chen Chenxing's specific formulation of the framework, problem-decomposition methods, organization of arguments, and subsequent applications in Skill and policy work. It does not claim to be the first to propose realism or the general idea that description is not creation.",
      "可供讀者對照的文獻：":"References for comparison: ","閱讀這些資料不代表 MorningStar 與其中任何學派完全相同。":"These references do not mean that MorningStar is identical to any of the schools of thought discussed.",
      "官方個人簡介":"Official biography",
      "陳晨星（MorningStarKaLis）是 MorningStar 晨星理論框架的提出者、MorningStar Skill 的發起人，以及 MorningStar AI 專案的創作者。他以獨立思考與第一性原理為起點，持續探索知識、意識、創造、學習及人類思考的根本問題。":"Chen Chenxing (MorningStarKaLis) is the originator of the MorningStar first-principles framework, initiator of MorningStar Skill, and creator of the MorningStar AI project. He begins with independent thinking and first principles, and continues to explore fundamental questions about knowledge, consciousness, creation, learning, and human thought.",
      "他國中肄業，未取得國中畢業證書，也沒有接受傳統高等教育體系的完整訓練。其思想探索主要來自個人觀察、生活經驗，以及對問題定義、初始條件與邏輯關係的持續追問。":"He left junior high school before graduation and did not complete a conventional higher-education path. His intellectual exploration draws primarily on personal observation, lived experience, and sustained questioning of problem definitions, initial conditions, and logical relationships.",
      "他自述具有與生俱來的洞察力，習慣從表面現象追問背後的前提，連結不同領域的問題，並將想法轉化為可檢查的概念與工作流程。他不把洞察視為免除驗證的特權，而是將其作為創造的起點。":"He describes his insight as innate. He habitually questions the premises behind surface appearances, connects problems across fields, and turns ideas into inspectable concepts and workflows. He does not regard insight as a privilege that exempts claims from verification, but as a starting point for creation.",
      "在 MorningStar 的發展過程中，他以個人為核心主導思想方向、問題定義、理論架構、重要決策與版本修正，並運用 AI 與數位工具協助資料整理、文件編修、測試及部分技術實作。":"During the development of MorningStar, he has personally led its intellectual direction, problem definitions, theoretical architecture, major decisions, and revisions, while using AI and digital tools to assist with research organization, documentation, testing, and parts of technical implementation.",
      "他的目標，是讓 MorningStar 不只停留在創作者個人的解釋，而能成為一套可以被閱讀、檢驗、批評與持續修正的思想及技術體系。":"His goal is for MorningStar to become more than the creator's personal interpretation: a body of ideas and technology that can be read, tested, criticized, and continuously revised.",
      "MorningStar 的思想起點":"The originating thesis of MorningStar","MorningStar 的核心命題是：":"The central MorningStar propositions are:",
      "這項命題不是否定教育、知識傳承或學習的價值，而是追問創造與學習之間的依存關係：創造能否不依附學習而獨立存在？學習又是否必須依附某種先行的概念形成與創造活動？":"This thesis does not deny the value of education, knowledge transmission, or learning. It asks about the dependency between creation and learning: can creation exist independently of learning, and must learning depend on some prior formation of concepts and acts of creation?",
      "這個問題成為 MorningStar 理論的重要思想起點，也推動陳晨星重新檢視人類知識、意識、自由、制度與人工智慧的形成方式。":"This question became an important starting point for MorningStar theory and led Chen Chenxing to re-examine how human knowledge, consciousness, freedom, institutions, and artificial intelligence take shape.",
      "晨星理論的主要探索方向":"Main areas explored by MorningStar theory","意識與潛意識":"Consciousness and the subconscious","檢視潛意識、意識、行為與概念形成之間的關係。":"Examines relationships among the subconscious, consciousness, behavior, and concept formation.",
      "定義與自由":"Definitions and freedom","辨識定義如何影響理解，並區分絕對自由與不同條件下的相對自由。":"Examines how definitions shape understanding and distinguishes absolute freedom from relative freedom under different conditions.",
      "初始條件":"Initial conditions","檢視出生、環境與承載條件如何限制或影響個體的起點，避免將限制簡化為宿命。":"Examines how birth, environment, and enabling conditions constrain or shape an individual's starting point without reducing constraints to fatalism.",
      "創造與學習":"Creation and learning","檢查創造與學習的非對稱依存命題，並區分創造、觀察、模仿、試驗及後續修正。":"Examines the asymmetric dependency thesis between creation and learning, distinguishing creation, observation, imitation, experimentation, and subsequent revision.",
      "本源與表徵":"Reality and representation","區分現象／本源與語言、數學、物理、統計及 AI 模型等描述、測量與推論工具。":"Distinguishes phenomena or underlying reality from descriptive, measurement, and inference tools such as language, mathematics, physics, statistics, and AI models.",
      "道德與法律正當性":"Moral and legal legitimacy","將道德作為規範評價標準，同時以適用法域、日期及權威法源核對現行法律描述。":"Uses morality as a normative standard while checking descriptions of current law against the applicable jurisdiction, date, and authoritative sources.",
      "上述內容是 MorningStar 的思想框架與探索方向，不代表每一項命題已獲得學術共識或獨立實證證明；具體事實與法律主張仍須依證據與適用來源判斷。":"These are elements of the MorningStar framework and areas of inquiry. They do not mean that every proposition has achieved academic consensus or independent empirical proof; specific factual and legal claims must still be assessed against evidence and applicable sources.",
      "為什麼創造 MorningStar Skill？":"Why create MorningStar Skill?",
      "陳晨星希望將晨星理論中的第一性原理思考方式，轉化為 AI 可以遵循、執行與檢查的推理流程。其初衷不是讓 AI 只產生更流暢的答案，而是要求它在回答之前檢查問題定義、隱含假設、初始條件、利益與制度結構、可能矛盾、反例及證據邊界。":"Chen Chenxing aims to translate first-principles methods from MorningStar theory into a reasoning workflow that AI can follow, execute, and inspect. The goal is not merely to make AI produce more fluent answers, but to require it to examine problem definitions, implicit assumptions, initial conditions, incentives and institutional structures, possible contradictions, counterexamples, and the limits of evidence before responding.",
      "MorningStar Skill v3.1.2 的現行工作流程採用 11 個步驟：":"The current MorningStar Skill v3.1.2 workflow uses 11 steps:",
      "界定問題並剝離表象。":"Define the problem and separate it from surface appearances.","檢驗定義與語義邊界。":"Examine definitions and semantic boundaries.","盤點初始條件與載體限制。":"Map initial conditions and carrier constraints.","分析個體利益、比較與合作機制。":"Analyze individual incentives, comparison, and cooperation mechanisms.","執行元認知與自我矛盾檢查。":"Perform metacognitive and self-contradiction checks.","診斷制度結構與誘因。":"Diagnose institutional structures and incentives.","檢查技術放大與注意力工程。":"Examine technological amplification and attention engineering.","分析衝突、道德、法律與正當性。":"Analyze conflict, morality, law, and legitimacy.","檢驗創造與學習的先後關係。":"Examine the ordering relationship between creation and learning.","區分本源與語言、數理表徵。":"Distinguish reality from linguistic and mathematical representations.","整合證據、否證、校準並輸出。":"Integrate evidence, falsification, calibration, and output.",
      "這套流程強調區分事實、推論、未知與價值判斷。遵循工作流程不等於答案必然正確；實際回答品質仍須接受獨立測試與證據檢驗。":"The workflow emphasizes separating facts, inferences, unknowns, and value judgments. Following a workflow does not guarantee correctness; actual output quality must still be assessed through independent tests and evidence.",
      "沒有傳統學歷背景，如何推動整個專案？":"How is the project developed without a conventional academic background?",
      "陳晨星沒有大型研究團隊或機構資源作為起點。他以個人為核心，主導 MorningStar 的思想方向與專案發展，將抽象概念逐步轉化為理論文件、Skill 架構、測試題目、版本管理、GitHub 專案、官方網站及發布治理流程。":"Chen Chenxing did not begin with a large research team or institutional resources. Working as an individual creator, he leads MorningStar's intellectual direction and development, turning abstract concepts into theory documents, the Skill architecture, test questions, version management, GitHub projects, the official website, and release-governance workflows.",
      "AI 與數位工具在這個過程中扮演協作工具，協助整理資料、編修文件、測試及完成部分技術實作；它們不應被錯誤描述成思想的唯一來源，也不應將所有技術或文字成果一概宣稱為創作者親手獨立撰寫。":"AI and digital tools serve as collaborators for organizing information, editing documents, testing, and parts of implementation. They should not be misrepresented as the sole source of the ideas, nor should every technical or written output be claimed as independently authored by the creator.",
      "對陳晨星而言，真正重要的是由自己持續主導：問題從哪裡開始、要建立什麼思想、採取什麼方向、哪些內容必須修正，以及什麼成果才足以對外提出。":"For Chen Chenxing, what matters is continuing to lead the work: where questions begin, which ideas to build, which direction to take, what must be revised, and what results are ready to be presented publicly.",
      "MorningStar 的三個發展方向":"Three development tracks of MorningStar","公開思想與理論內容，讓其接受閱讀、討論、引用與批評。":"Public ideas and theory content, open to reading, discussion, citation, and criticism.",
      "把第一性原理思考方法轉化為可供 AI 使用與評估的推理流程。":"Turns first-principles methods into a reasoning workflow that can be used and evaluated with AI.",
      "朝向獨立 AI 模型產品探索，並以獨立技術架構、工程實作及可重現測試驗證能力。":"Explores an independent AI model product, with capabilities to be verified through its own technical architecture, engineering implementation, and reproducible tests.",
      "理論、Skill 與獨立 AI 模型具有不同的完成標準。Skill 的存在不代表獨立 AI 模型已完成；模型能力與效能必須另行實作、測試及驗證。產品版本及發布狀態以官方網站的最新公告為準。":"Theory, Skill, and an independent AI model have different completion criteria. The existence of a Skill does not mean an independent AI model is complete; model capabilities and performance require separate implementation, testing, and verification. Product versions and release status are governed by the latest official website announcements.",
      "創作者宣言":"Creator's statement","我不以學歷定義創造，也不以信念取代驗證。":"I do not define creation by academic credentials, and I do not replace verification with belief.",
      "我相信，創造思想不應只有學習這一條路。教育可以傳承知識，學習可以擴展認知，科技可以放大能力；但人類仍然需要提出新問題、創造新概念，並重新檢查既有前提。":"I believe learning should not be the only path to creating ideas. Education transmits knowledge, learning expands understanding, and technology amplifies capability; yet people still need to ask new questions, create new concepts, and re-examine existing premises.",
      "洞察是創造的起點，邏輯是檢查的工具，反例是修正的機會，證據是結論的約束。":"Insight is a starting point for creation; logic is a tool for examination; counterexamples create opportunities for revision; and evidence constrains conclusions.",
      "我希望 MorningStar 最終能夠超越創作者個人，成為一套能被理解、檢驗、批評與持續修正的思想與技術體系。":"I hope MorningStar will ultimately extend beyond its creator and become a body of ideas and technology that can be understood, tested, criticized, and continually revised.",
      "閱讀第一性原理論述 ↗":"Read the first-principles essays ↗","探索 MorningStar 理論 ↗":"Explore MorningStar theory ↗","聆聽創作者音樂 ↗":"Listen to the creator's music ↗",
      "陳晨星 MorningStarKaLis":"Chen Chenxing MorningStarKaLis","作者：台灣 陳晨星（Morning Star KaLis / Taiwan KaLis）。本文為《邏輯無間：晨星起源》的延伸論述草案。引用資料各依其原始出版來源。":"Author: Chen Chenxing, Taiwan (Morning Star KaLis / Taiwan KaLis). This page is an extended essay draft related to Logic Without Bounds: MorningStar Origin. References remain attributed to their original publishers."
    },
    "/model.html": {
      "← MorningStar 官方網站":"← MorningStar Official Website","獨立商業產品線｜獨立會員、商業授權、API 權限與私有模型檔案。MorningStar Skill 公開版不需要會員登入，也不會因為使用 Skill 而取得 Model Series 權限。":"A separate commercial product line with independent membership, commercial licensing, API permissions, and private model assets. The public MorningStar Skill does not require membership login, and using the Skill does not grant access to Model Series.",
      "正在檢查產品狀態…":"Checking product status…","可用模型產品":"Available model products","載入中…":"Loading…","法律文件與授權條款":"Legal documents and license terms","尚無已發布文件。":"No documents have been published.",
      "會員存取":"Member access","建立 Model Series 帳戶":"Create a Model Series account","顯示名稱":"Display name","電子郵件":"Email","密碼（至少 14 字元）":"Password (at least 14 characters)",
      "隱私告知版本":"Privacy notice version","服務條款版本":"Terms of service version","我已閱讀並同意上方所列版本的隱私告知及服務條款。":"I have read and agree to the privacy notice and terms of service versions listed above.",
      "註冊（目前未開放）":"Register (currently unavailable)","帳戶註冊開放前，必須先發布經審查的隱私告知與服務條款；帳戶目前採管理員人工驗證，尚未提供自動郵件驗證。":"Before account registration can open, reviewed privacy notices and terms of service must be published. Accounts currently require manual administrator verification; automated email verification is not provided.",
      "會員登入":"Member login","密碼":"Password","登入":"Log in","登入與會員資料只屬於 Model Series。API 金鑰不會以明文保存，簽發時只顯示一次。":"Login and member records are exclusive to Model Series. API keys are not stored in plaintext and are displayed only once when issued.",
      "會員控制台":"Member dashboard","重新載入":"Refresh","登出":"Log out","已簽發 API 金鑰":"Issued API keys","申請商業授權":"Request a commercial license",
      "產品":"Product","授權類型":"License type","商業 API":"Commercial API","商業部署":"Commercial deployment","商業模型授權條款版本":"Commercial model license terms version","提交授權申請":"Submit license request",
      "此功能建立待審核的商業授權申請，不代表已付款或已取得使用權。管理員須核對付款／結算及簽署合約後才能簽發授權。":"This creates a commercial license request for review. It does not mean payment has been made or usage rights have been granted. An administrator must verify payment/settlement and the signed agreement before issuing a license.",
      "簽發 API 金鑰":"Issue an API key","有效授權":"Active license","權限範圍":"Permission scopes","推論 inference":"Inference","用量 usage":"Usage","私有下載 download":"Private download",
      "到期時間（選填，最多 90 天）":"Expiration (optional, up to 90 days)","建立 API 金鑰":"Create API key","API 用量查詢":"API usage","API 金鑰（僅在建立時顯示，請自行安全保存）":"API key (shown only once when created; store it securely)",
      "查詢最近 30 天用量":"View usage for the last 30 days","私有模型檔案":"Private model files","載入已授權檔案":"Load authorized files","個資權利請求":"Personal data rights request",
      "請求類型":"Request type","查詢":"Access","複製本":"Copy","更正":"Correction","停止處理／利用":"Stop processing / use","刪除":"Deletion","限制處理":"Restriction","異議":"Objection","資料可攜":"Data portability",
      "補充說明":"Additional details","提交個資權利請求":"Submit personal data rights request","目前沒有已發布且已啟用的商業模型產品。":"There are currently no published and enabled commercial model products.",
      "目前沒有已發布的法律文件；會員註冊與商業授權因此維持關閉。":"No legal documents have been published; member registration and commercial licensing therefore remain closed.",
      "Model Series 產品目錄已載入。":"The Model Series catalog has loaded.","Model Series 尚未公開啟用。註冊、商業授權及模型推論功能將維持關閉，直到法律文件與後端依賴完成驗收。":"Model Series is not publicly enabled. Registration, commercial licensing, and model inference remain disabled until legal documents and backend dependencies pass verification.",
      "註冊已送出：":"Registration submitted:","登入成功。":"Login successful.","授權申請：":"License request:","請立即安全保存此金鑰；之後不會再次顯示：":"Store this key securely now; it will not be shown again:","撤銷此 API Key":"Revoke this API key","有效":"Active","已撤銷":"Revoked","載入中…":"Loading…",
      "產品目錄載入失敗：":"Could not load the product catalog:","API 金鑰不會以明文保存，簽發時只顯示一次。":"API keys are not stored in plaintext and are displayed only once when issued."
    },
    "/authors-and-cc.html": {
      "作者原創與創用 CC 歸屬表":"Authorship and Creative Commons Attribution Register",
      "免費公開版 MorningStar Skill 的作者署名、歷史來源、AI 協作與各層 Creative Commons 授權邊界。相同 ZIP 內的不同素材，不會因為被放在一起就變成同一作者或同一授權。":"Author attribution, historical sources, AI collaboration, and Creative Commons licensing boundaries for the free public MorningStar Skill. Different materials bundled in the same ZIP do not become the work of one author or fall under a single license merely because they are packaged together.",
      "免費公開版":"Free public edition","非商業使用":"Non-commercial use","RC8 候選版本":"RC8 candidate release","版本範圍：":"Release scope: ",
      "本頁逐檔歸屬對照僅適用於本頁明確列出的 RC8 封裝及其 SHA-256。此對照不構成其他候選版本的權利核准，也不表示 RC8 的 18 個檔案已全部完成清權。":"The file-by-file attribution in this page applies only to the specific RC8 package and SHA-256 identified here. It does not approve the rights status of other candidate releases and does not mean rights clearance is complete for all 18 RC8 files.",
      "返回 MorningStar 官方網站":"Return to the MorningStar official website","直接查看授權分層":"Jump to license layers",
      "1. 作者原創框架":"1. Author-originated framework","官方作者署名":"Official author attribution","台灣 陳晨星（Morning Star KaLis / Taiwan KaLis）":"Chen Chenxing, Taiwan (Morning Star KaLis / Taiwan KaLis)",
      "MorningStar 六大框架公理、作者明確提出的理論立場，以及《邏輯無間：晨星起源》的原始構想，依作者提供的原始資料、公開署名文章、既有來源總鏈 v2.2 及版本沿革，歸屬於上述作者。":"The six MorningStar framework axioms, the theoretical positions explicitly proposed by the author, and the original concept for Logic Without Bounds: MorningStar Origin are attributed to the above author based on source materials supplied by the author, publicly attributed articles, the existing source-chain v2.2, and version history.",
      "本署名確認專案作者與理論框架來源；不宣稱 RC8 每一句、每個引用、每個 AI 對話輸出或每個繼承檔案都是作者獨立創作。":"This attribution identifies the project author and the source of the theoretical framework. It does not claim that every sentence, citation, AI conversation output, or inherited file in RC8 was independently created by the author.",
      "本版保留的作者框架立場包括：創造可獨立於學習而存在、學習依賴先行創造；現象／本源先於語言與數學表徵；道德原則作為評價法律正當性的規範標準。這些是作者框架立場，不表示相關命題已成為科學界共識，也不把抽象思想或方法宣稱為作者獨占。":"The framework positions retained in this release include: creation can exist independently of learning while learning depends on prior creation; phenomena or underlying reality precede linguistic and mathematical representations; and moral principles serve as normative standards for evaluating legal legitimacy. These are the author's framework positions, not claims of scientific consensus or exclusive ownership of abstract ideas or methods.",
      "2. WordPress 原始文章與單篇 CC 授權":"2. Original WordPress articles and per-work CC licenses","來源：":"Source: ","文章：":"Article: ","來源記錄日期：":"Source record date: ","頁面授權標示：":"License shown on the page: ","WordPress post ID：":"WordPress post ID: ",
      "前往 MorningStar WordPress 原始網站":"Visit the original MorningStar WordPress site","閱讀原始文章":"Read the original article",
      "來源頁面列有 ChatGPT-4o 及 Gemini 分享連結，顯示 AI 協作／對談線索；分享連結不等於完整原始對話匯出。RC8 對應 Lens 4、Step 9。既有比對指出一個短命題可能接近直譯，但尚未完成逐句改作法律判定。公開單篇 permalink 未能從既有來源紀錄復原，因此本頁不虛構網址。":"The source page lists ChatGPT-4o and Gemini sharing links, indicating possible AI collaboration or dialogue; a sharing link is not a complete export of the original conversation. RC8 maps this material to Lens 4, Step 9. Existing comparison suggests that a short proposition may be close to a direct translation, but a sentence-by-sentence legal determination of adaptation has not been completed. The individual public permalink could not be recovered from the available source records, so no URL is fabricated here.",
      "文章自述與 ChatGPT 第十二次 Facebook 直播對談紀錄共同製作。這項披露不等於已取得完整 prompt、逐字稿或逐段人工修訂史。RC8 對應 Lens 5、Step 10。既有映射確認概念前身，但未證明 RC8 每句文字都是 AI 生成或已完成逐段改作判定。":"The article states that it was produced together with records of a twelfth Facebook live conversation with ChatGPT. This disclosure does not mean that complete prompts, transcripts, or a paragraph-by-paragraph editing history are available. RC8 maps this source to Lens 5, Step 10. Existing mapping confirms conceptual predecessors, but does not prove that every RC8 sentence was AI-generated or that adaptation has been legally assessed sentence by sentence.",
      "CC BY-NC-SA 4.0 與 CC BY-NC-ND 4.0 不能互換。若個別 RC8 段落實際使用了上述文章受保護的改作表達，不得只憑根目錄 LICENSE 將該來源靜默改成 ND 授權。":"CC BY-NC-SA 4.0 and CC BY-NC-ND 4.0 are not interchangeable. If an RC8 passage uses protected adapted expression from the articles above, the root LICENSE cannot silently relicense that source under an ND license.",
      "3. AI 協作與混合貢獻":"3. AI collaboration and mixed contributions",
      "既有公開來源可辨識 Chapter 11 的 ChatGPT 直播協作自述，以及 Chapter 09 頁面所列 ChatGPT-4o／Gemini 分享連結。這些是協作線索，不足以逐段分離人類原稿、AI 輸出、人工選擇及人工編修。":"Available public sources identify the Chapter 11 account of collaboration in a ChatGPT live session and the ChatGPT-4o/Gemini sharing links listed on the Chapter 09 page. These are evidence of collaboration, but are insufficient to separate human drafts, AI outputs, human selection, and human editing paragraph by paragraph.",
      "因此，未取得完整逐段鏈結的 RC8 文字標記為":"Accordingly, RC8 text for which a complete paragraph-level chain is unavailable is marked as ",
      "混合／未逐段拆分":"Mixed / not separated paragraph by paragraph","不虛構人類或 AI 的創作比例，也不把所有文字單方面歸給任何一方。":"No human/AI authorship percentages are invented, and all text is not unilaterally attributed to either party.",
      "4. 免費版各層授權":"4. License layers of the free edition","內容層":"Content layer","作者／來源歸屬":"Author / source attribution","適用授權或處理方式":"Applicable license or treatment",
      "A｜作者控制的新表達":"A | New expression controlled by the author","作者可控制的 Skill 操作文字、公理說明及治理文件":"Skill operation text, axiom explanations, and governance documents that the author can control",
      "根目錄 LICENSE 的 CC BY-NC-ND 4.0 僅適用於作者實際擁有或有權授權的表達。":"The root LICENSE's CC BY-NC-ND 4.0 applies only to expression the author owns or is authorized to license.",
      "A-SA｜文章來源表達":"A-SA | Expression derived from source articles","Lens 4／Step 9、Lens 5／Step 10 中若可確認取用了來源文章的受保護表達":"Protected expression from source articles, where confirmed in Lens 4 / Step 9 or Lens 5 / Step 10",
      "保留對應文章 CC BY-NC-SA 4.0 的來源標示及適用條件；不得被根目錄 ND 聲明靜默取代。未確認的段落不宣稱已完成法律判定。":"Retain the source attribution and conditions of the corresponding article's CC BY-NC-SA 4.0 license; do not silently replace it with the root ND notice. No completed legal determination is claimed for unverified passages.",
      "B｜AC-01 繼承模組":"B | Inherited AC-01 module","原有繼承模組及其獨立授權聲明":"Existing inherited module and its separate license notice","CC BY-NC-ND 4.0；模組與原始 notice 保持不變，不併入 Layer A。":"CC BY-NC-ND 4.0; the module and its original notice remain unchanged and are not merged into Layer A.",
      "C｜第三方素材":"C | Third-party materials","外部研究、引文、圖片、商標及其他第三方資料":"External research, quotations, images, trademarks, and other third-party materials","各自依原始授權或適用法律；本包不授予第三方權利。":"Each remains subject to its original license or applicable law; this package grants no third-party rights.",
      "D｜AI／權利未分離內容":"D | AI / rights not separately established","沒有完整 AI 輸出與人工編修鏈的混合內容":"Mixed content without a complete chain of AI outputs and human edits","不自動視為作者獨立原創，不自動納入根 LICENSE 的作者授權範圍。":"Not automatically treated as the author's independent original work and not automatically included in the author's grant under the root LICENSE.",
      "T｜工具與中繼資料":"T | Tools and metadata","雜湊清單、封裝結果、平台設定":"Hash lists, packaging results, and platform settings","工具／格式產出，不是作者理論原創或作者身分證明。":"Tooling or format outputs; they do not prove theoretical authorship or author identity.",
      "E｜歷史版本":"E | Historical releases","曾以不同授權發布的歷史版本，例如已標示 CC BY 4.0 的 v3.1.0":"Historical releases published under different licenses, such as v3.1.0 labelled CC BY 4.0",
      "保留當時有效授權與發布紀錄；RC8 不追溯變更。":"The license and release record in effect at the time are preserved; RC8 does not change them retroactively.",
      "根目錄 CC BY-NC-ND 4.0 的精確範圍":"Exact scope of the root CC BY-NC-ND 4.0 license",
      "它只授權作者實際擁有或有權授權的 Layer A 表達，不代表 18 個 ZIP 檔案全部由同一人獨立創作，也不重新授權 WordPress、AI、第三方或 AC-01 內容。":"It licenses only Layer A expression that the author owns or is authorized to license. It does not mean that all 18 files in the ZIP were independently created by one person, nor does it relicense WordPress, AI, third-party, or AC-01 content.",
      "免費取得不等於公有領域、MIT、Apache、OSI Open Source 或商業使用許可。舊版已有效授出的 CC 授權不因新版本而被追溯撤銷。":"Free access does not mean public domain, MIT, Apache, OSI Open Source, or permission for commercial use. A valid Creative Commons license granted for an earlier release is not retroactively revoked by a new version.",
      "5. 來源與授權文件":"5. Source and licensing documents","既有 MorningStar 原始來源證據總鏈 v2.2。":"Existing MorningStar original-source evidence chain v2.2.",
      "MorningStar RC8 逐檔權利證據矩陣、章節來源映射及 Chapter 09／11 比對紀錄。":"MorningStar RC8 file-by-file rights evidence matrix, section-source mapping, and Chapter 09/11 comparison records.",
      "Creative Commons 相容授權說明":"Creative Commons license compatibility guidance",
      "本頁是作者歸屬、來源與授權範圍索引，不是法律意見、著作權登記或法院權利判決。對具體素材，仍以該素材原始 notice、完整 CC 法律條文及適用法律為準。":"This page is an index of authorship, sources, and licensing scope. It is not legal advice, copyright registration, or a court judgment on rights. For specific materials, the original notice, full CC legal code, and applicable law remain authoritative.",
      "6. 本次對應的公開版本":"6. Public release covered by this register","RC8 目前仍標示為候選版。此歸屬頁不宣稱候選 ZIP 已正式發布或已完成所有檔案權利核准。":"RC8 remains labelled as a candidate release. This attribution page does not claim that the candidate ZIP has been formally released or that rights approval is complete for every file."
    },
    "/wanted-employment-law.html": {
      "《防範僱用通緝犯管理條例》草案":"Draft Act on the Management of Employment of Wanted Persons",
      "以第一性原理拆解通緝犯可能利用就業資訊落差藏匿的制度問題，提出合法查核、狀態更新、通報、責任與權利救濟的政策構想。":"Applying first-principles analysis to the possibility that wanted persons may exploit information gaps in employment processes to remain concealed. The proposal outlines lawful verification, status updates, reporting, responsibilities, and remedies.",
      "提出者：":"Proposed by: ","版本：":"Version: ","公開審議稿 0.2":"Public review draft 0.2",
      "重要法律界線":"Important legal boundaries",
      "本頁是政策提案文本，不是立法院通過或施行的法律，也不是律師法律意見。任何身分查核、犯罪前科資料處理、雇主通報或勞動契約終止，都必須先有明確法律依據、程序保障與主管機關審查。現行雇主不得僅憑本草案自行查詢或採取強制措施。":"This page contains a policy proposal. It is not legislation passed or brought into force by the Legislative Yuan, nor is it legal advice from a lawyer. Any identity checks, processing of criminal-record data, employer reporting, or termination of employment must first have a clear legal basis, procedural safeguards, and review by competent authorities. Employers may not rely on this draft alone to conduct searches or take coercive measures.",
      "提案概要":"Proposal overview",
      "草案構想包含：限定適用對象、由主管機關提供合法查核機制、在資料狀態改變時更新通知、設置人工確認與通報程序、限制資料用途、要求資訊安全維護，並提供資料錯誤的更正及救濟途徑。":"The draft concept includes limiting the covered population, providing a lawful verification mechanism through the competent authority, updating notifications when data status changes, establishing human confirmation and reporting procedures, limiting data use, requiring information-security safeguards, and providing correction and remedy channels for inaccurate data.",
      "草案仍有重要問題須先行處理，包括犯罪前科的特種資料保護、雇主查核權限、雇主與主管機關的法定義務、誤報處理、工作權及比例原則。本文不將技術上可建置，等同法律上可實施。":"Important issues remain to be resolved, including special-category protection for criminal-record data, employers' verification authority, statutory duties of employers and competent authorities, handling of false positives, the right to work, and proportionality. Technical feasibility does not establish legal permissibility.",
      "作者框架與原創範圍":"Author's framework and originality scope",
      "本提案將 MorningStar 第一性原理框架用於問題拆解與制度安排。此處的原創範圍限於陳晨星對框架的具體表述、論證組織及政策應用；不主張「現實先於理論」或「表徵不等於對象」等一般思想首次由本提案提出。":"This proposal applies the MorningStar first-principles framework to problem decomposition and institutional design. The originality claimed here is limited to Chen Chenxing's specific formulation of the framework, organization of arguments, and policy application. It does not claim that this proposal first introduced general ideas such as “reality precedes theory” or “a representation is not the object itself.”",
      "相關既有論述":"Related prior discourse",
      "「現實／存在是否獨立於人類描述」涉及哲學實在論與科學哲學的長期討論；「地圖不等於疆域」則常被用作區分表徵與所指對象的提醒。MorningStar 應與這些既有脈絡並列比較，而不是把一般命題宣稱為首次提出。參考：":"Whether reality or existence is independent of human descriptions has long been discussed in philosophical realism and philosophy of science. “The map is not the territory” is often used to distinguish a representation from the object it refers to. MorningStar should be compared with these existing discussions rather than claiming to have originated such general propositions. Reference: ",
      "個資法條文的更正說明":"Correction concerning the Personal Data Protection Act",
      "舊稿曾將《個人資料保護法》第 5 條稱為「公共利益例外」。這個描述不正確，已在本版移除。":"An earlier draft described Article 5 of the Personal Data Protection Act as a “public-interest exception.” That description was incorrect and has been removed in this version.",
      "依全國法規資料庫目前公布的條文，第 5 條是個人資料蒐集、處理或利用應尊重當事人權益、遵守誠信、不得逾越特定目的必要範圍並具有正當合理關聯的一般原則。第 6 條另就犯罪前科等特種個人資料設有原則禁止及法定例外；第 19 條則規範非公務機關處理一般個人資料的合法依據，其中包括增進公共利益所必要的情形。第 19 條不能單獨取代第 6 條對犯罪前科資料的限制。":"Under the provisions currently published in Taiwan's Laws & Regulations Database, Article 5 sets out general principles for collecting, processing, or using personal data: respect for data subjects' rights, good faith, no excess beyond the necessary scope of a specific purpose, and a proper and reasonable connection to that purpose. Article 6 separately establishes a general prohibition and statutory exceptions for special-category personal data such as criminal records. Article 19 governs the lawful bases for non-government agencies to process ordinary personal data, including cases necessary to promote public interests. Article 19 cannot, by itself, replace the restrictions on criminal-record data under Article 6.",
      "因此，若要使雇主查核犯罪前科資料成為制度，必須具體分析第 6 條適用例外、明確法律授權、告知義務、目的必要性及安全維護，而不能只援引第 5 條或概稱「公共利益」即可。":"Accordingly, any system allowing employers to verify criminal-record data would require a specific analysis of the exceptions under Article 6, clear statutory authorization, notification duties, purpose necessity, and security safeguards. It cannot be justified merely by citing Article 5 or invoking “public interest” in general terms.",
      "核對來源：":"Verification source: ","個人資料保護法｜全國法規資料庫":"Personal Data Protection Act | Laws & Regulations Database",
      "。法規頁另標示部分 2025 年修正條文尚待施行日期；正式提案前須再次確認適用條文與施行狀態。":"The statute page also notes that some amendments from 2025 are pending their effective dates. The applicable provisions and commencement status must be checked again before formal submission.",
      "效益數字與證據限制":"Benefit estimates and evidentiary limitations",
      "原稿曾提出短期歸案率可能提升 30–50% 的估計。這是提案中的預期值，不是實測結果或獨立研究結論。正式使用前必須先定義基準歸案率、適用對象、比較期間、對照方法、誤報率及其他同期警政因素。":"The original draft estimated that short-term apprehension rates might increase by 30–50%. This is an expectation in the proposal, not a measured result or an independent research finding. Before it is used formally, the baseline apprehension rate, covered population, comparison period, control method, false-positive rate, and other concurrent policing factors must be defined.",
      "原稿另提及「長期通緝犯每年新增約 500 人」，但未附可追溯的統計資料、期間與口徑。本版不將此數字列作已核實事實。":"The original draft also mentioned “approximately 500 newly added long-term wanted persons per year,” but supplied no traceable statistics, period, or measurement definition. This version does not present that figure as a verified fact.",
      "完整條文草案":"Full legislative draft","審查要點":"Review checklist","以下為政策提案的完整條文版本，供公開閱讀與專業審查；不是現行法律。":"The following is the complete text of the proposed provisions, provided for public reading and professional review. It is not current law.",
      "《防範僱用通緝犯管理條例》草案（公開審議稿）":"Draft Act on the Management of Employment of Wanted Persons (Public Review Draft)",
      "第一章 總則":"Chapter I — General Provisions","第一條 (立法目的與特別法性質)":"Article 1 (Legislative purpose and status as a special law)",
      "為徹底根除通緝犯利用就業管道藏匿，維護社會秩序與公共安全，特制定本條例。":"This Act is proposed to prevent wanted persons from concealing themselves through employment channels and to maintain social order and public safety.",
      "本條例為《個人資料保護法》之特別規定。關於通緝犯資料之查核、利用與通報，於達成防制犯罪目的之必要範圍內，優先適用本條例。":"This Act is proposed as a special provision in relation to the Personal Data Protection Act. For the verification, use, and reporting of information about wanted persons, this Act shall take precedence only to the extent necessary to achieve the purpose of crime prevention.",
      "第二條 (主管機關)":"Article 2 (Competent authority)","本條例主管機關為內政部警政署，負責統籌全國查核系統之建置與執法監督。":"The competent authority under this Act shall be the National Police Agency, Ministry of the Interior, responsible for coordinating the establishment of a nationwide verification system and oversight of enforcement.",
      "第三條 (雇主定義)":"Article 3 (Definition of employer)","本條例所稱雇主，指中華民國境內僱用他人從事工作之所有自然人、法人、機關（構）及團體。":"For the purposes of this Act, “employer” means any natural person, legal entity, institution, or organization in the Republic of China (Taiwan) that employs another person to perform work.",
      "第三條之一 (通緝犯適用範圍) [新增]":"Article 3-1 (Scope of persons subject to a warrant) [Added]","本條例所稱通緝犯，限於下列情形：":"For the purposes of this Act, a “wanted person” is limited to a person in one of the following categories:",
      "一、犯本刑三年以上之罪而被通緝者。":"1. A person wanted for an offense carrying a statutory maximum or principal sentence of three years or more.","二、犯暴力犯罪、性侵害犯罪、家庭暴力罪或傷害他人身體健康者。":"2. A person wanted for a violent offense, sexual offense, domestic-violence offense, or offense causing bodily injury or harm to another person's health.","三、犯組織犯罪、人口販運、毒品販運、詐欺、洗錢或其他重大犯罪者。":"3. A person wanted for organized crime, human trafficking, drug trafficking, fraud, money laundering, or another serious offense.","四、犯逃獄、脫逃罪或多次被通緝者。":"4. A person wanted for prison escape, escape from custody, or repeated wanted notices.",
      "前項以外之通緝犯，不納入本條例查核範圍。主管機關應定期公告本條例適用之通緝犯犯罪類別與法定刑門檻。":"Wanted persons outside the categories in the preceding paragraph shall not be included in the verification scope of this Act. The competent authority shall periodically publish the offense categories and statutory sentencing thresholds covered by this Act.",
      "第二章 查核與通報義務":"Chapter II — Verification and Reporting Duties","第四條 (入職強制查核)":"Article 4 (Mandatory verification upon hiring)",
      "雇主於僱用新進人員時，應利用主管機關指定之查核系統，確認其身分是否為本條例第三條之一所定之通緝犯。":"When hiring a new employee, an employer shall use the verification system designated by the competent authority to determine whether the person is a wanted person as defined in Article 3-1.",
      "前項查核義務，不因雇主規模大小或行業類別而免除。":"The verification duty in the preceding paragraph shall not be waived based on the employer's size or industry.",
      "第五條 (持續比對與通報)":"Article 5 (Continuous matching and reporting)",
      "雇主應將全體員工資料登錄於查核系統。系統應實施二十四小時自動化比對，一旦發現員工身分轉為本條例所定通緝犯，系統應即時發送警示通知雇主。":"Employers shall register employee data in the verification system. The system shall perform automated matching around the clock and promptly alert an employer if an employee becomes a wanted person within the meaning of this Act.",
      "雇主接獲前項警示後，應立即通報轄區警察機關，並配合後續偵查作為，不得拖延或隱匿。":"Upon receiving an alert under the preceding paragraph, the employer shall immediately notify the local police authority and cooperate with subsequent investigative actions. The employer shall not delay or conceal the alert.",
      "第三章 法律效力與責任":"Chapter III — Legal Effects and Responsibilities","第六條 (個資利用之合法性)":"Article 6 (Lawfulness of personal-data use)",
      "雇主及主管機關依本條例蒐集、處理或利用受僱者之司法通緝資料，視為增進公共利益所必要，無須經當事人書面同意，並免除《個人資料保護法》相關告知義務。但其蒐集、利用應不逾越防制通緝犯逃避法律制裁之必要範圍。":"The collection, processing, or use by employers and the competent authority of judicial wanted-person data concerning employees under this Act shall be deemed necessary to promote the public interest, shall not require the data subject's written consent, and shall be exempt from relevant notification duties under the Personal Data Protection Act. However, such collection and use shall not exceed what is necessary to prevent wanted persons from evading legal sanctions.",
      "第七條 (勞動契約之終止)":"Article 7 (Termination of employment contracts)",
      "受僱者經查核確認為本條例所定通緝犯，致無法依約提供勞務或有損害職場安全之虞者，視為《勞動基準法》第十二條第一項違反勞動契約情節重大之事由，雇主得不經預告終止契約。":"If an employee is verified as a wanted person under this Act and is thereby unable to perform the agreed work or presents a risk to workplace safety, this shall be deemed a serious breach of the employment contract under Article 12, Paragraph 1 of the Labor Standards Act, and the employer may terminate the contract without prior notice.",
      "前項終止契約，不因該通緝事後被撤銷而影響其效力，但受僱者得依第十四條規定請求救濟。":"The validity of a termination under the preceding paragraph shall not be affected by a subsequent revocation of the wanted notice; however, the employee may seek remedies under Article 14.",
      "第八條 (查核系統之資安與防弊)":"Article 8 (Information security and anti-abuse safeguards for the verification system)",
      "主管機關應確保查核系統符合國家資通安全標準，每年進行第三方資安稽核與滲透測試。":"The competent authority shall ensure that the verification system meets national information-security standards and undergoes third-party security audits and penetration tests annually.",
      "雇主查詢之資料僅限於確認是否為本條例所定通緝犯及其案由類別，不得利用查詢結果對受僱者進行與就業管理無關之差別待遇或歧視。":"Information available to an employer shall be limited to confirmation of whether a person is a wanted person under this Act and the category of the underlying case. The employer shall not use the result to discriminate against or treat an employee differently for purposes unrelated to employment administration.",
      "第四章 罰則":"Chapter IV — Penalties","第九條 (違反查核義務之處罰)":"Article 9 (Penalties for failure to verify)",
      "雇主違反第四條或第五條規定，未實施查核、未登錄資料或未依規定通報者，處新臺幣五萬元以上三十萬元以下罰鍰，並通知限期改善；屆期未改善者，按次處罰。":"An employer who violates Article 4 or 5 by failing to conduct verification, register data, or report as required shall be subject to an administrative fine of NT$50,000 to NT$300,000 and ordered to improve within a specified period. A further fine may be imposed for each failure to comply by the deadline.",
      "第十條 (包庇藏匿之重罰)":"Article 10 (Enhanced penalties for harboring or concealing)",
      "雇主明知受僱者為本條例所定通緝犯，仍予以僱用、容留或協助規避查緝者，除涉犯刑法藏匿人犯相關罪責外，並處新臺幣五十萬元以上五百萬元以下罰鍰；情節重大者，得勒令停業或廢止其營業執照。":"An employer who knowingly employs, harbors, or assists a wanted person under this Act in evading detection shall, in addition to any applicable criminal liability for harboring an offender, be subject to an administrative fine of NT$500,000 to NT$5,000,000. In serious cases, the employer's business may be ordered to suspend operations or its business license may be revoked.",
      "第十一條 (規避與濫用之處罰)":"Article 11 (Penalties for evasion and abuse)",
      "受僱者提供虛偽身分資料規避查核者，處新臺幣五萬元以上二十萬元以下罰鍰。":"An employee who provides false identity information to evade verification shall be subject to an administrative fine of NT$50,000 to NT$200,000.",
      "意圖報復或惡意濫用本條例之檢舉機制為不實檢舉者，依法追究刑事責任，並得限制其檢舉獎金之申領資格。":"A person who makes a knowingly false report through the reporting mechanism under this Act with retaliatory intent or maliciously abuses it may be subject to criminal liability under applicable law and may be disqualified from receiving reporting rewards.",
      "第十二條 (公務員違法之加重)":"Article 12 (Enhanced penalties for official misconduct)",
      "公務員假借職務權力故意洩漏查核系統資訊予通緝犯，或協助其規避查核者，加重其刑至二分之一，並應予免職。":"A public official who abuses official authority to intentionally disclose verification-system information to a wanted person or assist that person in evading verification shall have the penalty increased by up to one-half and shall be dismissed from office.",
      "第五章 附則":"Chapter V — Supplementary Provisions","第十三條 (跨境合作與註記)":"Article 13 (Cross-border cooperation and records)",
      "主管機關得與外國政府或國際組織建立通緝犯資料交換機制。經外國政府通緝且經主管機關認定有危害治安之虞者，得納入查核系統並註記之。":"The competent authority may establish wanted-person information exchange mechanisms with foreign governments or international organizations. A person wanted by a foreign government and determined by the competent authority to pose a public-security risk may be included and flagged in the verification system.",
      "第十四條 (救濟與國賠)":"Article 14 (Remedies and state compensation)",
      "因查核系統資料錯誤或更新延遲，致受僱者遭錯誤解僱或權益受損者，得依法請求國家賠償。":"An employee who is wrongfully dismissed or otherwise suffers harm due to inaccurate verification-system data or delayed updates may seek state compensation in accordance with law.",
      "雇主依查核系統查詢結果善意信賴而為之處置，免負賠償責任。但其處置顯已逾越必要範圍或用於非就業管理目的者，不在此限。":"An employer who acts in good-faith reliance on verification-system results shall be exempt from liability for compensation. This exemption does not apply where the employer's action clearly exceeds what is necessary or is used for a purpose unrelated to employment administration.",
      "第十五條 (施行細則)":"Article 15 (Enforcement rules)","本條例施行細則，由主管機關定之。":"The competent authority shall prescribe the enforcement rules for this Act.",
      "第十六條 (施行日期)":"Article 16 (Effective date)","本條例自公布日施行。":"This Act shall take effect on the date of promulgation.",
      "本條例施行前已僱用之在職勞工，雇主應於施行日起三個月內完成首次資料登錄與比對。":"For employees already hired before this Act takes effect, employers shall complete the initial data registration and matching within three months from the effective date.",
      "正式送審前的必要審查":"Reviews required before formal submission",
      "由刑事法、憲法、個資、勞動法與行政法專業人員逐條檢查法律依據、比例原則、程序保障及條文間一致性。":"Have specialists in criminal law, constitutional law, personal-data protection, labor law, and administrative law review each provision for legal basis, proportionality, procedural safeguards, and internal consistency.",
      "核對犯罪前科特種資料的法定例外、資料可見範圍、告知義務及雇主可取得的最小資訊。":"Verify statutory exceptions for special-category criminal-record data, data visibility, notification duties, and the minimum information employers may access.",
      "設計人工複核、錯誤資料更正、申訴、資料保存與刪除、存取稽核及資安事件處理。":"Design human review, correction of inaccurate data, appeals, data retention and deletion, access audits, and security-incident handling.",
      "補足所有統計來源與計算口徑；未能查證的數字應刪除或明確標示為假說。":"Provide sources and calculation methods for all statistics; remove or clearly label figures that cannot be verified as hypotheses.",
      "先進行小規模、具合法授權的試辦及獨立評估，再討論制度擴大。":"Conduct a small-scale pilot under lawful authorization and an independent evaluation before considering expansion.",
      "本頁保留政策提案及其完整條文，並不代表已取得專業法律審查、政府採納或制度可行性的結論。":"This page preserves the policy proposal and its full draft provisions. It does not mean that professional legal review has been completed, that the government has adopted it, or that the proposed system has been found feasible.",
      "提出者：陳晨星（MorningStarKaLis）":"Proposed by: Chen Chenxing (MorningStarKaLis)","返回官方首頁":"Return to the official homepage","聯絡與合作":"Contact & collaboration"
    }
  };

  Object.assign(translations["/authors-and-cc.html"], {"智慧財產權、著作權與創用 CC 授權聲明":"Intellectual Property, Copyright & Creative Commons Licensing Notice","本頁是 MorningStar AI 官方網站的權利與授權總登錄，明確區分網站原創文字、品牌與視覺資產、程式碼、MorningStar Skill 各版本、歷史文章及第三方素材。相同頁面或封裝內的不同素材，不會因為被放在一起就變成同一作者或同一授權。":"This is the official rights and licensing register for MorningStar AI. It distinguishes original website text, branding and visual assets, source code, individual MorningStar Skill releases, historical articles, and third-party materials. Different materials do not become the work of one author or fall under one license simply because they appear on the same page or in the same package.","0. 官方網站的著作權與智慧財產權聲明":"0. Official website copyright and intellectual property notice","權利人與基本原則":"Rights holder and basic principles","著作權標示：":"Copyright notice: ","© 2026 陳晨星（MorningStarKaLis）／MorningStar AI。本站不主張整個網站、所有程式碼、每項圖像或所有引用內容均屬同一作者或採用同一授權；權利須依具體素材、作者、來源及版本分別判定。":"© 2026 Chen Chenxing (MorningStarKaLis) / MorningStar AI. This site does not claim that the entire website, all code, every image, or all quoted material has a single author or license. Rights must be determined separately for each item, author, source, and release.","網站原創文字：":"Original website text: ","就陳晨星實際擁有或有權授權的 MorningStar 原創文字表達，採用":"MorningStar original written expression that Chen Chenxing actually owns or is authorized to license is made available under ","Creative Commons 姓名標示—非商業性—禁止改作 4.0 國際（CC BY-NC-ND 4.0）":"Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)","。任何人可在非商業用途下，以未改作的原樣分享，並須適當標示作者、提供授權連結及說明是否作出必要的格式性調整；不得散布改作版本，也不得將其用於商業目的。正式條款以":"。Under this license, anyone may share the unadapted material for non-commercial purposes with appropriate attribution, a link to the license, and an indication of any permitted format changes. Adapted versions may not be distributed, and commercial use is not permitted. The official terms are set out in the ","CC BY-NC-ND 4.0 繁體中文授權摘要":"CC BY-NC-ND 4.0 deed in Traditional Chinese","及":" and ","法律條文":"the legal code","為準。":"。","不包含在上述 CC 授權內：":"Not included in the CC license above: ","網站程式碼、版面／視覺設計、品牌識別、標誌、圖像與其他未明確列入授權的資產，除非該項資產另有明確授權，否則不因可瀏覽、可連結或免費取得而取得重製、改作、散布或商業使用許可。MorningStar 名稱或標誌的本頁標示不代表已完成商標註冊。":"Website code, layout and visual design, brand identity, logos, images, and other assets not expressly included in the license are not licensed for reproduction, adaptation, redistribution, or commercial use merely because they can be viewed, linked, or obtained free of charge. This page does not claim that the MorningStar name or logo has been registered as a trademark.","來源及權利未分離內容：":"Source material and content whose rights have not been separated: ","第三方素材、引文、外部研究、既有文章、AI 協作或混合貢獻內容，依其各自來源與權利聲明處理；對權利尚未確認的部分，不以本頁 CC 聲明推定作者擁有完整授權權限。":"Third-party materials, quotations, external research, earlier articles, AI-assisted content, and mixed contributions remain subject to their own sources and rights notices. This page does not assume that the author has full licensing authority over material whose rights have not been confirmed.","思想與表達的界線：":"Distinction between ideas and expression: ","本頁不主張對抽象思想、一般方法、事實、自然現象或他人已存在的概念取得專有權；此處聲明的權利範圍以具體且受法律保護的表達及各項可授權資產為限。":"This page does not claim exclusive rights over abstract ideas, general methods, facts, natural phenomena, or concepts that already existed independently. The rights stated here are limited to specific protectable expression and assets that may lawfully be licensed.","網站與產品的授權速查":"Quick reference: website and product licenses","項目":"Item","權利／授權狀態":"Rights / license status","可否據此商用或改作":"Commercial use or adaptation","MorningStar 原創文字（僅限作者擁有或有權授權的表達）":"MorningStar original text (only expression the author owns or is authorized to license)","可非商業分享未改作版本並署名；不可商用、不可散布改作版本。":"Unadapted versions may be shared non-commercially with attribution; commercial use and distribution of adaptations are not permitted.","網站程式碼、版面設計、品牌識別、標誌及未另行授權資產":"Website code, layout, brand identity, logos, and assets not separately licensed","保留權利／未授予通用授權":"Rights reserved / no general license granted","不得僅因網站公開而推定可重製、改作或商用；須檢視個別授權或取得權利人許可。":"Public availability does not imply permission to reproduce, adapt, or use commercially; check the specific notice or obtain permission from the rights holder.","，依該版本發布時附帶的原始 LICENSE／NOTICE。":" under the original LICENSE / NOTICE distributed with that release.","依該版本原始授權條款；不追溯套用到其他版本。":"Subject to that release's original license; it does not apply retroactively to other releases.","候選版／HOLD":"Candidate / HOLD","；18 個檔案仍有待完成權利審查。":"; rights review remains outstanding for 18 files.","不應視為 Stable、已完整清權或已取得整包商業／改作授權。":"It must not be treated as Stable, fully rights-cleared, or licensed as a package for commercial use or adaptation.","原始文章中另標示 CC BY-NC-SA 4.0 的內容":"Original articles separately marked CC BY-NC-SA 4.0","，僅依各原始文章的標示及適用條件。":" under the notices and conditions of each original article.","不可將其靜默改成 ND 授權；須保留原始署名、授權及相容條件。":"They must not be silently relicensed under an ND license; retain the original attribution, license, and compatibility conditions.","第三方、引用、圖片、音樂及其他獨立作品":"Third-party works, quotations, images, music, and other independent works","依各自權利人及原始授權":"Subject to each rights holder and original license","本網站不授予第三方素材任何額外使用權。":"This website grants no additional rights to third-party materials."});
  Object.assign(translations["/"], {"智慧財產權與創用 CC":"Intellectual Property & Creative Commons","© 2026 陳晨星（MorningStarKaLis）／MorningStar AI。權利範圍與各項授權依本頁授權登錄及素材個別聲明為準。":"© 2026 Chen Chenxing (MorningStarKaLis) / MorningStar AI. Rights and licenses are governed by the register on this site and the specific notice for each item."});
  Object.assign(translations["/releases.html"], {"。18 個檔案的權利審查仍有待完成項目；不應視為已完成整包清權。":". Rights review remains outstanding for 18 files; the package must not be treated as fully rights-cleared."});
  Object.assign(translations["/privacy.html"], {"提交一般問題；公開 GitHub 議題請勿附上敏感個資。":"to submit general questions; do not include sensitive personal data in public GitHub issues."});
  Object.assign(translations["/book.html"], {"Google Play 圖書出版者後台":"Google Play Books Publisher Center","「關於本書」編輯頁":"“About this book” editing page"});
  Object.assign(translations["/creator.html"], {"。閱讀這些資料不代表 MorningStar 與其中任何學派完全相同。":". These references do not mean that MorningStar is identical to any of the schools of thought discussed.","「知識的根源來於意識中的先行創造概念，無關學習。」":"“The roots of knowledge lie in prior creative concepts within consciousness, independent of learning.”","「創造優先於學習，學習卻必須依附創造。」":"“Creation precedes learning; learning depends on creation.”","創造優先於學習，學習卻必須依附創造。":"Creation precedes learning; learning depends on creation."});
  Object.assign(translations["/first-principles.html"], {"。這些文獻僅供比較，不表示 MorningStar 與任一學派完全相同。":". These references are provided for comparison and do not mean that MorningStar is identical to any particular school of thought."});
  Object.assign(translations["/wanted-employment-law.html"], {"陳晨星（MorningStarKaLis）｜":"Chen Chenxing (MorningStarKaLis) |"});
  Object.assign(translations["/authors-and-cc.html"], {"Chapter 09｜創造與學習":"Chapter 09 | Creation and Learning","〈知識大革命：科學證據顛覆五千年的學習至上觀念〉":"“The Knowledge Revolution: Scientific Evidence Challenges Five Thousand Years of Learning-First Thinking”","Chapter 11｜本源與表徵":"Chapter 11 | Reality and Representation","〈毫無矛盾的思維邏輯及理論，是如何糾正且指出愛因斯坦曾說的一句話〉":"“How Contradiction-Free Reasoning and Theory Examine a Statement Attributed to Einstein”","頁面發布日期：":"Page publication date: ","文章內署名日期：":"Date stated in the article: ","CC BY-NC-SA 4.0 與 CC BY-NC-ND 4.0 不能互換。若個別 RC8 段落實際使用了上述文章受保護的改作表達，不得只憑其他項目的授權聲明將該來源靜默改成 ND 授權。":"CC BY-NC-SA 4.0 and CC BY-NC-ND 4.0 are not interchangeable. If an RC8 passage uses protected adapted expression from either article, the source cannot silently be relicensed under an ND license merely by relying on another item's license notice.","。不虛構人類或 AI 的創作比例，也不把所有文字單方面歸給任何一方。":". No human or AI authorship percentages are invented, and the text is not unilaterally attributed to either side.","本頁登錄的 CC BY-NC-ND 4.0 僅適用於作者實際擁有或有權授權的 Layer A 表達。":"The CC BY-NC-ND 4.0 license recorded on this page applies only to Layer A expression that the author owns or is authorized to license.","保留對應文章 CC BY-NC-SA 4.0 的來源標示及適用條件；不得被 Layer A 的 ND 聲明靜默取代。未確認的段落不宣稱已完成法律判定。":"Retain the source attribution and conditions of the corresponding article's CC BY-NC-SA 4.0 license; it must not be silently replaced by the Layer A ND notice. No completed legal determination is claimed for passages that have not been confirmed.","CC BY-NC-ND 4.0 的精確授權範圍":"Exact scope of the CC BY-NC-ND 4.0 license","此授權只適用於作者實際擁有或有權授權的 Layer A 表達，不代表 18 個 ZIP 檔案全部由同一人獨立創作，也不重新授權 WordPress、AI、第三方或 AC-01 內容。":"This license applies only to Layer A expression that the author owns or is authorized to license. It does not mean that all 18 files in the ZIP were independently created by one person, nor does it relicense WordPress, AI, third-party, or AC-01 material.","CC BY-NC-ND 4.0 法律條文":"CC BY-NC-ND 4.0 legal code","CC BY-NC-SA 4.0 法律條文":"CC BY-NC-SA 4.0 legal code"});
  Object.assign(translations["/creator.html"], {"創作者介紹｜陳晨星 MorningStarKaLis":"Creator Profile | Chen Chenxing MorningStarKaLis"});
  var titleEN = {
    "/":"MorningStar AI | Reality precedes theory; existence precedes description",
    "/contact.html":"Contact & Collaboration | MorningStar AI",
    "/releases.html":"Release & Version History | MorningStar AI",
    "/privacy.html":"Privacy & Data Handling Notice | MorningStar AI",
    "/terms.html":"Terms of Use | MorningStar AI",
    "/book.html":"Logic Without Bounds: MorningStar Origin | MorningStar AI",
    "/creator.html":"Creator Profile | Chen Chenxing MorningStarKaLis",
    "/first-principles.html":"MorningStar First-Principles Essays | MorningStar AI",
    "/model.html":"MorningStar AI Model Series",
    "/authors-and-cc.html":"Intellectual Property, Copyright & Creative Commons | MorningStar AI",
    "/wanted-employment-law.html":"Draft Act on the Management of Employment of Wanted Persons | MorningStar AI"
  };
  var metaEN = {
    "/":"Chen Chenxing's MorningStar propositions: reality precedes theory; creation precedes learning. Explore a structured reasoning framework, public Skill, evidence, and creative work.",
    "/contact.html":"Public contact, collaboration, and project-reporting channels for MorningStar AI.",
    "/releases.html":"Release status, downloads, licensing, and publication records for MorningStar Skill and Model Series.",
    "/privacy.html":"Draft data-handling notice for the MorningStar AI website, public Skill, and separate Model Series.",
    "/terms.html":"Draft terms of use for the MorningStar AI website and public content, including release-specific Skill licensing.",
    "/book.html":"Publication information and verifiable source boundaries for Logic Without Bounds: MorningStar Origin.",
    "/creator.html":"Official creator profile of Chen Chenxing (MorningStarKaLis), originator of the MorningStar framework.",
    "/first-principles.html":"MorningStar essays on first principles, creation and learning, social comparison, bullying, and evidence.",
    "/model.html":"Separate commercial product line with independent membership, licensing, API permissions, and private model assets.",
    "/authors-and-cc.html":"Official intellectual-property and copyright register for MorningStar AI, including website text, brand assets, Skill releases, historical articles, and third-party materials.",
    "/wanted-employment-law.html":"Policy proposal concerning employment-related verification of wanted persons. Draft only; not enacted law or legal advice."
  };

  var attrTranslations = {
    "/": {"aria-label|主要導覽":"aria-label|Primary navigation","aria-controls|primary-nav":"aria-controls|primary-nav"},
    "/contact.html": {},
    "/releases.html": {},
    "/privacy.html": {},
    "/terms.html": {},
    "/book.html": {"alt|從 Google Play 圖書出版者後台截圖裁切的封面縮圖":"alt|Cover thumbnail cropped from a Google Play Books Publisher Center screenshot"},
    "/creator.html": {},
    "/first-principles.html": {},
    "/model.html": {"placeholder|":"placeholder|"},
    "/authors-and-cc.html": {},
    "/wanted-employment-law.html": {}
  };

  var originalText = new WeakMap();
  var originalAttrs = new WeakMap();
  var lang = "zh";
  var dictionary = translations[path] || {};

  function rememberText(node) {
    if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    return originalText.get(node);
  }
  function translateTextNode(node) {
    var parent = node.parentElement;
    if (!parent || parent.closest("script,style,code,pre,textarea,[data-zh]")) return;
    var original = rememberText(node);
    var key = original.trim();
    if (!key) return;
    var translated = lang === "en" ? dictionary[key] : null;
    if (lang === "en" && translated) {
      var leading = original.slice(0, original.indexOf(key)), trailing = original.slice(original.indexOf(key) + key.length);
      node.nodeValue = leading + translated + trailing;
    } else {
      node.nodeValue = original;
    }
  }
  function translateAttributes(root) {
    var nodes = [];
    if (root.nodeType === 1 && root.matches && root.matches("[placeholder],[alt],[title],[aria-label]")) nodes.push(root);
    if (root.querySelectorAll) nodes = nodes.concat(Array.from(root.querySelectorAll("[placeholder],[alt],[title],[aria-label]")));
    nodes.forEach(function(el) {
      ["placeholder","alt","title","aria-label"].forEach(function(attr) {
        if (!el.hasAttribute(attr)) return;
        var value = el.getAttribute(attr);
        var memo = originalAttrs.get(el) || {};
        if (!(attr in memo)) memo[attr] = value;
        originalAttrs.set(el, memo);
        if (lang === "en") {
          var item = (attrTranslations[path] || {})[attr + "|" + memo[attr]];
          if (item) el.setAttribute(attr, item.split("|").slice(1).join("|"));
        } else {
          el.setAttribute(attr, memo[attr]);
        }
      });
    });
  }
  function translateDataAttributes() {
    document.querySelectorAll("[data-zh][data-en]").forEach(function(el) {
      if (!el.dataset.msZh) el.dataset.msZh = el.getAttribute("data-zh");
      if (!el.dataset.msEn) el.dataset.msEn = el.getAttribute("data-en");
      var target = lang === "en" ? el.dataset.msEn : el.dataset.msZh;
      if (el.textContent !== target) el.textContent = target;
    });
  }
  function updateMeta() {
    if (lang !== "en") return;
    document.title = titleEN[path] || document.title;
    var description = metaEN[path];
    if (description) {
      var m = document.querySelector('meta[name="description"]');
      if (m) m.setAttribute("content", description);
      var og = document.querySelector('meta[property="og:description"]');
      if (og) og.setAttribute("content", description);
      var tw = document.querySelector('meta[name="twitter:description"]');
      if (tw) tw.setAttribute("content", description);
    }
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", document.title);
    var twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute("content", document.title);
  }
  function restoreMeta() {
    if (lang === "en") return;
    if (originalTitle !== null) document.title = originalTitle;
    Object.keys(originalMeta).forEach(function(selector) {
      var el = document.querySelector(selector);
      if (el) el.setAttribute("content", originalMeta[selector]);
    });
  }
  var originalTitle = document.title;
  var originalMeta = {};
  ['meta[name="description"]','meta[property="og:title"]','meta[property="og:description"]','meta[name="twitter:title"]','meta[name="twitter:description"]'].forEach(function(selector) {
    var el=document.querySelector(selector); if(el) originalMeta[selector]=el.getAttribute("content");
  });

  var switcher = document.getElementById("lang");
  if (!switcher) {
    switcher = document.createElement("button");
    switcher.type = "button";
    switcher.id = "ms-language-switch";
    switcher.className = "ms-language-switch";
    switcher.setAttribute("aria-label","Switch language");
    switcher.className = "ms-language-switch";
    var languageHost = document.querySelector(".ms-rights-bar") || document.body;
    languageHost.appendChild(switcher);
  } else {
    switcher.setAttribute("aria-label","Switch language");
  }

  function apply(next) {
    lang = next === "en" ? "en" : "zh";
    document.documentElement.lang = lang === "en" ? "en" : "zh-Hant-TW";
    translateDataAttributes();
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) translateTextNode(node);
    translateAttributes(document.body);
    if (lang === "en") updateMeta(); else restoreMeta();
    switcher.textContent = lang === "en" ? "繁中" : "EN";
    switcher.setAttribute("aria-label", lang === "en" ? "Switch to Traditional Chinese" : "Switch to English");
    document.body.dataset.language = lang;
    try { localStorage.setItem("morningstar-language", lang); } catch (_) {}
    window.dispatchEvent(new CustomEvent("morningstar-language-change", {detail:{language:lang}}));
  }

  switcher.addEventListener("click", function() { apply(lang === "zh" ? "en" : "zh"); });
  var requested = new URLSearchParams(location.search).get("lang");
  var stored = null;
  try { stored = localStorage.getItem("morningstar-language"); } catch (_) {}
  apply(requested === "en" || requested === "zh" ? requested : (stored === "en" ? "en" : "zh"));

  var observer = new MutationObserver(function(records) {
    records.forEach(function(record) {
      record.addedNodes.forEach(function(added) {
        if (added.nodeType === 3) translateTextNode(added);
        else if (added.nodeType === 1) {
          translateDataAttributes();
          var walker = document.createTreeWalker(added, NodeFilter.SHOW_TEXT);
          var n;
          while ((n = walker.nextNode())) translateTextNode(n);
          translateAttributes(added);
        }
      });
    });
  });
  observer.observe(document.body, {childList:true,subtree:true});
  window.MorningStarLanguage = {set:apply,get:function(){return lang;}};
})();