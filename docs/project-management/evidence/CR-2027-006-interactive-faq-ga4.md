# CR-2027-006　參考問題開關加入低風險 GA4 首次展開事件

- **範圍**：修改 `build.py`（`INTERACTIVE_FAQ_SCRIPT`）與 `tests/test_interactive_faq.py`，僅在訪客手動展開任一參考問題時，透過 `shouldTrackAnalytics()` 每頁載入最多送一次 `gtag('event', 'interactive_faq_open', { card_title })`；不傳送題目 ID、問題文字或網址錨點。
- **受影響圖卡頁**：已啟用 `interactiveFaq` 之 `hydrocolloid_how_to_use`、`lipid_livalo_pitavastatin`（共 2 頁）。
- **基準檔**：`outputs/mgmt-before-20270101-2312.json`
- **檢查結果**：全站建置 768 頁僅 `cards/hydrocolloid_how_to_use.html` 與 `cards/lipid_livalo_pitavastatin.html` 2 頁異動；`unittest discover` 86 項通過、`tests/verify_interactive_faq.py` 通過；`rules-v2.json` 與 `page-inventory.csv` 規則指紋已更新（保留歷史與所有人工欄位）；`check_site.py` 與 `project_change_tracker.py` 通過；基準比對 `new=0、worsened=0`（0 錯誤、19 提醒）。
