# CR-2026-175 證據紀錄

- 範圍：新增圖卡系列 `colonoscopy_prep`「大腸鏡前清腸與檢查準備」（10 張）
- 基準檔：`outputs/mgmt-before-20261213-0220.json`
- 素材來源：圖片 `AI_doc_exchange_v2/colonoscopy_prep_search_research_20261211/images_drafts_20261213/final_1080x1440/*.png`（10 張，1080×1440，無 Logo）；文字 `AI_doc_exchange_v2/colonoscopy_prep_search_research_20261211/plan/colonoscopy-prep-web-text-2026-12-13.md`（藥師定稿，2026-12-13）。
- 連帶變更的既有頁（不列入 CR `related_ids`，於清冊合併處理）：
  - `related_series` 雙向互連系列：`constipation_medicines`、`hemorrhoids`、`stomach_pain_reflux`、`Hpylori_exam`、`supplement_drug_qa`
  - 反向 `related_links` 既有頁：`laxative_osmotic`、`laxative_stimulant`、`laxative_saline`、`bp_meds_anticoagulant_label`、`hemorrhoids_bleeding`、`hemorrhoids_cancer_worry`、`h_pylori_test_before`、`stomach_endoscopy_when`
- 檢查結果：增量建置 44 頁通過；44 頁清冊合併後 `--propose` 零差異；`check_site.py` 全站通過（624 圖雜湊、516 高信心文字頁通過）；`project_change_tracker.py --check --range HEAD..HEAD` 通過；基準比對 `new=0, worsened=0, resolved=36`。10 頁 HTML、10 張 WebP 黑色 Logo（目視無遮擋）、卡 4 食藥署仿單 11 項、雙向站內連結與 `recent-changes.json` 均驗證通過。
- 當場複核：10 頁新卡（`colonoscopy_prep_timeline`、`colonoscopy_low_residue_diet`、`colonoscopy_food_traffic_light`、`colonoscopy_bowel_prep_meds`、`colonoscopy_prep_troubleshoot`、`colonoscopy_sedation_guide`、`colonoscopy_stop_meds`、`colonoscopy_period_hemorrhoids`、`colonoscopy_fobt_positive`、`colonoscopy_post_polypectomy`）由「藥局衛教助手製作者」於 `2026-12-13` 複核（依據：本 CR 的預覽版本；藥師原話：「複核完成　可以ｃｏｍｍｉｔ／ｐｕｓｈ」）。
