# 搜尋成效與手動提交追蹤

GSC 手動送件紀錄按月彙整。同月續送時，在當月檔案末尾追加日期、逐頁結果與下次接續點，並更新歷史 JSON。

建立日期：2026-10-16。此為專案管理紀錄，與網站內容、醫療簽核及發布分開。入口：[總控台](project-dashboard.md)；可累積資料：[search-console-history.json](search-console-history.json)；本次來源：[歷史與觀測證據](evidence/search-console-history-2026-10-16.md)。

## 下次手動提交優先順序

2026-12-21 使用者指定以下三批依序處理。每頁先檢查 GSC 當下索引及既有送件狀態；已收錄或已有受理紀錄的頁面記下檢查結果並跳過。遇單日配額時從該頁於下次接續。前次待續的 `gout_flare_first_aid.html` 排在第三批第 10 頁。近 30 天 GA4 瀏覽數及主題說明為使用者提供的排序依據，並非本次重新查驗的數據。

### 第一批：兒科藥水（11 頁）

1. `cards/ped_cold_levocetirizine.html`
2. `cards/idofen_suspension.html`
3. `cards/ped_cold_sortuss.html`
4. `cards/ped_cold_triprolidine_pse.html`
5. `cards/ped_cold_nocough_syrup.html`
6. `cards/ped_cold_soltan.html`
7. `cards/ped_cold_muco.html`
8. `cards/ped_cold_musco_solution.html`
9. `cards/spiz_01.html`
10. `cards/ped_cold_loratadine.html`
11. `cards/ped_cold_butamirate.html`

### 第二批：克流感、兒童抗生素泡法及藥品比較（11 頁）

1. `cards/flu_oseltamivir_01.html`
2. `cards/flu_oseltamivir_02.html`
3. `cards/flu_oseltamivir_03.html`
4. `cards/ped_abx_01.html`
5. `cards/ped_abx_02.html`
6. `cards/ped_abx_03.html`
7. `cards/eve_vs_taiwan_ibuprofen.html`
8. `cards/alinamin_taiwan_vs_japan.html`
9. `cards/japan_cold_medicine_dihydrocodeine.html`
10. `cards/ohta_isan.html`
11. `cards/forlax_macrogol.html`

### 第三批：處方止痛藥與痛風用藥（10 頁）

1. `cards/cataflam_diclofenac_oral.html`
2. `cards/celebrex_celecoxib.html`
3. `cards/arcoxia_etoricoxib_generics.html`
4. `cards/ibuprofen_painkiller_guide.html`
5. `cards/colchicine_use_and_safety.html`
6. `cards/gout_drug_colchicine.html`
7. `cards/gout_drug_febuxostat.html`
8. `cards/gout_drug_benzbromarone.html`
9. `cards/gout_drug_allopurinol.html`
10. `cards/gout_flare_first_aid.html`

### 第四批：最近完成的頁面（45 頁）

2026-12-23 使用者指定：第三批其餘 6 頁（從 `cards/colchicine_use_and_safety.html` 起）送完後，單日配額若有剩，接著送最近完成的頁面。以下為截至當日已發布、尚無受理紀錄的圖卡，由新到舊排列，同系列依卡片順序。2026-12-25 使用者改定：舊的頁面優先，之後新建置的頁面排在清單最後。

