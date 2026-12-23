# CR-2026-218：新增私密處搔癢系列（`vulvar_itch`）6 張

- **範圍**：新增民眾版系列 `vulvar_itch`（6 頁：`vulvar_itch_causes`、`vulvar_itch_discharge_when_to_see_doctor`、`vulvar_itch_creams`、`vulvar_itch_otc_vaginal_tablet`、`vulvar_itch_recurrent`、`vulvar_itch_cleaning`）。
- **連帶變更的既有頁**：`vaginal`、`urethritis` 互設 `related_series`，含其 4 頁與 7 頁。
- **基準檔**：`outputs/mgmt-before-20261223-vulvar.json`
- **開工例外**：開工時有 2 個未提交的 Search Console 紀錄檔（`indexing-continuation-2026-12.md`、`search-console-history.json`），藥師指示保留並於上架時一起推送。
- **素材來源**：`AI_doc_exchange_v3/20261222_vulvar_itch`，圖片為 `03_media/cards/` 同名 PNG 6 張；圖卡文字 v2、網頁文字 v3（2026-12-23）。藥師 2026-12-23 同意定稿並指示整合。
- **藥師複核**：上列 6 頁；複核者「藥局衛教助手製作者」（預設值）；日期 2026-12-23；依據為本 CR 的預覽版本；藥師原話「已複核，一起推送上架」。`needsMedicalReview` 改為 `false`，頁面修訂說明移除「待藥師複核」，醫療內容未改。
- **檢查結果**：增量建置17頁成功；17頁清冊零差異；check_site.py通過；project_change_tracker.py通過（CR=CR-2026-218）；6張Logo目視清晰無遮擋；民眾版搜尋與最近新增可見；藥師2026-12-23發布前複核6頁，needsMedicalReview改為false、清冊登記pharmacist_reviewed；基準比對 new=0、worsened=0。藥師 2026-12-23 指示上架。
