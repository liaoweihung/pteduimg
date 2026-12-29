# CR-2026-247 歷史管理錯誤修復與報告存證

2026-12-29 藥師同意 D 批方案 A。起點 6751178f，管理檢查為 70 錯誤、19 警告。

## 修改內容

- 便祕系列 7 頁：2026-11-04 上架（CR-2026-068）時漏填人工欄位。依現有資料補為 `unknown`，並標示需要複核。查無藥師複核紀錄，因此沒有登記為已複核。
- CR-2026-015、016 及 12 份報告登記：改指向本文件，原路徑、雜湊與判讀保留在 `previous_versions`。
- CR-2026-070、074、079：失效路徑改為當時的 Git 固定連結。
- CR-2026-164：`related_ids` 原填檔名，改依該案證據列出 88 頁與所屬 30 個系列。
- CR-2026-163：`git_commit` 與 `validation_result` 填反，已還原並填入實際 Commit。
- CR-2026-168：`validation_result` 停在「建置與檢查進行中」，改用該案證據檔已記錄的結果。
- 檢查規則：`rules-v2.json` 的歷史對照固定為遷移當時的頁面。歷史頁缺少仍報錯，之後新增的頁不需登記；新頁的 `rules_v1_sha256` 必須是 `unknown`。
- 測試：`test_management_output.py` 改用固定的模擬錯誤，不再要求現場存在既有錯誤。

圖卡內容、醫療複核狀態與網站程式未修改。

## 驗證

- 管理檢查：70 → 0 錯誤，警告 19 不變；new=0、worsened=0、resolved=70。
- 單元測試 135 項全部通過，含原本失敗的零錯誤測試；增量建置整庫驗證、check_site.py 通過。
- 刪除歷史頁或捏造新頁舊雜湊，檢查仍會報錯。
- 發布包修改前後各 1,699 檔，逐檔 SHA-256 完全一致；白名單完整性檢查通過。
- 清冊只有便祕 7 列的人工欄位改變，沒有任何頁的 medical_review_status 改變。
- PWA 瀏覽器升級測試未執行，因 sw.js 與發布內容沒有變動。
- 保留的 19 項警告：18 份報告原文沒有日期，1 項提醒部分圖卡尚未複核。

## 歷史報告存證

以下 11 份報告當時沒有提交到分支，後來從工作區消失。2026-12-29 由本機 Git 物件找回，SHA-256 與原登記值逐一相符，原稿另存於專案外的私人備份，不在此公開。內容沒有重新審查；沒有寫日期的報告仍保留日期不明。

### AUD-002

- 原路徑 `data/card_content_match_summary.md`
- 原 SHA-256 `e1f0a2c7eda8e1a2defd8bc264e5549bedaba9392ce8c283ad937d7adae93b81`
- Git 物件 `49b3607c73`
- 原記錄摘要　high 20、medium 7、unmatched 236
- 歷史限制　初批結果不代表現在無文字；對話匯出檔未在本機根目錄找到

### AUD-003

- 原路徑 `data/card_content_recovery_report.md`
- 原 SHA-256 `32423301baabac444fc9db73250fe285f933b5cf1abcf3f982febbeccacdf1f5`
- Git 物件 `b218c06c0b`
- 原記錄摘要　high 11、medium 51、low 57、not_found 144
- 歷史限制　未取得直接定稿證據者不可自動升級

### AUD-004

- 原路徑 `data/medium_review_report.md`
- 原 SHA-256 `e0928b23ac6fffdb65313c43ce1a05f37d4c1a4fe36379da7b6b17ae3b35045a`
- Git 物件 `4df52b1f71`
- 原記錄摘要　保留 36 張 medium；包含換藥頻率差異
- 歷史限制　不能從相似主題對話推認圖卡最後版本

### AUD-005

- 原路徑 `data/card_text_batch2_report.md`
- 原 SHA-256 `7324c992d0632f8ccd29672427da1bc9bf20adccd131577f6564e4869e406cd8`
- Git 物件 `4f4392d009`
- 原記錄摘要　無升 high；26 個文字頁；1 個實質矛盾
- 歷史限制　未定位最後定稿的 36 張保留；非 36 張醫療錯誤

### AUD-006

- 原路徑 `data/card_text_recovery_round3_report.md`
- 原 SHA-256 `3c9eec8f0891bdf2df5cb5dc9310ddfe7157ee3b84293fa97e7c348ce8b15907`
- Git 物件 `849837112d`
- 原記錄摘要　39 新增 high，累計 65 文字頁；61 needsMedicalReview
- 歷史限制　配對 high 不等於醫療審閱

### AUD-007

- 原路徑 `data/card_text_web_integration_report.md`
- 原 SHA-256 `47435472006e42b5133d5b937b4cfdb551379dffabf19e10683c5369dd145904`
- 此報告由建置程式重寫，登記的是 2026-11-04 版本，可由 Git `0f76a6941e445813a20d11b721d01029bf78accc` 取回
- 原記錄摘要　260成功、0失敗；機械整合不代表醫療簽核。
- 歷史限制　本次另比較段落文字；09_australia_usa_china 字詞差異，原檢查未覆蓋

### AUD-013

- 原路徑 `docs/acne-mobile-card-rollout.md`
- 原 SHA-256 `914bbeda05931b01569b5cb06a6670aa1a443cebc66b2896cc6e1d863898e2ce`
- Git 物件 `8c3bdcfc32`
- 原記錄摘要　文件記錄本機預覽與測試；翻頁不固定螢幕底部
- 歷史限制　本機未追蹤文件；發布狀態未由線上驗證

### AUD-033

- 原路徑 `data/tcm_syndrome_poc_20260819/data_quality_report.md`
- 原 SHA-256 `7e6ace27f2604474659ac39cc3525e723dee119f6c4cacf211e803c37a37aec5`
- Git 物件 `2e3e8f7063`
- 原記錄摘要　80/80 high；治理佇列2
- 歷史限制　高信心沿用演算法 formulaId，後輪質疑

### AUD-034

- 原路徑 `data/tcm_syndrome_poc_20260819/stress_test_20260819/validation_report.md`
- 原 SHA-256 `f330c18ed2e8e3dcf32c4ecb00479e48539c6074275af7cb92982dc58b7665bb`
- Git 物件 `eb6e74fa36`
- 原記錄摘要　high/medium/low 1/13/86；100需人工
- 歷史限制　不同樣本非簡單比例對比；第一階段基準過度樂觀

### AUD-035

- 原路徑 `data/cough_poc_test_report.md`
- 原 SHA-256 `82ba46d5e6a9d8ba93739155a42832859b2742069ff3977f99b4a8276a8b01d5`
- Git 物件 `263250557b`
- 原記錄摘要　30/30預期模式；14 manual review
- 歷史限制　模擬資料不能當真實病例驗證

### AUD-036

- 原路徑 `data/cough_adversarial_test_report.md`
- 原 SHA-256 `6cb3733fa3acfa72ed6ec601368eacc3771342f1f290f18b1d53b2c4573fb704`
- Git 物件 `b1694e5cbe`
- 原記錄摘要　Top1 44/50、Top2 50/50；安全4/4
- 歷史限制　小樣本/人工規則不能推論實際診斷效度

### AUD-037

- 原路徑 `data/cough_real_case_validation_report.md`
- 原 SHA-256 `fbce3034df690711194b0b4f07aaf43c6df93bb8255d8bd0c6f1fce9c3c7199b`
- Git 物件 `c9f81837d8`
- 原記錄摘要　真實案例0、雙人標註0、not_assessed
- 歷史限制　需實際案例與雙人標註；不可用模擬補足
