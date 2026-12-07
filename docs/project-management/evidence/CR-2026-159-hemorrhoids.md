# CR-2026-159 證據紀錄：hemorrhoids（痔瘡怎麼辦？）

- 範圍：`series:hemorrhoids`，新頁 `hemorrhoids_what_to_do`、`hemorrhoids_bleeding`、`hemorrhoids_cancer_worry`、`hemorrhoids_medicines`、`hemorrhoids_ointment_how_to`、`hemorrhoids_suppository_how_to`
- 基準檔：`outputs/mgmt-before-20261207-1058.json`
- 素材來源：`AI_doc_exchange_v2\hemorrhoid_search_research_20261206\`（`hemorrhoid-web-text-2026-12-07.md` 2026-12-07 版 + `06_generated_cards\` 6 張 PNG，藥師定稿）
- 連帶變更的既有系列／頁：`hemorr_sitbath`（互設 `related_series`）；`hemorr_sitbath_1`、`hemorr_sitbath_2`（互設 `related_links`）
- 待補充項目：`hem_oint_1~6`、`diosmin_use`、`mpff_use`、`rec_1~8` 目前均無 `data/card_content.json` 逐頁文字紀錄，依作業卡 4 規定停下回報，不自行補寫。
- 檢查結果：增量建置通過（6 新頁＋2 既有頁）；6 張 Logo 黑色清楚未蓋字；手機版 375px 檢查 `hemorrhoids_what_to_do`、`hemorrhoids_medicines`、`public.html` 無水平溢位；清冊 `--propose` 零差異；`check_site.py` 僅既有 `topics/acne.html` 錯誤；變更追蹤通過；基準比對 `new=0`、`worsened=0`
