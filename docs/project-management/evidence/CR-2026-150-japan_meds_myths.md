# CR-2026-150 evidence
- 範圍：新增系列 `japan_meds_myths`「日本藥比較有效嗎？」5 頁：japan_meds_more_effective、japan_cold_medicine_dihydrocodeine、eve_vs_taiwan_ibuprofen、alinamin_taiwan_vs_japan、japan_meds_before_taking（民眾版、topics travel_medication、showFooter）。
- 基準：`outputs/mgmt-before-20261204-1130.json`（與 CR-2026-151 同一次開工）。
- 圖片：`D:\Downloads\` 5 張 PNG（1086×1448，不含 Logo；檔名對應見素材文件開頭表），加黑色正式 Logo 轉 WebP。
- 文字：`AI_doc_exchange_v2/supplement_med_search_research_20261203/Topic/日本藥比較有效_網頁文字SEO與ClaudeCode提示詞_2026-12-04.md`（2026-12-04 版），醫療內容逐字填入；藥師 2026-12-04 確認圖卡可用。revisionCredit 依藥師指示先留空待填。
- 素材寫 `travel_meds`，藥師 2026-12-04 確認即既有系列 `travel_medication`（出國帶藥）。
- 系列 order 28.5 與 tags 素材未指定，由網站作業暫定，待藥師確認。
- 連帶變更的既有系列：adult_cold、japan_otc_drug_classification、travel_medication 互設 related_series（travel_medication 依作業卡 5 一併開啟 showFooter）；既有頁推薦閱讀見 CR-2026-151。新頁待藥師複核。
- Logo：卡 2 蓋到「去看醫師」的「師」、卡 3 蓋到「效果比較好」的「比較」（素材在 Logo 區放了文字），卡 4 壓到硬幣插圖邊緣；藥師 2026-12-04 選擇「全部接受現狀」。
- 檢查（2026-12-04）：增量建置通過（23 頁）；手機版 375px 檢查翻頁、文字版重點、FAQ、仿單、推薦閱讀與相關系列正常；清冊新增 5 列、合併後提議零差異；check_site.py 僅既有 topics/acne.html 錯誤；變更追蹤通過；基準比對 new=0、worsened=0。
