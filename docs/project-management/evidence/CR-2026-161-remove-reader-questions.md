# CR-2026-161: 移除「民眾常這樣問」區塊與真人提問截圖

- 範圍：移除 `supplement_drug_qa`（8 頁）與 `gastroenteritis`（5 頁）共 13 頁的「民眾常這樣問」區塊，並移除 `img/sources/supplement_drug_qa/`（7 張）與 `img/sources/gastroenteritis/`（5 張）共 12 張截圖。
- 規則更新：`docs/sop/01-new-series.md`、`docs/material/README.md` 加註新卡不放「民眾常這樣問」／真人提問截圖，截圖只留在研究資料夾。
- 基準檔：`outputs/mgmt-before-20261207-2325.json`
- 檢查結果：增量建置通過（13 頁）；`git grep` 驗證 `data/`、`cards/` 零殘留；移除 12 張截圖；5 頁 375px 手機版抽檢正常且無橫向溢位；清冊合併後 `--propose` 零差異；`check_site.py` 僅既有 `topics/acne.html` 錯誤；變更追蹤通過；基準比對 `new=0`、`worsened=0`。
