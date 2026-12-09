# CR-2026-166 Evidence：stomach_medicine 新增 3 張熱門胃藥圖卡

- 範圍：`series:stomach_medicine` 插入 3 張新卡（`stomach_medicine_popular_brands`、`stomach_medicine_baking_soda_caution`、`cabagin_kowa`），並補 `related_series`（`adult_bloating`、`japan_meds_myths`）及站內互連
- 連帶變更的既有頁：`ohta_isan`、`bloating_medicines`（原已複核，因新增推薦閱讀依作業卡 4 改為待複核）、`stomach_medicine_guide`、`stomach_medicine_antacid`、`stomach_medicine_alginate`、`stomach_medicine_h2_blocker`、`japan_meds_more_effective`、`japan_otc_drug_classification`
- 基準檔：`outputs/mgmt-before-20261210-0018.json`
- 素材來源：`AI_doc_exchange_v2\stomach_otc_brands_20261209\stomach-otc-brands-web-text-2026-12-09.md`（2026-12-09 定稿）與同資料夾 `images\` 3 張 PNG（2026-12-09 藥師／Claude 核對圖文一致）
- 檢查結果：完整建置通過（586 頁）；3 張黑色 Logo 清楚未遮字（待藥師目視）；清冊新增 3 列並合併 18 頁後 `--propose` 零差異；`check_site.py` 僅既有 `acne`／`topics/acne.html` 錯誤；變更追蹤通過；基準比對 `new=0`、`worsened=0`