進度（2026-12-29 深夜）：網站已轉移至 `rxaid.tw`，送件改用 Search Console 資源 `rxaid.tw`，網址為 `https://rxaid.tw/cards/…`。第三批與下列清單（至 12/29 新發布頁面為止）均已受理或已收錄，目前沒有待送頁面；使用者指定優先的 `https://rxaid.tw/all-cards.html` 也已受理。之後有新發布頁面時接到清單末尾，送件前先查是否已收錄。詳見[送件紀錄](evidence/indexing-continuation-2026-12.md#day-2026-12-29)。

- 12/23 私密處搔癢（6 頁）：`cards/vulvar_itch_causes.html`、`cards/vulvar_itch_discharge_when_to_see_doctor.html`、`cards/vulvar_itch_creams.html`、`cards/vulvar_itch_otc_vaginal_tablet.html`、`cards/vulvar_itch_recurrent.html`、`cards/vulvar_itch_cleaning.html`
- 12/22 小孩皮膚癢（7 頁）：`cards/child_skin_itch.html`、`cards/topical_cream_comparison.html`、`cards/child_topical_steroid.html`、`cards/household_itch_remedies.html`、`cards/mosquito_bite_itch_medicines.html`、`cards/mycomb_cream.html`、`cards/gentasone_cream.html`
- 12/22 尿道炎（7 頁）：`cards/urethritis_what_and_causes.html`、`cards/urethritis_vs_uti.html`、`cards/urethritis_tests.html`、`cards/urethritis_treatment.html`、`cards/urethritis_finish_and_follow_up.html`、`cards/urethritis_partner.html`、`cards/urethritis_prevent_recurrence.html`
- 12/22 撒隆巴斯（4 頁）：`cards/salonpas_classic_patch.html`、`cards/salonpas_pain_relief_patch.html`、`cards/salonpas_jet_spray.html`、`cards/salonsip_gel_patch.html`
- 12/22 低劑量阿斯匹靈（1 頁）：`cards/low_dose_aspirin_bokey_espin.html`
- 12/22 兒童咳嗽與鼻噴劑（7 頁）：`cards/nasal_spray_types.html`、`cards/nasal_spray_children.html`、`cards/child_cough_urgent_care.html`、`cards/child_cough_persistent.html`、`cards/infant_phlegm_chest_percussion.html`、`cards/child_night_cough.html`、`cards/child_cough_medicine_combination.html`
- 12/22 永信非炎（7 頁）：`cards/voren_k_tablets_25_50mg.html`、`cards/voren_enteric_tablets_capsules.html`、`cards/voren_sr_100mg_tablet.html`、`cards/voren_patch_60mg.html`、`cards/voren_gel_10mg_g.html`、`cards/voren_suppositories_12_5_50mg.html`、`cards/voren_injection_25mg_ml.html`
- 12/21 服他寧 SR（1 頁）：`cards/voltaren_sr_diclofenac_sodium.html`
- 12/17 痛風與尿酸其餘頁面（5 頁）：`cards/urate_lowering_medicines_safety.html`、`cards/gout_urate_lowering_long_term.html`、`cards/gout_diet_food_choices.html`、`cards/gout_diet_fish_meat_soy_fruit.html`、`cards/gout_lifestyle_uric_acid.html`
- 12/25 痔瘡藥品（6 頁，第 1 頁已受理）：`cards/hemorrhoids_leyuzhi.html`、`cards/hemorrhoids_xylmol.html`、`cards/hemorrhoids_ointment_compare.html`、`cards/hemorrhoids_daflon.html`、`cards/hemorrhoids_alvolon.html`、`cards/hemorrhoids_oral_compare.html`
- 12/25 陰道軟膏補上網頁文字（3 頁）：`cards/vag_oint_6.html`、`cards/vag_oint_3.html`、`cards/vag_oint_4.html`
- 12/26 感冒與過敏中成藥複方（7 頁）：`cards/tcm_cold_allergy_overview.html`、`cards/tcm_gegentang_guide.html`、`cards/tcm_xiaoqinglongtang_guide.html`、`cards/tcm_yinqiaosan_guide.html`、`cards/tcm_xinyisan_guide.html`、`cards/tcm_chuanxiong_chatiaosan_guide.html`、`cards/tcm_zhisousan_guide.html`
- 12/26 腹部微創手術後照護（6 頁）：`cards/laparoscopic_surgery_discharge_checklist.html`、`cards/laparoscopic_wound_shower_dressing.html`、`cards/laparoscopic_shoulder_pain.html`、`cards/laparoscopic_surgery_pain_medicine.html`、`cards/laparoscopic_surgery_activity_lifting.html`、`cards/laparoscopic_surgery_warning_signs.html`
- 12/27 活動假牙日常照護（9 頁）：`cards/denture_daily_brushing.html`、`cards/denture_cleaning_agents.html`、`cards/denture_cleanser_tablet.html`、`cards/denture_sleep_and_storage.html`、`cards/denture_insert_guide.html`、`cards/denture_remove_and_troubleshoot.html`、`cards/denture_pain_and_adjustment.html`、`cards/denture_living_alone_tips.html`、`cards/denture_family_care_guide.html`
- 12/27 假牙黏著劑（4 頁）：`cards/denture_adhesive_apply.html`、`cards/denture_adhesive_remove.html`、`cards/denture_adhesive_not_holding.html`、`cards/denture_adhesive_safety.html`
- 12/28 補養與代謝中成藥複方（4 頁）：`cards/tcm_tonic_metabolic_overview.html`、`cards/tcm_liuwei_dihuangwan_guide.html`、`cards/tcm_bawei_dihuangwan_guide.html`、`cards/tcm_fangfeng_tongshengsan_guide.html`
- 12/28 腸胃與旅遊中成藥複方（4 頁）：`cards/tcm_gi_travel_overview.html`、`cards/tcm_pingweisan_guide.html`、`cards/tcm_anzhongsan_guide.html`、`cards/tcm_huoxiang_zhengqisan_guide.html`
- 12/29 頭痛與偏頭痛用藥（8 頁）：`cards/headache_otc_paracetamol_vs_ibuprofen.html`、`cards/headache_extra_and_safe_dosing.html`、`cards/medication_overuse_headache.html`、`cards/migraine_acute_imigran.html`、`cards/migraine_acute_rizatan.html`、`cards/migraine_triptan_safety_warnings.html`、`cards/migraine_preventive_oral_meds.html`、`cards/migraine_cgrp_and_red_flags.html`

其中 `ohta_isan.html` 曾於 2026-12-13 觀察到已收錄，`gout_flare_first_aid.html` 於 2026-12-21 因單日配額未受理。後續以當下 GSC 檢查結果為準。先前續送及已檢查的腸胃炎頁面，詳見 [12 月送件紀錄](evidence/indexing-continuation-2026-12.md)及[腸胃炎逐頁檢查紀錄](evidence/gastroenteritis-index-check-2026-12-19.md)。

## 已補登資料

- 2026-08-29 手動提交 5 頁；9/6 歷史群組回報全數收錄，精確首次收錄日未知。
- 2026-09-06 手動提交青春痘六頁；9/9 逐 URL 審查皆已索引，保存每頁確認時間與原始工具輸出位置。
- 2026-10-16 觀測：索引報表（更新到 10/12）24 頁已索引、1 頁未索引；保存 24 個示例及上次檢索日，404 驗證通過。
- 9/16–10/13 對 8/19–9/15，各 28 天：曝光 118/93、點擊 5/4、CTR 4.2%/4.3%、平均排名 20.6/26；保存 23 頁比較列及部分可見查詢。不是 JSON-LD 的完整前後比較窗。
- 兩份 sitemap 的 Google 即時擷取成功；Sitemap 報表仍「無法擷取」，兩種觀測各自保存。公開主 sitemap 當次為 377 URL。
- Google 生成式 AI 功能 Beta 報表曝光 13/7；保存平台標籤與頁面列，不推論為 ChatGPT 引用。

## 後續每次搜尋追蹤的必做紀錄

2026-10-19 新增獨立 `manual-cold-syrups-2026-10-19` cohort：鼻福 `ped_cold_peace_syrup.html`、咳酚 `ped_cold_guaphen_syrup.html`、喘解 `ped_cold_exdila_liquid.html`。三頁均已實際要求索引並收到確認；提交前未索引。詳見 [提交、關鍵字及七天預測](evidence/cold-syrups-search-2026-10-19.md)，以及 JSON 的 `SUB-1019-*`、`OBS-2026-10-19-*`、`FORECAST-2026-10-19-cold-7d`。

每次追蹤也檢查這三頁，保持與原各組分開。固定預測窗 10/20–10/26；10/29 起且 GSC 已完整包含 10/26 後核對。原預測保留不改，追加實際值、誤差、query 與期間變動；資料不足時延期，不能填零。Trends 相對指數不當月搜尋量；手動提交確認不當已收錄。新頁的 JSON-LD 與內容上線、提交同時存在，不能宣稱個別措施的因果效果。

1. 開始前讀本檔、JSON 歷史及最近證據；先確認報表資源、資料截止、日期窗、搜尋類型、裝置與國家篩選。
2. 實際執行手動提交時，逐頁追加 `manual_submissions`，記完整 URL、cohort、台灣日期、已知時間、提交前狀態、實際成功／失敗結果與證據。只是建議、加入 sitemap、即時測試或按下按鈕但尚無結果，都不能記成提交成功。本規則不授權自動提交。
3. 每次實際取得資料後，追加有唯一 ID 的 `observations` 和日期化證據；同一天有新報表／期間／測試也保留不同觀測。完全相同的資料來源與期間可只追加檢查時間及 unchanged，避免重複算資料。不得覆蓋提交歷史或前期基準。
4. 每頁記索引的證據種類、觀測時間、報表資料日與上次檢索日；沒有逐頁證據就寫未取得。首次「觀察到」收錄只代表已知上界，不宣稱精確首次索引日。索引示例缺席或成效表無列，不自動判定未索引或零曝光。
5. 成效記期間起訖、曝光、點擊、CTR、平均排名及主要／新增 query；`null` 表示未取得。CTR 用點擊除以曝光，曝光 0 時為 null；保留 UI 四捨五入值但與計算值標示分開。彙總不直接平均各頁 CTR／排名，不強制頁面／query 加總等於資源總數。GA4 工作階段另列，不能和 GSC 點擊混用。
6. 保留 8/29 五頁與原 21 頁自然等待組；9/6 青春痘六頁是另一批。JSON-LD 第一批 10、第二批 25、第三批 25 各自保留名單與部署證據／窗口，不能因名稱相似自行分派。第二批固定前窗 9/3–9/30、部署日 10/1 排除、後窗 10/2–10/29；完整資料不足先保留 baseline。三個網站資訊頁另組，不能當作未受其他更新影響的乾淨對照。
7. AI／AEO 記平台、模式、日期、問題原文、語言／地區、是否找到及是否明確引用完整 URL；未實測為 null。GSC AI 報表只是該報表的觀測，不替代 ChatGPT 或 Google AI 回答逐一引用的證據。觀測與可能原因分開寫。
8. 更新總控台 SEO/AEO 列與最新證據連結；保留其他日期快照、人工欄位及未完成事項，不因技術測試／少量曝光把全站標成通過。資料無法取得時也追加受阻觀測，寫原因；不得以零補缺。
9. 檢查新增 JSON 格式、ID/URL/證據引用及 diff。只有管理文件變更不執行 build.py；不自動 Commit/Push。自動追蹤遵守既有僅重大變化通知規則，但每次取得的新觀測仍須落檔。

建立時曾記載 `pteduimg-sitemap` 沿用原頻率；這是當時狀態，不證明工作目前仍啟用。執行自動追蹤前核對當前設定與使用者授權，不得依此歷史文字重建或重啟已停止的工作。以上落檔流程也適用使用者臨時要求的追蹤。JSON 結構目前只有已核實歷史及本次資料；缺少的逐頁排名、完整查詢、其他 cohort 名單與部署證據，後續實際取得再追加，不能推填。
