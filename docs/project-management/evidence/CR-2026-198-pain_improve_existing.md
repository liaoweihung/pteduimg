# CR-2026-198 Evidence

- 範圍：`adult_cold_brands` 插入新卡 `ibuprofen_painkiller_guide`（`adult_cold_brands_02` 後，3/9）並建立 `favorite_keys`；強化既有 6 頁文字／SEO／內鏈（`adult_cold_brands_01`、`adult_cold_brands_02`、`eve_vs_taiwan_ibuprofen`、`painkiller_need_stomach_medicine`、`insomnia_card13`、`sports_sprain_2`）。舊圖卡均不改，`needsMedicalReview` 維持 `true`。
- 基準檔：`outputs/mgmt-before-20261220-0035.json`
- 素材來源：`AI_doc_exchange_v3/20261218_pain_medication_brands_batch/02_content/第二順位_改良既有內容_執行方案與正式素材草稿_v2.md`（R01–R14 覆核修訂，藥師 2026-12-20 拍板定稿）＋ `03_media/cards/ibuprofen_painkiller_guide.png`（藥師確認採用，1080×1440，自動疊加官方黑色 Logo 轉存 `img/ibuprofen_painkiller_guide.webp`）。
- 特別保留：`insomnia_card13` 貝可芬 FAQ 逐字保留 `CR-2026-195` 之「立即打 119」緊急指引定稿，未改寫。
- 檢查結果：完整建置 `build.py` 產生 667 頁成功；23 頁清冊合併（`--apply-machine` 後 `--propose` 零差異、`manual_fields_verified_unchanged=true`）；`check_site.py` 通過（`sw.js` 667 圖版本符合）；`project_change_tracker.py` 通過（34 個未提交檔皆連結 `CR-2026-198`）；基準比對 `new=0, worsened=0, resolved=5`。HTML 確認：`ibuprofen_painkiller_guide.html` 為 `3/9`、仿單連結正確；`insomnia_card13.html` 保留「立即打 119」、無殘留舊 `常見問題：` 標題。未動到 `build.py`、`templates/`、`scripts/`、`index.html`、`public.html`。
