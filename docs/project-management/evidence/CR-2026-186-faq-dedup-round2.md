# CR-2026-186 evidence：33 頁正文與常見問題重複（第二批收尾）

- 範圍：33 頁（見 change-requests.csv related_ids），接續 CR-2026-185。
- 基準檔：`outputs/mgmt-before-20261217-faqdedup2.json`
- 素材來源：`AI_doc_exchange_v3/20261217_faq_dedup_round2/02_content/faq-dedup-round2-2026-12-17.patch`（基準 commit e2dc18b，只改 `data/card_content.json`），逐頁說明見同資料夾 `faq-dedup-round2-changes-2026-12-17.md`。內容已由 Claude 雲端定稿，網站作業不查核、不改寫。
- 套用方式：`git apply` 直接套用 patch，未手動修改內容。
- 待複核（★ 10 頁，依作業卡 4 改為待複核，後已於本 CR 當場複核，見下）：anal_itch_after_washing、anal_itch_mycomb_vaseline、anal_itch_when_to_seek_care、ibuprofen_sol、mebendazole_two_weeks、ped_cold_cetirizine、ped_cold_guaphen_syrup、period_pad_irritation、pinworm_family_treatment、pinworm_reinfection。
- 檢查結果（第一輪，套用 patch 後）：增量建置 33 頁通過（33 頁寫入）；`--propose --page ...` 於 `--apply-machine` 後重跑為零差異（`machine_field_proposals: []`）；`check_site.py` 通過；`project_change_tracker.py --check --range HEAD..HEAD` 通過，無「缺少管理連結」；`git diff --stat` 只有本次相關的 33 張卡片 HTML、`data/card_content.json`、`change-requests.csv`、`page-inventory.csv`、`sw.js`；頁面確認：抽查 anal_itch_after_washing、biofermin_r_02、wempty_suspension 三頁，正文刪除與 FAQ 新答案均已正確出現在 HTML；基準比對（對 `outputs/mgmt-before-20261217-faqdedup2.json`）new=0、worsened=0（85 項既有管理債與其他 CR 一致，屬歷史問題）。
- **當場複核**：2026-12-17，使用者表示「當場複核 10 頁」，依作業卡 0 第 5 步用預設值登記：複核者「藥局衛教助手製作者」、複核日期 2026-12-17、依據「本 CR 的預覽版本」。10 頁 `data/card_content.json` 的 `needsMedicalReview` 改回 `false`；`page-inventory.csv` 的 `medical_review_status` 改 `pharmacist_reviewed`、`medical_review_evidence` 改為本 evidence 檔路徑、`reviewer`/`review_date` 改為上述預設值、`reviewed_content_sha256` 取機械欄位合併後該列 `content_sha256`、`review_required` 改 `no`、`last_human_confirmed_at` 改 2026-12-17；原有舊複核的 `history_note` 一併保留。
- **複核後重新建置與第 6 步檢查**：`python -B build.py --incremental` 10 頁（0 頁 HTML 變動，因 `needsMedicalReview` 不影響渲染內容）；`--propose --page ...`（10 頁）於 `--apply-machine` 後重跑為零差異；`check_site.py` 通過；`project_change_tracker.py --check --range HEAD..HEAD` 通過，無缺少管理連結；`git diff --stat` 仍只有本次相關的 37 個檔案；基準比對（對同一基準檔）new=0、worsened=0。
