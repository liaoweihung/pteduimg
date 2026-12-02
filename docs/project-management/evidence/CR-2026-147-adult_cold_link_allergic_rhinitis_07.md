# CR-2026-147 evidence
- 範圍：adult_cold_04、adult_cold_brands_08 的 `related_links` 各加一筆「鼻噴劑分兩種：救急 vs 每天用」（../cards/allergic_rhinitis_07.html），只加連結，其他欄位不動。
- 基準：`outputs/mgmt-before-20261202-cr147.json`。
- 依據：藥師 2026-12-02 指示「只加連結，審核狀態比照 03 保留」。兩頁原本就是待藥師複核（needsMedicalReview true、清冊 review_required yes），維持不變，不更新日期。
- 建置與頁面：增量建置 2 頁通過；兩頁推薦閱讀出現第 7 張連結，HTML 各僅 1 行差異。
- 檢查：清冊合併後提議零差異；變更追蹤通過；check_site.py 僅既有 acne 錯誤；基準比對 new=0、worsened=0。
