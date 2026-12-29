# CR-2026-253 證據紀錄：牙痛怎麼辦系列（`toothache`，6 張新卡）

- **範圍**：新增 `toothache_before_dentist`、`toothache_painkillers`、`toothache_drops_powder`、`gum_swelling_medicine`、`toothache_facial_swelling`、`pain_after_filling_root_canal`。連帶變更既有頁（各加 1 個推薦閱讀，內文與日期未動）：`ibuprofen_painkiller_guide`、`headache_otc_paracetamol_vs_ibuprofen`、`tooth_extraction_pain_meds`、`tooth_extraction_antibiotics`、`oral_hygiene_03`、`pregnancy_minor_fever_pain`。
- **基準檔名**：`outputs/mgmt-before-20261230-toothache.json`
- **素材來源**：`AI_doc_exchange_v3/20261229_toothache/`：圖片 `03_media/cards/`（6 張 1080×1440 PNG）；文字 `02_content/web_text_v2.md`；SEO、FAQ 分配與互連 `02_content/seo_aeo_links_v1.json`。2026-12-30 藥師確認圖片不修，並指示「開始整合　整合好之後　直接上架」。
- **醫療複核**：藥師未表示已複核，6 頁維持待藥師複核。
- **檢查結果**：增量建置12頁成功；12頁清冊零差異；check_site.py通過；project_change_tracker.py通過（CR=CR-2026-253）；基準比對 new=0、worsened=0；定稿文字逐行比對 6 頁零缺漏；6 張 Logo 目視清楚、未遮擋；手機寬度預覽、翻頁與首頁入口正常
