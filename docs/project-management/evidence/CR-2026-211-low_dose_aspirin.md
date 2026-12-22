# CR-2026-211 低劑量阿斯匹靈：刪除「產品與仿單」內部查詢說明

- 範圍：`low_dose_aspirin_bokey_espin` 1 頁，刪除「產品與仿單」段落開頭 1 句內部查詢紀錄（本機資料庫檔名、查詢與比對日期）；品名、劑型規格、許可證字號表格保留。
- 依據：藥師 2026-12-22 指示「『產品與仿單』一節有內部資料庫的搜尋相關資料」，並再次確認「刪除」。
- 基準檔：`outputs/mgmt-before-20261222-1808.json`
- 醫療內容未改，`updatedAt`、`sourceCheckedAt` 不動；`needsMedicalReview` 維持 true。
- 建置腳本：首次增量建置失敗，原因是 `scripts/incremental_build.py` 暫存清單缺 `favorites.html`（83952436 漏補）；藥師 2026-12-22 同意「補上這一行並完整建置」，已補並完整建置。
- 檢查結果：完整建置成功（僅本頁與 `sw.js` 變動）；1 頁清冊零差異；`check_site.py`、`project_change_tracker.py` 通過；基準比對 new=0、worsened=0
