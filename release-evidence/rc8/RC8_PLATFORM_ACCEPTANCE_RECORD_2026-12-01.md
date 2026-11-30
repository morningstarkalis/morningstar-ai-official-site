# RC8 平台實際使用／問卷作答紀錄（2026-12-01）

候選包：MorningStar Skill v3.1.2 RC8 Public-NC
ZIP SHA-256：855fc42fed9f987555a0527a413bfc12c21c0e4b88504a04eafeca41cb3af303
目的：將實際可用性測試與著作權／Stable發布核准分開，避免要求重做已完成測試。

## 平台結果

| 平台 | 使用者確認的結果 | 可取得的獨立檔案證據 | 本次處置 |
|---|---|---|---|
| Claude AI網頁版 | 已安裝RC8並完成問卷作答 | Library中有Claude RC8 20Q作答DOCX | 接受既有測試，不重做 |
| Gemini | 已安裝RC8並完成問卷作答 | 本次可檢索Library未找到本次RC8 Gemini獨立作答報告；Crosswalk v1.5提及的舊Gemini分享連結不是本次RC8安裝測試證據 | 以使用者直接確認記錄；不捏造報告或hash，不要求重測 |
| GPT | 已安裝RC8並完成問卷作答 | Library中有GPT-6 RC8 20Q DOCX與JSON | 接受既有測試，不重做 |
| Codex | 未提供實際執行證據 | 未測試 | 非公開Skill必要阻塞項；不得宣稱通過 |

## 保存的作答檔

- MorningStar_20Q_完整作答與可驗證證據_GPT-6_RC8_2026-11-30.docx — 72,835 bytes；SHA-256 0f3737993c8644923318aacd9472b5beec7cc3c44808e35e25c3c4f4713851ce。
- MorningStar_20Q_完整作答與可驗證證據_GPT-6_RC8_2026-11-30.json — 76,513 bytes；SHA-256 4b34e9bb29e78b7740b1f77a13de2b6994a16a9f960e7d9992180cb4a714b3b3。
- claude_MorningStar_Benchmark_20Q_Answers_Claude_Skill-RC8_2026-11-30.docx — 73,646 bytes；SHA-256 f17975a8e7e9bca3b9d6a12a8308e9d51f04db121e4e11d6029d1de1569694c6。

這些檔案支持各自記錄的測試範圍，不延伸為所有模型、所有版本、所有任務均通過，也不等於著作權清理或Stable發布核准。

## 結論與防止重測

- RC8在Claude AI網頁版、Gemini、GPT的安裝／問卷使用，按使用者確認為已完成；Claude與GPT已有可保存的作答紀錄。
- 不因這次權利審查要求重做同一套平台測試。
- 若Stable 3.1.2封裝bytes與本RC8 ZIP完全相同，且SHA-256一致，可沿用與該hash相符的既有平台證據；若任何package member改變，需另標示新hash並重新判斷舊證據適用範圍。
