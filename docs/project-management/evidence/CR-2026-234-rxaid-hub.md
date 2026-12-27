# CR-2026-234 Hub 移至 rxaid.tw/hub/

- 範圍：新增 `hub/` 三頁；全站頁尾、工具返回與回饋連結改指 `hub/`；根目錄 `feedback.html` 改為轉址；案例頁移除「GitHub 原文」並更新 2 個連結；移除 `output/brand-header-preview/`。圖卡內容、圖片、日期與複核欄位不變。
- 授權：藥師 2026-12-28 同意 D1～D5，授權整合，不含上架。
- 基準：`outputs/mgmt-before-20261228-rxaid-hub.json`
- 舊預覽回復：`git checkout 7317099a -- output/brand-header-preview`
- 完整紀錄與測試證據：交換區 `20261228_rxaid_url_migration`
- 規則指紋：`rules-v2.json` 只更新 footer、global 並記入 integration_history；740 頁清冊只變動 source_sha256、rules_sha256、checked_at
- 結果：check_site.py、變更追蹤、增量回歸通過；雙網域瀏覽器測試 84/84；單元測試與修改前相同（既有 2 項失敗）；基準比對 new=0、worsened=0。Codex 獨立技術驗收通過。藥師 2026-12-28 授權上架
