# CR-2026-194 Evidence：止痛與痠痛系列第一順位合併至既有內容（7 頁）

- **範圍**：`bruising_care_2`、`adult_cold_brands_01`、`adult_cold_brands_02`、`eve_vs_taiwan_ibuprofen`、`insomnia_card13`、`painkiller_need_stomach_medicine`、`japan_meds_before_taking`（各新增 FAQ 1 則、keywords 與公開資料來源；不重畫圖卡、`needsMedicalReview` 維持 `true`）。
- **基準檔**：`outputs/mgmt-before-20261219-1243.json`
- **素材來源**：`AI_doc_exchange_v3/20261218_pain_medication_brands_batch/02_content/合併至既有內容_補強稿_v2.md`（V2，2026-12-19 依 R01–R12 覆核修訂；藥師 2026-12-19 下達「整合」指令）。
- **建置與檢查**：`build.py --incremental`（7 頁寫入、47 頁受影響）通過；`--propose`／`--apply-machine`／`--propose` 零差異；`check_site.py` 通過；`project_change_tracker.py --check --range HEAD..HEAD` 通過（CR-2026-194）；7 頁 HTML FAQ JSON-LD 確認；基準比對 `new=0`、`worsened=0`、`resolved=2`。
