# CR-2026-143 evidence
- 範圍：allergic_rhinitis_05 網頁文字改版（seoTitle、metaDescription、summary、sections、faq、references），加 4 筆食藥署仿單連結；圖片與 altText 未換（圖片待重做）。
- 基準：`outputs/mgmt-before-20261202-cr143.json`。
- 素材：`outputs/allergic_rhinitis_fix/c_drafts.md` 第二節（2026-12-02），藥師 2026-12-02 指示「第 5 張網頁文字換成 C 的草案，FAQ 也用 C 的版本；藥物性鼻炎保留，附長庚／台大的來源連結；瓶子顏色維持 C 的寫法」。仿單事實依 `b_label_check.md`（mcp.fda.gov.tw 仿單，查核日 2026-12-02）。
- 日期：醫療內容有改，`updatedAt`、`sourceCheckedAt` 更新為 2026-12-02；`needsMedicalReview` 改為 true，清冊改為 pending_pharmacist（藥師未表示已複核）。
- 建置與頁面：增量建置通過；01–06 僅同系列連結標題、seo/sitemap/all-cards 連動。05 頁新文字、FAQ 與 FAQPage、長庚與臺大 3 筆來源、4 筆仿單連結已在預覽確認。
- 檢查：清冊合併後提議零差異；變更追蹤通過；check_site.py 僅既有 acne 錯誤；基準比對 new=0、worsened=0。
- 待辦：第 5 張圖片重做（圖卡文字與提示詞已存素材資料夾）、第 07 張圖片與頁面、03／05／成人感冒頁連到 07（記於素材資料夾 過敏性鼻炎_待辦_2026-12-02.md）。
