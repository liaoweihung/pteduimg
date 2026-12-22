# CR-2026-208：新增撒隆巴斯全系列（`salonpas_series`）4 張

- **範圍**：新增民眾版系列 `salonpas_series`（4 頁：`salonpas_classic_patch`、`salonpas_pain_relief_patch`、`salonpas_jet_spray`、`salonsip_gel_patch`）；連帶變更既有系列 `voren_diclofenac`（互設 `related_series`，含其 7 頁）。
- **基準檔**：`outputs/mgmt-before-20261222-1601.json`
- **素材來源**：`AI_doc_exchange_v3/20261222_salonpas_series`｜圖片：`salonpas_classic_patch.png`、`salonpas_pain_relief_patch.png`、`salonpas_jet_spray.png`、`salonsip_gel_patch.png`｜對應文字：v2（2026-12-22）｜藥師 2026-12-22 檢視終審報告後下達「整合」指令；全系列維持 `needsMedicalReview: true`（待藥師醫療複核）。
- **檢查結果**：增量建置 11 頁成功；11 頁清冊 `--propose` 零差異；`check_site.py` 通過；`project_change_tracker.py --check --range HEAD..HEAD` 通過（`CR=CR-2026-208`）；4 張 WebP 官方黑色透明 Logo 目視清晰無遮擋；基準比對 `new=0、worsened=0`（尚未 commit／push，待藥師下達上架指令）。
