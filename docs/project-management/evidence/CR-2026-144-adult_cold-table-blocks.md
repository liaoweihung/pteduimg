# CR-2026-144 evidence
- 範圍：修改 `build.py`（新增通用 `table` 渲染與 `.table-wrap` 不換行橫向捲動樣式），並更新 `adult_cold_01`～`06`、`adult_cold_brands_01`～`08` 共 14 頁之 `data/card_content.json`（改用 `table` 與 `blocks`）。
- 基準：`outputs/mgmt-before-20261202-1205.json`。
- 藥師同意：2026-12-02 藥師同意修改 `build.py` 並指定手機版表格不換行、需橫向閱讀就橫向捲動。
- 檢查：全站建置 538 頁通過（0 failures）；清冊合併後 `--propose` 零差異；`check_site.py` 僅既有 `topics/acne.html` 錯誤；變更追蹤通過；基準比對 `new=0`、`worsened=0`。
