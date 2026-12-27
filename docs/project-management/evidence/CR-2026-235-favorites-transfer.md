# CR-2026-235 找回舊版收藏與首頁收藏同步

- 範圍：新增 `js/favorites-transfer.js`；`favorites.html` 加入預覽、匯入與復原保護；`index.html`、`public.html` 修改收藏前先讀最新清單。圖卡內容、圖片、日期與複核欄位不變。
- 舊網域讀取頁在 `hub` repo 的 `favorites-transfer.html`，已先發布（`6d4169c`）。
- 授權：藥師 2026-12-28 同意方案與首頁修正，並授權測試、commit、push 與上架。
- 基準：`outputs/mgmt-before-20261228-favorites.json`（以修改前的 HEAD 產生）
- 完整紀錄與測試證據：交換區 `20261228_rxaid_url_migration`
- 退場：暫定 2027-06-30 評估，須經藥師確認才移除。
- 結果：check_site.py、變更追蹤通過；合成資料瀏覽器測試 73/73；基準比對 new=0、worsened=0。實機待藥師確認。
