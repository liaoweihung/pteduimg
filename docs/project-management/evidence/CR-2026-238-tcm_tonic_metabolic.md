# CR-2026-238：新增補養與代謝中成藥複方系列（`tcm_tonic_metabolic`）4 張

- **範圍**：新增民眾版系列 `tcm_tonic_metabolic`（4 頁：`tcm_tonic_metabolic_overview`、`tcm_liuwei_dihuangwan_guide`、`tcm_bawei_dihuangwan_guide`、`tcm_fangfeng_tongshengsan_guide`）；無連帶變更的既有頁。
- **基準檔**：`outputs/mgmt-before-20261228-1900.json`
- **素材來源**：`AI_doc_exchange_v3/20261228_tcm_tonic_metabolic`，圖片為 `03_media/cards/` 同名 PNG 4 張；`card_text_v2.md`、`web_text_v2.md`（2026-12-28）。藥師 2026-12-28 指示「可以，黃疸改就醫，整合進 pteduimg」。
- **許可證連結**：皆為衛福部中醫藥司中藥許可證頁，放在「資料來源」，不使用 `data/label_links.json`（僅支援食藥署西藥網址）。
- **與定稿的差異**：只去除 Markdown 標記，並在許可證來源名稱前加「衛福部中醫藥司中藥許可證：」；醫療內容未改。
- **醫療複核**：待複核，`needsMedicalReview: true`。
- **檢查結果**：增量建置4頁成功；4頁清冊零差異；check_site.py通過；project_change_tracker.py通過（CR=CR-2026-238）；定稿307項與頁面逐項比對無遺漏；375px寬頁面、翻頁與民眾版入口確認正常；圖卡1的Logo上緣貼近末行「藥師」（藥師 2026-12-28 已知悉文字進入Logo區並決定不修圖），其餘3張無遮擋；needsMedicalReview維持true待藥師登記複核；基準比對 new=0、worsened=0。未 commit／push。
