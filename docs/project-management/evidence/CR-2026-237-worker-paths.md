# CR-2026-237 子專案正式網址路徑（Cloudflare Worker 準備）

- 範圍：`sw.js` 不再回應或儲存 `/ped_abx/`、`/note/`；新增兩個路徑的備援頁；保存 Worker 原始碼、部署與回復文件；更新 Hub 維護規範。圖卡內容、圖片、日期與複核欄位不變。
- 不含：`hub/index.html` 的入口連結、Worker 部署、`ped_abx` 與 `note` repo，另行發布。
- 授權：藥師 2026-12-28 同意架構與 `sw.js` 修改，並授權本次 commit 與 push。
- 基準：`outputs/mgmt-before-20261228-worker.json`（登記 CR 前產生，當時已有本次網站修改；既有 70 項與先前紀錄相同）
- 完整紀錄與測試證據：交換區 `20261228_rxaid_url_migration`
- 已知問題：`test_card_side_pages_only_use_listed_shared_assets` 在修改前就失敗，本次未處理。
- 結果：check_site.py、變更追蹤、圖卡快取測試、Worker 單元測試 7/7 通過；雙網域瀏覽器測試 77/77、升級與反向驗證 14/14；基準比對 new=0、worsened=0。
