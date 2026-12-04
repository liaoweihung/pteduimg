# CR-2026-151 evidence
- 範圍：既有頁 related_links 加入日本藥系列：adult_cold_03→japan_cold_medicine_dihydrocodeine；adult_cold_brands_02→eve_vs_taiwan_ibuprofen；japan_otc_drug_classification→japan_meds_more_effective、japan_meds_before_taking；01_can_i_bring_medicine→japan_meds_before_taking。只加連結，圖與其他文字不動。
- 基準：`outputs/mgmt-before-20261204-1130.json`（與 CR-2026-150 同一次開工）。
- 素材：CR-2026-150 素材文件「站內互連」。素材寫 `adult_cold_3`、`adult_cold_1`、`adult_cold_brands_2`，實際頁 ID 為 adult_cold_03、adult_cold_01、adult_cold_brands_02；`travel_meds` 依藥師確認為 travel_medication，代表頁用 01_can_i_bring_medicine（adult_cold_03 既有推薦閱讀亦連此頁）。
- 4 頁原本皆未登記藥師複核，複核狀態不變。
- 檢查（2026-12-04）：4 頁 HTML 僅推薦閱讀差異；清冊合併後提議零差異；check_site.py 僅既有 topics/acne.html 錯誤；變更追蹤通過；基準比對 new=0、worsened=0。
