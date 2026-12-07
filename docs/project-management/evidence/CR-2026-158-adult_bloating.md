# CR-2026-158 證據紀錄：adult_bloating（脹氣怎麼辦？）

- 範圍：`series:adult_bloating`，新頁 `bloating_what_to_do`、`bloating_medicines`、`bloating_food`、`bloating_from_medicines`、`ohta_isan`
- 基準檔：`outputs/mgmt-before-20261207-1038.json`
- 素材來源：`AI_doc_exchange_v2\bloating_adult_search_research_20261206\`（`web_text.md` 2026-12-07 版 + `images\` 5 張 PNG，藥師定稿）
- 連帶變更的既有系列／頁：`stomach_medicine`、`probiotic_powder`、`constipation_medicines`、`diarrhea_care`、`japan_meds_myths`（互設 `related_series`）；`stomach_medicine_antacid`、`stomach_medicine_guide`、`stomach_meds_probiotic`、`biofermin_r_02`、`laxative_osmotic`、`diarrhea_drugs_5`、`japan_meds_more_effective`、`diarrhea_care_2`（互設 `related_links`）
- 當場複核：2026-12-07 藥師（「藥局衛教助手製作者」）依本 CR 預覽版本複核 `bloating_what_to_do`、`bloating_medicines`、`bloating_food`、`bloating_from_medicines`、`ohta_isan`、`stomach_meds_probiotic`（原話：「複核完成 可以commmit/push」）
- 檢查結果：增量建置通過（35 頁，複核後重跑 6 頁）；5 張 Logo 黑色清楚未蓋字；手機版 375px 確認正常；清冊 `--propose` 零差異；`check_site.py` 僅既有 `topics/acne.html` 錯誤；變更追蹤通過；基準比對 `new=0`、`worsened=0`
