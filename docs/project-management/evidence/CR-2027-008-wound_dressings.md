# CR-2027-008　人工皮主頁改為使用指南版面

- **範圍**：`hydrocolloid_how_to_use` 版面與文字重整。新增選用欄位 `layout: "guide"`、`article.highlights`、`sections[].tone`、`sections[].anchors`（`data/card_content.json`），程式改 `build.py`、`scripts/card_text_check.py`、`scripts/check_site.py`，測試 `tests/test_guide_layout.py`。藥師 2027-01-01 授權修改資料來源與建置模板。未改圖、網址、標題、seoTitle、description。
- **基準檔**：`outputs/mgmt-before-guide.json`（起點 `308a1358`）
- **素材來源**：CR-2027-005 覆核後定稿重新編排，沒有新增醫療建議；新舊對照見 `AI_doc_exchange_v3/20270101_hydrocolloid_interactive/01_analysis/guide_layout_report.md`。
- **醫療複核**：`needsMedicalReview=true`，維持待藥師複核。
- **影響範圍**：內容未改時完整建置 768 頁，HTML 零差異；改內容後只有本頁 HTML 變動。
- **檢查結果**：91 項單元測試、互動 FAQ Chrome 測試、320～1280 px 版面測試通過；規則指紋與清冊已更新（人工欄位不變）；`check_site.py`、`project_change_tracker.py` 通過；基準比對 new=0、worsened=0。
- **發布**：藥師 2027-01-02 驗收並授權發布，與本 CR 同一提交。
