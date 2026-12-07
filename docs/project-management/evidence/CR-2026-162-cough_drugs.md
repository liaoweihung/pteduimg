# CR-2026-162: cough_drugs（咳嗽藥品介紹（成人））

- 範圍：新增藥師版系列 cough_drugs（6 頁：ctein_acetylcysteine、
yukakusan_cough、chuanbei_pipa_gao、peace_tablets_adult、rown_mixture、strepsils_dry_cough）。
- 連帶變更的既有頁：dult_cold_brands、dult_cold、pediatric_cold_syrup（互設 
elated_series）；反向連結頁 dult_cold_brands_06、sore_throat_otc_choice、ped_cold_peace_syrup。
- 基準檔：outputs/mgmt-before-20261208-0140.json
- 素材來源：藥師 2026-12-07 定稿 cough_series_a_drug_cards_20261207/03_網頁文字與SEO.md 與 images/*.png（6 張）；只用這 6 張 png。
- 檢查結果：增量建置通過（41 頁）；6 張 Logo 為黑色、右下角未見蓋字（待藥師目視）；375px 手機版 9 頁無橫向捲動，表格、FAQ、仿單、同系列翻頁正常；清冊合併後 `--propose` 零差異；`check_site.py` 僅既有 `topics/acne.html` 錯誤；變更追蹤通過；基準比對 `new=0`、`worsened=0`。`ped_cold_peace_syrup` 原已複核，因新增連結改為待複核（作業卡 4）。
- 複核：6 新頁（cough_drugs）；複核者藥局衛教助手製作者；2026-12-08；依據本 CR 的預覽版本；藥師原話「複核 完成」。ped_cold_peace_syrup、adult_cold_brands_06、sore_throat_otc_choice 未登記複核。
