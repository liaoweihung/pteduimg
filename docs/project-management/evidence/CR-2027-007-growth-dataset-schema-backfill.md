# CR-2027-007　補登兒童生長曲線頁 Dataset 結構化資料修正

- **性質**：事後補登，對應已推送並部署的提交 `308a1358406cbfdf08e56dcfb10bb2b89a5647eb`；本次不改網站檔案。
- **原因**：該提交推送後，GitHub「Verify project management links」失敗：計算器頁不需 CR，但建置連帶更新的 `sw.js` 需要管理連結。
- **範圍**：`growth-calculator.html` 的 JSON-LD `isBasedOn` 中，「兒童生長曲線摺頁之圖表原始數據」由 `Dataset` 改為 `CreativeWork`；`sw.js` 只有 `CACHE_NAME` 由建置更新。name、publisher、國健署網址保留，未新增授權條款，計算公式、資料與 UI 未改。
- **依據**：藥師 2027-01-01 要求修正、commit 並 push；同日同意補登管理紀錄。
- **基準檔**：`outputs/mgmt-before-cr2027007.json`
- **檢查結果**：全站 831 個 HTML、1,113 段 JSON-LD 解析無誤，Dataset 為 0；`check_site.py` 與封裝檢查通過；正式站頁面與提交內容一致。補登後該提交的 `project_change_tracker.py --check` 通過；基準比對 `new=0、worsened=0`。
- **未確認**：Google Search Console 尚待重新檢索與驗證。
