# CR-2026-185：49 頁正文與常見問題重複，刪正文保留 FAQ

- 範圍：49 頁 `data/card_content.json` 刪除與 FAQ 重複的正文段落，正文有、FAQ 沒寫的句子（16 題）搬入該題 FAQ 答案末尾；原文搬移，無新增醫療內容，醫療日期不動。17 頁原已複核頁依作業卡 4 改為待複核。
- 基準檔：`outputs/mgmt-before-20261217-faqdedup.json`
- 素材來源：藥師 2026-12-17 決定「正文和常見問題重複時，刪正文、保留常見問題」；由 Claude 於雲端掃描、修改並試跑建置與 check_site.py（通過），交付 `faq-dedup-2026-12-17.patch`（基準 commit feead80）與逐頁修改清單 `faq-dedup-changes-2026-12-17.md`；內容已定稿，本地只套用 patch，不查核、不改寫。
- 詳細逐頁清單見交付資料夾 `faq-dedup-changes-2026-12-17.md`（49 頁、刪 89 段、16 題補句、17 頁 ★ 已複核頁清單）。

檢查結果：增量建置 49 頁通過（sw.js 版本同步更新）；清冊 `--apply-machine` 限頁合併後 `--propose` 零差異；`check_site.py` 通過；`project_change_tracker.py --check --range HEAD..HEAD` 通過（無缺少管理連結）；`git diff --stat` 僅本次 49 頁 HTML、`data/card_content.json`、`change-requests.csv`、`page-inventory.csv`、`sw.js`；基準比對 `outputs/mgmt-after.json` new=0、worsened=0。
17 頁 ★ 原已複核頁：先將 `data/card_content.json` 的 `needsMedicalReview` 改為 `true`（原本都沒有 `reviewStatus` 可移除）；`page-inventory.csv` 的 `medical_review_status` 改為 `pending_pharmacist`、`review_required` 改為 `yes`、`review_reason` 填「內容已修改，待藥師重新複核」，`reviewer`／`review_date`／`reviewed_content_sha256`／`medical_review_evidence` 保留，`history_note` 補上「2026-12-17 前的版本曾由（原複核者）於（原複核日期）複核」。醫療日期（`updatedAt`、`sourceCheckedAt` 等）皆未變動。

藥師 2026-12-17 當場表示 17 頁 ★ 已複核，依作業卡 0 第 5 步用預設值登記（同一筆 CR-2026-185）：複核者「藥局衛教助手製作者」、複核日期 2026-12-17、依據「本 CR 的預覽版本」。改法：`data/card_content.json` 的 `needsMedicalReview` 改回 `false`；`page-inventory.csv` 的 `medical_review_status` 改為 `pharmacist_reviewed`、`review_required` 改為 `no`、`review_reason` 清空、`reviewer`＝藥局衛教助手製作者、`review_date`＝2026-12-17、`medical_review_evidence`＝本檔路徑、`reviewed_content_sha256`＝清冊合併後該列 `content_sha256`、`last_human_confirmed_at`＝2026-12-17；`history_note` 保留轉待複核時補上的那句。改完重新用同一批 17 頁 ID 跑增量建置（HTML 無變化，`needsMedicalReview` 不影響頁面輸出），重跑清冊合併、`check_site.py`、變更追蹤與基準比對，皆通過。
