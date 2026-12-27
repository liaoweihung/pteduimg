# CR-2026-232 網域轉移至 rxaid.tw

- 範圍：網站網址由 liaoweihung.github.io/pteduimg/ 改為 rxaid.tw；不改衛教文字、圖片、內容日期與複核欄位。
- 基準檔：outputs/mgmt-before-20261227-domain.json
- data/card_content.json 未修改，舊網址在建置讀取時轉換。
- 驗證：check_site.py 通過；verify_incremental_repository.py 通過；lastmod 與頁面內容日期未變；單元測試結果與修改前相同（既有失敗未處理）。
