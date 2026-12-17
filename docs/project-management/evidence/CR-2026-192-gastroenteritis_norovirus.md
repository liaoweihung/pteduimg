# CR-2026-192 evidence：腸胃炎／諾羅 7 頁 FAQ 與逐頁 keywords

- 範圍：gastroenteritis 系列 7 頁（gastroenteritis_what_to_eat、gastroenteritis_vomiting_cant_drink、gastroenteritis_how_long、gastroenteritis_medicines、gastroenteritis_contagious、norovirus_what_to_do、gastroenteritis_see_doctor）新增 FAQ、逐頁 keywords；what_to_eat／medicines 另補 seoTitle／metaDescription；medicines references +4／related_links +1；contagious references +1。
- 基準檔：outputs/mgmt-before-20261218-topic3.json
- 素材來源：`AI_doc_exchange_v3/20261217_existing_cards_muse_faq/02_content/topic03_gastroenteritis_norovirus_faq_seo.md`（藥師 2026-12-17 指示整合，R01～R07 已全部拍板）
- 套用方式：`topic03_apply_faq_seo.py data\card_content.json --date 2026-12-17`（先 `--dry-run` 確認，再正式執行）
- 檢查結果：增量建置 7 頁成功、無其他系列連動；7 頁清冊 `--propose`／`--apply-machine`／`--propose` 零差異；`check_site.py` 通過；`project_change_tracker.py --check --range HEAD..HEAD` 確認 13 個未提交檔案皆連結本 CR；頁面確認 7 頁 FAQ JSON-LD 題數符合（7/2/3/6/4/5/4，共 17 新題）、7 頁各自 `<meta name="keywords">` 已取代原本沿用的系列 29 詞、`gastroenteritis_what_to_eat` 與 `gastroenteritis_medicines` 的 `<title>` 已換成新 seoTitle；基準比對 new=0、worsened=0、resolved=0。
- 本次全程未複核：7 頁 `needsMedicalReview` 維持 `true`。
