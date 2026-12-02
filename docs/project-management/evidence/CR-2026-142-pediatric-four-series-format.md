# CR-2026-142 evidence
- 範圍：CR-2026-121 的 22 頁（diaper_rash 01–05、insect_bites 01–05、atopic_dermatitis 01–06、allergic_rhinitis 01–06）格式修正，只改 `data/card_content.json`。
- 基準：`outputs/mgmt-before-20261202-cr142.json`。
- 修改：`sections[0]` 由「分段重點／- **問句** 內文」還原為「問句／內文」（與 `04_delivery/兒科四系列_上架文字與SEO_2026-11-24.md` 定稿逐字一致）；刪除與 sections 重複的 `faq`，不另補寫，FAQ 區塊不顯示。醫療內容與日期未動。
- 複核：藥師 2026-12-02 指示「只改格式、不動醫療內容；變更記錄為『格式修正』，保留藥師審核狀態」。依作業卡 0 第 5 步當場登記：複核者藥局衛教助手製作者、2026-12-02、依據為原 CR-2026-121 已複核素材（格式還原）。
- 建置與頁面：增量建置 22 頁通過；22 頁 HTML 無「分段重點」、**、常見問題區塊與 FAQPage；抽查 allergic_rhinitis_03、05、diaper_rash_01（375×812）、insect_bites_03、atopic_dermatitis_04 正常、無橫向溢位。
- 檢查：清冊合併後提議零差異；22 頁複核欄位更新為本 CR；變更追蹤通過；check_site.py 僅既有 acne 錯誤；基準比對 new=0、worsened=0、resolved=34。
