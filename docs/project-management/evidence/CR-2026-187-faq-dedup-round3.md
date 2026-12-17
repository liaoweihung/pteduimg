# CR-2026-187 evidence：4 頁正文與常見問題重複（第三輪收尾）

- 範圍：4 頁（見 change-requests.csv related_ids），接續 CR-2026-185／186。
- 基準檔：`outputs/mgmt-before-20261217-faqdedup3.json`
- 素材來源：`AI_doc_exchange_v3/20261217_faq_dedup_round2/02_content/faq-dedup-round3-2026-12-17.patch`（基準 commit fdc9d50，只改 `data/card_content.json`），逐頁說明見同資料夾 `BRIEF.md`「第三輪收尾」。內容已由 Claude 雲端定稿，網站作業不查核、不改寫。
- 套用方式：`git apply` 直接套用 patch，未手動修改內容。
- 內容：kascoal_tablets 刪正文 4 段，相關資訊併入 FAQ；pinworm_tape_morning 刪正文「蟯蟲檢查一定要早上做嗎？」併入同題 FAQ；anal_itch_when_to_seek_care 刪正文「屁股癢要看哪一科？」併入同題 FAQ；ped_cold_peace_syrup 正文補回第二批漏補的「流鼻水」。
- 待複核（★ 2 頁，依作業卡 4 改為待複核）：pinworm_tape_morning、anal_itch_when_to_seek_care。`data/card_content.json` 的 `needsMedicalReview` 改為 `true`；`page-inventory.csv` 的 `medical_review_status` 改 `pending_pharmacist`、`review_required` 改 `yes`、`review_reason` 填「內容已修改，待藥師重新複核」，原有 `reviewer`/`review_date`/`reviewed_content_sha256`/`medical_review_evidence` 保留不刪，`history_note` 補一句「2026-12-17 前的版本曾由藥局衛教助手製作者於 2026-12-17複核」。醫療日期不動。
- 檢查結果：`python -B build.py --incremental kascoal_tablets pinworm_tape_morning anal_itch_when_to_seek_care ped_cold_peace_syrup` 通過（4 頁寫入）；`--propose --page ...` 於 `--apply-machine` 後重跑為零差異（`machine_field_proposals: []`，`manual_fields_verified_unchanged: true`）；`check_site.py` 通過；`project_change_tracker.py --check --range HEAD..HEAD` 通過，無「缺少管理連結」；`git diff --stat` 只有本次相關的 8 個檔案（4 張卡片 HTML、`data/card_content.json`、`change-requests.csv`、`page-inventory.csv`、`sw.js`）；頁面確認：pinworm_tape_morning、anal_itch_when_to_seek_care 的正文段落已刪除且併入對應 FAQ，kascoal_tablets 僅保留「日常減氣習慣」一段，ped_cold_peace_syrup 正文已補回「流鼻水」；基準比對（對 `outputs/mgmt-before-20261217-faqdedup3.json`）new=0、worsened=0（85 項既有管理債與其他 CR 一致，屬歷史問題）。
