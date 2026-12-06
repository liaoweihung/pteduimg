# CR-2026-156 6頁搜尋成效補強

- 範圍：ped_cold_secorine、ped_cold_peace_syrup、ped_cold_guaphen_syrup、antiphen、ibuprofen_sol、wound_tetanus；fall_wound 系列開啟 showFooter
- 基準檔：outputs/mgmt-before-20261206-0840.json
- 依據：藥師 2026-12-06 於對話要求「1~6先一口氣做好」；GSC 網頁搜尋 2026-11-06～12-03 逐頁查詢（息咳寧「息咳寧 劑量」631 曝光／排名 2.1／點閱率 1.9%；鼻福「鼻福 劑量」48／1.1／0%；破傷風「破傷風 抗生素」12／3.8／0%；安佳熱「安佳熱劑量」26／13.5；依普芬「依普芬劑量」8／14.9；咳酚「咳酚糖漿可以止咳嗎」14／8.4）
- 素材：五頁藥品頁只改 seoTitle、metaDescription、小標與 FAQ，FAQ 內容取自該頁既有定稿文字，日期不動；破傷風頁新增醫療文字依美國 CDC Wound management to prevent tetanus（2026-09-08 更新，2026-12-06 查核），updatedAt／sourceCheckedAt 改為 2026-12-06
- 複核：ped_cold_secorine、ped_cold_peace_syrup、ped_cold_guaphen_syrup、antiphen、ibuprofen_sol、wound_tetanus，藥局衛教助手製作者，2026-12-06，依據本 CR 的定稿版本；藥師原話「以上文字內容都OK。完成覆核。 可以推上去」；重新建置與檢查通過
- 結果：增量建置通過，六頁 title／description／FAQPage 正確，小傷口系列頁出現共用頁尾；清冊合併後--propose零差異；check_site.py 僅既有 topics/acne.html 錯誤；變更追蹤通過；基準比對 new=0、worsened=0；六頁待藥師確認。
