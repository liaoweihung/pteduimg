# CR-2026-231：新增活動假牙日常照護系列（`denture_daily_care`）9 張

- **範圍**：新增民眾版系列 `denture_daily_care`（9 頁：`denture_daily_brushing`、`denture_cleaning_agents`、`denture_cleanser_tablet`、`denture_sleep_and_storage`、`denture_insert_guide`、`denture_remove_and_troubleshoot`、`denture_pain_and_adjustment`、`denture_living_alone_tips`、`denture_family_care_guide`）。
- **連帶變更的既有頁**：與 `oral_hygiene` 互設 `related_series`，其 8 頁只新增「相關系列」連結，圖文未改（`oral_hygiene_07`、`_08` 維持並存）。
- **基準檔**：`outputs/mgmt-before-20261227-1130.json`
- **素材來源**：`AI_doc_exchange_v3/20261227_denture_care`，圖片為 `03_media/cards/` 同名 PNG 9 張；`series_a_card_text_v3.md`、`series_a_web_text_v3.md`（2026-12-27）；藥師已確認文字定稿（2026-12-27）。
- **醫療複核**：待藥師手機實測與具名複核（`needsMedicalReview` 維持 `true`）。
- **版面**：文字未改；單一條列的區塊以段落呈現（清潔錠、睡眠保存兩頁改首節第一條），以符合全站靜態文字檢查。
- **檢查結果**：增量建置17頁成功後重建9頁（新頁9、oral_hygiene 8頁只新增相關系列連結）；17頁清冊零差異；check_site.py通過；project_change_tracker.py通過（CR=CR-2026-231）；定稿230行與頁面逐行比對無遺漏；9張Logo目視清晰無遮擋；375px寬頁面、1/9翻頁、民眾版入口確認正常；needsMedicalReview維持true待藥師登記複核；基準比對 new=0、worsened=0。
