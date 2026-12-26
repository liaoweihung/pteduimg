# CR-2026-230：新增腹部微創手術後照護系列（`laparoscopic_surgery_care`）6 張

- **範圍**：新增民眾版系列 `laparoscopic_surgery_care`（6 頁：`laparoscopic_surgery_discharge_checklist`、`laparoscopic_wound_shower_dressing`、`laparoscopic_shoulder_pain`、`laparoscopic_surgery_pain_medicine`、`laparoscopic_surgery_activity_lifting`、`laparoscopic_surgery_warning_signs`）。
- **連帶變更的既有頁**：互設 `related_series` 的 `postoperative_wound`、`skin_glue_care`、`silicone_scar_care`、`scar_care` 共 11 頁，只新增「相關系列」連結，醫療內容未改。
- **基準檔**：`outputs/mgmt-before-20261226-1155.json`
- **素材來源**：`AI_doc_exchange_v3/20261226_minimally_invasive_wound_care`，圖片為 `03_media/cards/` 同名 PNG 6 張（SHA-256 前 16 碼與 `web_handoff_v1.md` 所列相符）；`card_text_v2.md`、`web_text_v2.md`（2026-12-26）。
- **醫療複核**：上列 6 頁，複核者「藥局衛教助手製作者」，2026-12-26，依據為上述 6 張 PNG 與文字 v2。藥師原話：「我已以藥師身分複核完成，版本就是交件單列的 6 張圖和文字 v2」。v2 新增內容未另送獨立 AI 覆核（藥師決定）。
- **檢查結果**：增量建置17頁成功（新頁6、連帶更新相關系列連結11）；17頁清冊零差異；check_site.py通過；project_change_tracker.py通過（CR=CR-2026-230）；定稿120行與頁面逐行比對無遺漏、無S代號；6張Logo目視清晰無遮擋；375px寬頁面、翻頁1/6至6/6、仿單與推薦閱讀連結、民眾版入口確認正常；6頁已登記藥師複核；基準比對 new=0、worsened=0。
