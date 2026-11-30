# CR-2026-131：兒科腸胃藥水系列新增「痢克停液（Lecotin Solution）」

- 範圍：既有系列 `pediatric_gi_syrup` 尾端追加 `lecotin_solution`；連帶變更既有頁 `diarrhea_drugs_5`（新增推薦閱讀反向連結）；同步更新 `data/label_links.json` 與兒科藥水計算器 `data/ped-dose.json`。
- 基準檔：`outputs/mgmt-before-20261130-1222.json`
- 素材來源：藥師於 2026-11-30 提供定稿圖卡（轉檔加 Logo 為 `img/lecotin_solution.webp`）並核對確認網頁文字、FAQ、站內互連與計算器方案 A（依據食藥署原廠仿單 `CTRA-033 20150716`、衛署藥製字第043661號，及美國 FDA／IDSA 2017 指引）。
- 驗證結果：增量建置 7 頁通過；`img/lecotin_solution.webp` 右下角黑色 Logo 清楚未蓋字；清冊合併後 `--propose` 零差異；`check_site.py` 本次無新增錯誤（僅既有 `topics/acne.html`）；`project_change_tracker.py --check --range HEAD..HEAD` 通過（CR-2026-131）；基準比對 `new=0`、`worsened=0`、`resolved=12`。
