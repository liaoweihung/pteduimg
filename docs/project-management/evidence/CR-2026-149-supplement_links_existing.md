# CR-2026-149 evidence
- 範圍：既有頁 related_links 加入保健品與藥系列：stomach_medicine_ppi→stomach_meds_probiotic、ppi_vitamin_b；contraceptive_pills_how_to_take、contraceptive_pills_missed_dose、adult_cold_05→contraceptive_pill_vitamin_c；Ped_abx_susp_1、diarrhea_drugs_1→antibiotic_probiotic_timing。只加連結，圖與其他文字不動。
- 基準：`outputs/mgmt-before-20261204-supp.json`（與 CR-2026-148 同一次開工）。
- 素材：藥師 2026-12-04 指示（互連清單見 CR-2026-148 素材文件「站內互連」）。素材寫 `adult_cold_5`，實際頁 ID 為 `adult_cold_05`；兒科抗生素代表頁依藥師選擇用 Ped_abx_susp_1（未登記複核），止瀉藥代表頁用 diarrhea_drugs_1。
- 未做：bzd_z_sleep_aids 沒有逐頁文字紀錄，依作業卡 4 無法加推薦閱讀，待藥師提供。
- 6 頁原本皆未登記藥師複核，複核狀態不變。
- 檢查（2026-12-04）：6 頁 HTML 僅推薦閱讀 1 行差異；清冊合併後提議零差異；check_site.py 僅既有 topics/acne.html 錯誤；變更追蹤通過；基準比對 new=0、worsened=0。
