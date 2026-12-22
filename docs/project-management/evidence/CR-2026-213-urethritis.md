# CR-2026-213：新增尿道炎系列（`urethritis`）7 張

- **範圍**：新增民眾版系列 `urethritis`（7 頁：`urethritis_what_and_causes`、`urethritis_vs_uti`、`urethritis_tests`、`urethritis_treatment`、`urethritis_finish_and_follow_up`、`urethritis_partner`、`urethritis_prevent_recurrence`）。
- **連帶變更的既有頁**：`condom_use` 互設 `related_series`，含其 6 頁。
- **基準檔**：`outputs/mgmt-before-20261222-2327.json`
- **素材來源**：`AI_doc_exchange_v3/20261222_urethritis`，圖片為 `03_media/cards/` 同名 PNG 7 張；圖卡文字 v2、網頁文字 v2（2026-12-22）。藥師 2026-12-22 確認定稿並指示「整合到網站」。
- **藥師複核**：上列 7 頁；複核者「藥局衛教助手製作者」（預設值）；日期 2026-12-22；依據為本 CR 的預覽版本；藥師原話「已複核，上架」。`needsMedicalReview` 改為 `false`，頁面修訂說明移除「待藥師複核」，醫療內容未改。
- **檢查結果**：增量建置13頁成功；13頁清冊零差異；check_site.py通過；project_change_tracker.py通過（CR=CR-2026-213）；7張Logo目視清晰無遮擋；民眾版搜尋與最近新增可見；基準比對 new=0、worsened=0。複核登記後重新建置並重跑檢查通過。藥師 2026-12-22 指示上架。
