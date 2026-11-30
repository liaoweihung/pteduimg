# CR-2026-134：新增戒菸藥品系列 smoking_cessation_meds（10 張）

- 範圍：新系列 `smoking_cessation_meds`（public_education，topics：chronic_conditions、travel_medication），頁 `smoking_cessation_meds_01`～`_10`。連帶變更的既有頁：`drug_weight_gain` 系列（互設 related_series）、`drug_weight_gain_5`（推薦閱讀加入新系列第 1 張）。
- 基準檔：`outputs/mgmt-before-20261130-1559.json`
- 圖片：`AI_doc_exchange_v2/01_production/戒菸藥品/v2/smoking_cessation_meds_01～10.png`（2026-11-30 定稿；第 04、10 張為藥師 2026-11-30 補上與更新的版本）。
- 文字：同資料夾 `戒菸藥品_網頁文字與SEO_v2.md`（依 v2 圖卡改寫，藥師 2026-11-30 確認：「４．不要保留　　其他部分ＯＫ」，即第 10 張不補 Varenicline 併用貼片一句，其餘照草案）。
- 修訂歸屬：藥師選定「藥師提供並確認圖卡與網頁文字；AI 依仿單協助整理」。
- 仿單許可證字號沿用 v1 查核報告（2026-11-30）。
- 複核：尚未複核，`needsMedicalReview: true`。
- 連帶複核狀態：`drug_weight_gain_5` 因新增推薦閱讀，依作業卡 4 改為待複核（`needsMedicalReview: true`、清冊 `pending_pharmacist`，history_note 保留 2026-11-22 舊複核）。
- Logo：第 04 張右下角黑色 Logo 蓋到「果汁禁止」圖示（原因 1：素材在 Logo 區放了圖示），藥師 2026-11-30 決定接受現狀（原話「Accept as is」）；其餘 9 張清楚未蓋字。
- 驗證結果：增量建置 15 頁通過；清冊合併後 `--propose` 零差異；`check_site.py` 本次無新增錯誤（僅既有 `topics/acne.html`）；`project_change_tracker.py --check --range HEAD..HEAD` 通過（CR-2026-134）；基準比對 `new=0`、`worsened=0`、`resolved=10`；本機預覽第 08 張翻頁 8/10、內容更新列、仿單、推薦閱讀與相關系列正常，民眾首頁列表出現本系列。
