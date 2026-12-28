# CR-2026-240 Hub 入口改用正式網址

- 範圍：`hub/index.html` 的兒科口服、針劑計算器與自學資料連結及圖示，由 GitHub 網址改為 `../ped_abx/`、`../note/`。文字、版面、圖卡、日期與複核欄位不變。
- 授權：藥師 2026-12-28 同意，條件為子專案正式站檢查通過後才發布。
- 前置：CR-2026-237、Cloudflare Worker、`ped_abx` `9c1028c`、`note` `bcfc5a6` 已上線；正式站線上設定檢查 37/37、瀏覽器檢查 53/53。
- 基準：`outputs/mgmt-before-20261228-hub.json`
- 完整紀錄：交換區 `20261228_rxaid_url_migration`
- 結果：check_site.py、變更追蹤、圖卡快取測試通過；基準比對 new=0、worsened=0。
