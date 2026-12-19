# CR-2026-197 evidence

- 範圍：calcium_carbonate_antacid、shin_biofermin_s、magnesium_oxide_constipation 三頁 `references` 格式修正（延續 CR-2026-196 掃描發現）
- 基準檔：outputs/mgmt-before-20261220-refs-format.json
- 素材來源：未新增文字內容，僅修正既有連結格式
  - 三頁 `references` 的 title 原本結尾都多一個未配對反引號（例如「...— `」或「...：`」），一律移除該反引號，文字其餘內容不變。
  - 其中食藥署仿單平台（mcp.fda.gov.tw）的連結，url 改為許可證字號 URL 編碼版本（編碼方式沿用既有紀錄的對照表，例如「衛署藥製字第033579號」→ `%E8%A1%9B%E7%BD%B2%E8%97%A5%E8%A3%BD%E5%AD%97%E7%AC%AC033579%E8%99%9F`）；非食藥署的外部連結（臺大醫院、NIH、NHS 等）本次不動。
- 檢查結果：
  - 增量建置 `python -B build.py --incremental calcium_carbonate_antacid shin_biofermin_s magnesium_oxide_constipation` 通過。
  - 清冊合併：`--propose`／`--apply-machine`／再次 `--propose` 皆針對三頁，最終零差異。
  - `scripts/check_site.py` 通過（Site check passed）。
  - `scripts/project_change_tracker.py --check --range HEAD..HEAD`：未提交網站檔案皆連結 CR-2026-197，無缺少管理連結。
  - `git diff --stat`：僅 cards/calcium_carbonate_antacid.html、cards/shin_biofermin_s.html、cards/magnesium_oxide_constipation.html、data/card_content.json、docs/project-management/change-requests.csv、docs/project-management/page-inventory.csv、sw.js，無不明改動。
  - 瀏覽器本機預覽（http://127.0.0.1:8765）逐頁確認：三頁「資料來源」區塊共 20 條連結皆為單行可點連結，文字無殘留反引號；食藥署連結 href 皆為正確 URL 編碼。
  - 基準比對：`new=0, worsened=0`。
