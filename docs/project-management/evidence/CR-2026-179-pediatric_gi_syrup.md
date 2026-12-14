# CR-2026-179 兒科腸胃藥水 FAQ 整併、乳果糖頁改標題、keywords 還原

- 範圍：pediatric_gi_syrup 三頁（lactulose_constipation、ped_diarrhea_hidrasec、wempty_suspension）FAQ 重複整併；lactulose_constipation 改標題並補杜化液仿單兒童劑量表；8 個系列共 52 頁 seo.json keywords 還原（清單見 outputs/gi-keywords/keywords_plan.json）。
- 基準檔：outputs/mgmt-before-20261214-1651.json
- 素材來源：藥師已準備好的資料修改 outputs/gi-keywords/apply_changes.py、expected.diff、keyword-restore-review.md（2026-12-14），網站作業未改寫內容。
- 檢查結果：apply_changes.py「Result matches reviewed version.」；增量建置 48 頁 HTML 改寫；三頁 FAQ 各一區塊且 FAQPage 與頁面一致；乳果糖頁新標題各處一致、兒童劑量表出現、keywords 無胃利空／Domperidone；52 頁清冊合併零差異，7 頁既有複核（ped_cold_*）指紋未變；check_site.py 通過；變更追蹤通過；基準比對 new=0、worsened=0（outputs/mgmt-after.json）。
