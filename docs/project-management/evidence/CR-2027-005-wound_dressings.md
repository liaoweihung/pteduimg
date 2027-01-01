# CR-2027-005　人工皮頁啟用參考問題並重新分工

- **範圍**：`hydrocolloid_how_to_use` 啟用 `interactiveFaq` 7 題，底部 `faq` 由 10 題減為 3 題，正文去重；`hydrocolloid_apply_steps`、`hydrocolloid_change_steps` 各加一個站內連結。未改圖、網址、seoTitle，未改程式。主頁與換法頁 description 於覆核後修正。
- **基準檔**：`outputs/mgmt-before-20270101-1728.json`
- **素材來源**：沿用 2026-12-17 定稿（CR-2026-191）重新編排；分析、逐題對照、來源與待審項目見 `AI_doc_exchange_v3/20270101_hydrocolloid_interactive`。
- **覆核後修正（2027-01-01）**：依 `04_review/CR-2027-005_review.md` 與藥師決議修正 R01～R04；異味警訊採食藥署原則（M01），換法頁警訊同步。B 版情境工具停止開發，未整合。逐字對照見 `01_analysis/review_fixes.md`。
- **醫療複核**：`needsMedicalReview=true`，第二 AI 已覆核；藥師 2027-01-01 驗收採用 A 版，尚未登記醫療複核。
- **發布**：藥師 2027-01-01 授權發布，與本 CR 同一提交。
- **檢查結果（修正後重跑）**：增量建置成功；清冊重比對零差異；`check_site.py`、`project_change_tracker.py`、互動 FAQ 單元與 Chrome 測試通過；基準比對 new=0、worsened=0（19 提醒）。
