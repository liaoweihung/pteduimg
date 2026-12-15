# CR-2026-184：既有腸胃等 40 頁補齊 FAQ、SEO/關鍵字與雙向站內互聯
- 範圍：sub_06（8 組 15 頁增補 FAQ/SEO/仿單）∪ 31 頁反向 `related_links` 補齊（共 40 頁，連帶更新 `hemorrhoids` 標籤）
- 基準檔：`outputs/mgmt-before-20261215-1115.json`（BASELINE OK）
- 素材來源：`sub_06_existing_faq/02_content/faq_additions.md`（2026-12-14 定稿）與 `web_seo_aeo_bundle.json`（2026-12-15）
- 藥師決議：選項 B——含原已複核之 `bloating_what_to_do`、`colonoscopy_bowel_prep_meds` 一併改為待重核並更新 `related_links`
- 檢查結果：增量建置與全站檢核全數通過（`ppi_long_term_stop` 原有仿單字詞「治癒」WARN 保留未刪）；`--propose` 零差異；`check_site.py` 與 `project_change_tracker.py` 通過；基準比對 `new=0, worsened=0`。
