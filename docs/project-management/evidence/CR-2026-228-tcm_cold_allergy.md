# CR-2026-228：新增感冒與過敏中成藥複方系列（`tcm_cold_allergy`）7 張

- **範圍**：新增民眾版系列 `tcm_cold_allergy`（7 頁：`tcm_cold_allergy_overview`、`tcm_gegentang_guide`、`tcm_xiaoqinglongtang_guide`、`tcm_yinqiaosan_guide`、`tcm_xinyisan_guide`、`tcm_chuanxiong_chatiaosan_guide`、`tcm_zhisousan_guide`）；無連帶變更的既有頁。
- **基準檔**：`outputs/mgmt-before-20261226-1100.json`
- **素材來源**：`AI_doc_exchange_v3/20261226_tcm_cold_allergy`，圖片為 `03_media/cards/` 同名 PNG 7 張；`card_text_v3.md`、`web_text_v3.md`（2026-12-26）。藥師 2026-12-26 指示「整合並直接上架」。
- **許可證連結**：皆為衛福部中醫藥司中藥許可證頁，放在「資料來源」，不使用 `data/label_links.json`（僅支援食藥署西藥網址）。2026-12-26 逐一開啟，8 張字號與效期均與定稿相符。
- **與定稿的差異**：總覽頁原引用未帶字號的 `TCMLResultDetail.aspx` 會顯示「查無資料」，改列同一份定稿中 6 方代表品的許可證直連；去除 Markdown 標記，醫療內容未改。
- **醫療複核**：待複核，`needsMedicalReview: true`。
- **檢查結果**：增量建置7頁成功；7頁清冊零差異；check_site.py通過；project_change_tracker.py通過（CR=CR-2026-228）；定稿131行與頁面逐行比對無遺漏；7張Logo目視清晰無遮擋；375px寬頁面、翻頁、許可證連結與民眾版入口確認正常；needsMedicalReview維持true待藥師登記複核；基準比對 new=0、worsened=0。藥師 2026-12-26 指示上架；網站變更提交 5346501e，本段檢查結果於後續提交補登。
