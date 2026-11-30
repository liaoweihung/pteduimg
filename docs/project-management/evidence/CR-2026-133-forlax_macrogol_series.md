# CR-2026-133：Forlax 卡搬到獨立系列 forlax_macrogol

- 範圍：`forlax_macrogol` 頁從 `constipation_medicines` 搬出，建立單張新系列 `forlax_macrogol`（public_education，主題 gastrointestinal、elimination_care，order 0.06）；頁 ID、網址、圖片與文字不變。連帶變更：`constipation_medicines` 其餘 7 頁（翻頁與張數）。
- 基準檔：`outputs/mgmt-before-20261130-1529.json`
- 依據：藥師 2026-11-30 原話「這張圖卡應該自己一張，不是放到既有的系列中」；系列資訊採 CR-2026-132 開工前提出的預設方案。
- 收藏編號：`constipation_medicines-forlax_macrogol` 跟卡移到新系列；便秘系列其餘 7 張編號不變。
- 關聯：刪除 `series:constipation_medicines has_card page:forlax_macrogol`，新增 `series:forlax_macrogol has_card page:forlax_macrogol`。
- 首頁「最近更新」：CR-2026-132 原登記 `series:constipation_medicines`，搬移後首頁顯示「排便不順 ＋1 張」並開到便秘系列第 1 張；經藥師 2026-11-30 同意（「改民眾系列並修正」），將 CR-2026-132 的 related_ids 更正為 `series:forlax_macrogol|page:forlax_macrogol` 並於該筆加註。
- 複核：`forlax_macrogol` 只改 card_content 的 `cardId`，圖文未變；沿用 CR-2026-132 的藥師複核，`reviewed_content_sha256` 更新為搬移後的 `content_sha256`，並寫入 `history_note`。
- 驗證結果：完整建置通過；清冊合併後 `--propose` 零差異；`check_site.py` 本次無新增錯誤（僅既有 `topics/acne.html`）；`project_change_tracker.py --check --range HEAD..HEAD` 通過；基準比對 `new=0`、`worsened=0`。
