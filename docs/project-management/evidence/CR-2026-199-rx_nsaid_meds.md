# CR-2026-199：新增 rx_nsaid_meds 系列三張＋6 既有頁反向修訂

- 範圍：新增藥師版系列 `rx_nsaid_meds`「處方消炎止痛藥」三張（`cataflam_diclofenac_oral`、`celebrex_celecoxib`、`arcoxia_etoricoxib_generics`）；反向修訂既有頁 `painkiller_need_stomach_medicine`、`ibuprofen_painkiller_guide`、`gout_flare_first_aid`、`gout_drug_colchicine`、`insomnia_card13`、`sports_sprain_2`（只改網頁文字／推薦閱讀，不改圖）。
- 基準檔：`outputs/mgmt-before-20261220-stage3.json`
- 素材來源：
  - 網頁文字唯一來源：交換區 `AI_doc_exchange_v3/20261218_pain_medication_brands_batch/02_content/第三順位_口服處方NSAID三張_正式素材草稿_v3.md`（§1.2、§2.2、§3.2、§四）
  - 圖卡來源：交換區 `03_media/cards/{cataflam_diclofenac_oral,celebrex_celecoxib,arcoxia_etoricoxib_generics}_draft.png`（藥師已核准，含 ③ 目前字級），整合時等比縮成 1080×1440 並依網站現行作法疊 Logo
- 複核狀態：三張新頁 `needsMedicalReview: true`，修訂歸屬「Claude 撰稿（第三順位 V3），待藥師複核」；6 既有頁僅加連結/關鍵字，原醫療內容與日期不動。

檢查結果：
- 增量建置 9 頁成功；9 頁清冊 `--propose` 零差異；`check_site.py` 通過；`project_change_tracker.py --check` 通過。
- 基準比對：new=0、worsened=0。
- `gout_drug_colchicine` 原已複核（CR-2026-189），本次加推薦閱讀連結，依作業卡 4 改回待複核（`needsMedicalReview: true`；清冊 `medical_review_status: pending_pharmacist`，保留舊複核紀錄於 `history_note`）。
- 瀏覽器手機寬度（375px）截圖與點擊確認三頁與 6 既有頁連結正常；`git diff --stat` 未動 `build.py`／`templates/`／`scripts/`／`index.html`／`public.html`。
