# CR-2026-168 Evidence：新增胃部衛教圖卡 13 張與幽門桿菌舊卡 4 張補文字

- 範圍：新增系列 `stomach_pain_reflux`「胃痛與胃食道逆流」（7 張：`gerd_symptoms`、`gerd_what_to_do`、`gerd_medicines`、`gerd_food`、`stomach_pain_what_to_do`、`stomach_pain_food`、`stomach_endoscopy_when`）；既有 `stomach_medicine` 插入 3 張（`ppi_long_term_stop`、`ppi_brands_difference`、`painkiller_need_stomach_medicine`）；既有 `pregnancy_minor_ailments` 插入 1 張（`pregnancy_minor_reflux`）；既有 `Hpylori_exam` 插入 2 張（`h_pylori_test_before`、`h_pylori_treatment_how_to_take`）。
- 連帶變更的既有頁：`Exame_Hpylore`、`5_ways_stomatch`、`methodology_of_exam_Hp`、`treatment_of_Hpylore`（補寫 `card_content.json`）；`stomach_medicine_ppi`、`stomach_medicine_baking_soda_caution`、`cabagin_kowa`、`cough_without_cold`、`sore_throat_causes`（更新 `related_links`）；相關系列互設 `related_series` 與開啟 `showFooter`。
- 基準檔：`outputs/mgmt-before-20261210-1220.json`
- 素材來源：`AI_doc_exchange_v2\stomach_new_cards_20261210\stomach-new-cards-web-text-2026-12-10.md`（2026-12-10 定稿）與同資料夾 13 張 PNG（2026-12-10 藥師／Claude 核對定稿，不含 `_old_versions\` 與 `photos\`）。
- 檢查結果：完整建置通過（601 頁，含增量重產 `gerd_medicines`）；13 張圖卡轉 1080×1440 WebP 並加黑色 Logo（目視無遮擋）；新 13 頁與舊幽門桿菌 4 頁 HTML、表格（`table-wrap`）、仿單連結、系列順序皆已驗證；清冊新增 13 列並合併 59 頁後 `--propose` 零差異（`breastfeeding_minor_reflux` 依作業卡 4 改為 `pending_pharmacist` 並保留歷史複核）；`check_site.py` 本次無新增錯誤（僅既有 `acne`／`topics/acne.html`）；變更追蹤通過（`CR-2026-168`）；基準比對 `new=0`、`worsened=0`。
