範圍：DM_damage 重要警訊一句，足部破皮或紅腫熱痛由「請於 1 至 2 天內就醫」改為「請當天聯絡醫療人員」；其他文字、圖片、來源不變。
基準檔：outputs/mgmt-before-20261225-1730.json。
素材：藥師 2026-12-25 於 Claude Code 指示「統一為當天」，用語與 diabetic_foot 頁一致；取代 CR-2026-226 該句。
日期：updatedAt、sourceCheckedAt 原已為 2026-12-25，不變。
複核：藥師未明確表示「已複核」，needsMedicalReview 維持 true。
結果：增量建置1頁成功；清冊零差異；check_site.py通過；project_change_tracker.py通過（CR=CR-2026-227）；頁面已顯示新用語且無舊用語；needsMedicalReview維持true待藥師登記複核；基準比對 new=0、worsened=0。
