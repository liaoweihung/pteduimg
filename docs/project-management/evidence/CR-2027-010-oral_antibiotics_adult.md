# CR-2027-010 oral_antibiotics_adult
- 範圍：既有系列追加 2 頁（abx_amoxicillin、abx_amoxicillin_clavulanate）並建立 favorite_keys；連帶變更既有頁 abx_doxycycline、abx_zithromax_tablet、abx_cephalexin、abx_levofloxacin、abx_ciprofloxacin、antibiotic_probiotic_timing、ped_abx_01（只加推薦閱讀；ped_abx_01 依作業卡 4 改回待藥師複核，保留舊簽核紀錄）。
- 基準檔：outputs/mgmt-before-20270102-abx-batch2.json
- 素材：交換區 20270102_oral_antibiotics_batch2（web_text_v3.md、interactive_faq_v3.json、card_text_v3.md、03_media/cards 兩張 1080×1080 PNG；經 3 輪子代理獨立覆核通過與成圖逐字確認 0 錯誤）。
- 授權：藥師 2027-01-02 授權本批兩頁全自動製圖、整合與上架（非醫療複核簽核）。
- 未做：AugmentinSyrup 無 data/card_content.json 逐頁文字紀錄，依作業卡 4 未加回連。
- 醫療複核：兩新頁 needsMedicalReview=true，待藥師複核。
- 檢查（2027-01-02）：增量建置 9 頁、清冊零差異、check_site.py 與 project_change_tracker.py 通過、手機寬度（390×844）兩頁及互動問答／#錨點實測通過（無 Console 錯誤）、基準比對 new=0、worsened=0。
