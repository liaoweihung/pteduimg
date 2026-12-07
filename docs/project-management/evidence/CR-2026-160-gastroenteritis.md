# CR-2026-160: gastroenteritis（腸胃炎、諾羅病毒怎麼辦？）

- 範圍：新增系列 `gastroenteritis`（7 頁：`gastroenteritis_what_to_eat`、`gastroenteritis_vomiting_cant_drink`、`gastroenteritis_how_long`、`gastroenteritis_medicines`、`gastroenteritis_contagious`、`norovirus_what_to_do`、`gastroenteritis_see_doctor`）。
- 連帶變更的既有頁：`diarrhea_care`（含 `diarrhea_care_1`～`6`）、`diarrhea_drugs`（含 `diarrhea_drugs_1`～`5`）、`smecta_diarrhea`（含 `smecta_1`～`3`）、`pediatric_gi_syrup`（含 `ped_gi_domperidone`、`ped_diarrhea_hidrasec`、`ped_gi_pecolin_suspension`、`lecotin_solution`）、`probiotic_powder`（含 `miyarisan_bm_01`）、`Prevent_Enterovirus`（含 `Wash_hands_five_steps`、`Prevent_Enterovirus`），以及 `topics/pediatric-medicine.html`。
- 基準檔：`outputs/mgmt-before-20261207-1131.json`
- 素材來源：藥師 2026-12-07 定稿 `gastroenteritis-web-text-2026-12-07.md`、`images/*.png`（7 張）、`ptt_*.png`（5 張真人提問截圖）。
- 檢查結果：增量建置通過（33 頁）；7 張 Logo 清楚未蓋字；375px 手機版 7 頁、截圖連結、漂白水表、4 筆仿單連結與 `topics/pediatric-medicine.html` 正常；清冊合併後 `--propose` 零差異；`check_site.py` 僅既有 `topics/acne.html` 錯誤；變更追蹤通過；基準比對 `new=0`、`worsened=0`。
