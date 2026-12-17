# CR-2026-190 evidence

- 範圍：antiphen、ped_cold_peace_syrup、adult_cold_brands_03 三頁 FAQ／SEO 補強
- 基準檔：outputs/mgmt-before-20261217-2014.json
- 素材來源：AI_doc_exchange_v3/20261217_existing_cards_muse_faq/02_content/topic01_cold_syrup_faq_seo.md（藥師授權整合，R01～R06 全部照定稿寫法，伏冒備選2題不加）
- 仿單核對：2026-12-17 以 tfda_lookup.py fetch 重新抓取衛署藥製字第040164號、衛署藥製字第027144號、衛署藥輸字第023935號全文（01_research/tfda_inserts/），逐項核對劑量、間隔、禁忌、警語，與定稿一致，無不一致需停工。
- 當場複核（2026-12-17）：藥師看過本機預覽（http://127.0.0.1:8765/cards/antiphen.html、.../ped_cold_peace_syrup.html、.../adult_cold_brands_03.html）後原話表示「三頁都沒問題，已複核」。依作業卡 0 第 5 步登記：複核者「藥局衛教助手製作者」、複核日期 2026-12-17、依據「本 CR 的預覽版本」；三頁 `data/card_content.json` 的 `needsMedicalReview` 改為 `false`；`page-inventory.csv` 的 `medical_review_status`＝`pharmacist_reviewed`、`medical_review_evidence`＝本檔、`reviewer`／`review_date`如上、`review_required`＝`no`、`last_human_confirmed_at`＝2026-12-17、`reviewed_content_sha256`＝清冊合併後各頁的 `content_sha256`。
- 建置與檢查：`python -B build.py --incremental antiphen ped_cold_peace_syrup adult_cold_brands_03`（含複核後重建）成功；`check_site.py` 通過；3 頁清冊 `--propose` 合併後零差異；`project_change_tracker.py --check --range HEAD..HEAD` 確認未提交網站檔案皆連結 CR-2026-190；基準比對 new=30（全為 33 頁同系列導覽文字變動造成之 `source_sha256` 機械指紋落差，無實質新增錯誤）、worsened=0、resolved=12。
