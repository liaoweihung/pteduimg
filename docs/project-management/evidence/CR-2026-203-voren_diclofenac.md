# CR-2026-203 變更證據：新增永信非炎（`voren_diclofenac`）全系列 7 張

- **範圍**：新增藥師產品系列 `voren_diclofenac`（7 頁，涵蓋 11 張有效未標註「不得製造」許可證；第 1 頁備註 3 張不得製造許可證），並與既有 `rx_nsaid_meds` 雙向互設 `related_series`。
- **連帶變更的既有頁**：`rx_nsaid_meds` 全系列 4 頁（`cataflam_diclofenac_oral`、`celebrex_celecoxib`、`arcoxia_etoricoxib_generics`、`voltaren_sr_diclofenac_sodium`，僅因互設 `related_series` 重建）。
- **開工基準檔**：`outputs/mgmt-before-20261222-0001.json`。
- **素材來源**：`AI_doc_exchange_v3/20261221_voren_diclofenac/` v4.4 定稿（7 張無 Logo PNG：`voren_k_tablets_25_50mg`、`voren_enteric_tablets_capsules`、`voren_sr_100mg_tablet`、`voren_patch_60mg`、`voren_gel_10mg_g`、`voren_suppositories_12_5_50mg`、`voren_injection_25mg_ml`；對應文字 `card_plan_and_copy.md` v4.4、`web_copy_and_seo.md` v4.4，2026-12-21 經外部文字覆核 Dot、三輪隔離覆核與藥師上架前修訂並確認「整合並上架」）。
- **醫療複核狀態**：全系列 7 頁維持 `needsMedicalReview: true`（待藥師複核）。
- **檢查結果**：增量建置 11 頁成功（7 新頁＋4 `rx_nsaid_meds` 頁）；11 頁清冊 `--apply-machine`／`--propose` 零差異；`check_site.py` 全項通過（570 高信心頁皆含靜態文字與 SEO、678 圖片快取同步）；`project_change_tracker.py --check --range HEAD..HEAD` 通過（CR=CR-2026-203）；7 張 WebP 右下角黑色透明 Logo 目視清晰無遮擋；基準比對 `new=0、worsened=0`（基準檔 `outputs/mgmt-before-20261222-0001.json`）。
