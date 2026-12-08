# CR-2026-163：新增系列 `cough_symptoms`（咳嗽怎麼辦？7 張）

- **範圍**：`series:cough_symptoms` 及 7 張新頁（`cough_phlegm_yellow_sputum`、`cough_dry_itchy_throat`、`cough_suppressant_or_expectorant`、`cough_persistent_see_doctor`、`cough_at_night`、`cough_what_to_eat`、`cough_without_cold`）。
- **連帶變更的既有頁**：`adult_cold`（雙向 `related_series`）、`cough_drugs`（雙向 `related_series` 及 6 頁反向連結）、`adult_cold_06`、`adult_cold_brands_06`（反向連結）。
- **基準檔**：`outputs/mgmt-before-20261208-1115.json`
- **素材來源**：`cough_adult_search_research_20261207/cough_symptoms_web_text_20261208.md`（2026-12-08 藥師定稿）與同資料夾 `images/` 7 張 PNG；依藥師指示不放截圖。
- **檢查結果**：增量建置通過（21 頁）；`check_site.py` 僅既有 `acne`／`topics/acne.html` 錯誤；基準比對 `new=0`、`worsened=0`。
