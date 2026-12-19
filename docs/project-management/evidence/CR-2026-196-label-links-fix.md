# CR-2026-196 evidence

- 範圍：ningshih_tablets（資料來源連結格式修正）、mebendazole_two_weeks（補仿單連結）
- 基準檔：outputs/mgmt-before-20261219-label-links.json
- 素材來源：未新增文字內容，僅修正既有連結格式與補仿單連結
  - ningshih_tablets：`data/card_content.json` 的 `references` 原為 `{"title": "官方連結：`", "url": "https://mcp.fda.gov.tw/im_detail_1/衛署藥製字第005051號"}`（反引號殘留、網址未編碼），改為 `{"title": "食藥署藥品仿單：寧適錠（衛署藥製字第005051號）", "url": "https://mcp.fda.gov.tw/im_detail_1/%E8%A1%9B%E7%BD%B2%E8%97%A5%E8%A3%BD%E5%AD%97%E7%AC%AC005051%E8%99%9F"}`；`資料查核：2026-12-14` 不動。
  - mebendazole_two_weeks：`data/label_links.json` 新增 `img/mebendazole_two_weeks.webp` 鍵，許可證字號取自該頁 `data/card_content.json` 既有 `references`（已於 2026-12-14 查核）：中美康淨驅蟲錠（衛署藥製字第018414號）、歐業蟲必克錠（衛署藥製字第018062號）；未另行上網查證或猜測字號。
- 檢查結果：
  - 增量建置 `python -B build.py --incremental ningshih_tablets mebendazole_two_weeks` 通過，寫入 cards/ningshih_tablets.html、cards/mebendazole_two_weeks.html、sw.js。
  - 清冊合併：`--propose`／`--apply-machine`／再次 `--propose` 皆針對兩頁，最終零差異。
  - `scripts/check_site.py` 通過（Site check passed）。
  - `scripts/project_change_tracker.py --check --range HEAD..HEAD`：未提交網站檔案皆連結 CR-2026-196，無缺少管理連結。
  - `git diff --stat`：僅 cards/ningshih_tablets.html、cards/mebendazole_two_weeks.html、data/card_content.json、data/label_links.json、docs/project-management/change-requests.csv、docs/project-management/page-inventory.csv、sw.js，無不明改動。
  - 瀏覽器本機預覽（http://127.0.0.1:8765）確認：ningshih_tablets「資料來源」區塊呈現單一可點連結「食藥署藥品仿單：寧適錠（衛署藥製字第005051號）」，href 已正確 URL 編碼；mebendazole_two_weeks 新增「食藥署藥品仿單」區塊，兩個產品連結皆可點，href 正確。
  - 基準比對：`new=0, worsened=0`（resolved=2，皆為本次修正的機械欄位漂移）。

## 另查：其他頁同樣壞格式（本次未修改，僅列出）

掃描 `data/card_content.json` 全部 `references`，找到連結文字結尾多一個未配對反引號（與本次 ningshih_tablets 同一種壞格式）的頁面：

- `calcium_carbonate_antacid`（9 條參考連結全部結尾多「— `」，其中 7 條食藥署連結網址也未 URL 編碼）
- `shin_biofermin_s`（3 條參考連結結尾多「：`」）
- `magnesium_oxide_constipation`（6 條參考連結全部結尾多「— `」，其中 3 條食藥署連結網址也未 URL 編碼）

另外還有數十頁的「資料來源」網址內含未編碼中文字元（多為非食藥署的外部連結，例如 NHS、NIH、臺大醫院 PDF 檔名），瀏覽器通常會自動編碼仍可點擊，和本次修的「斷鏈」性質不同，先不列入上述壞格式清單，必要時可另行確認是否要統一編碼。
