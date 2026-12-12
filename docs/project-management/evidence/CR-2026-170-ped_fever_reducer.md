# CR-2026-170：兒科退燒藥 2 頁 AI 搜尋差異化切角

- 範圍：`ped_fever_reducer` 系列 2 頁（`antiphen`、`ibuprofen_sol`）修改 `seoTitle` 與 `metaDescription`（突出藥師衛教圖卡、線上體重劑量計算機與高風險核對點；不改醫療事實與日期）。
- 基準檔：`outputs/mgmt-before-20261212-0945.json`
- 素材來源：依 2026-12-12 Search Console `scope=generativeAi` 數據提案，經藥師於 2026-12-12 確認定稿。
- 當場複核：複核頁 `antiphen`、`ibuprofen_sol`；複核者「藥局衛教助手製作者」；日期 `2026-12-12`；依據為本 CR 的定稿版本；藥師原話：「已復核」。
- 檢查結果：增量建置通過；清冊 5 頁合併與複核登記後 `--propose` 零差異；`check_site.py` 無新增錯誤（僅既有 `acne`／`topics/acne.html`）；變更追蹤通過；基準比對 `new=0`、`worsened=0`、`resolved=11`。
