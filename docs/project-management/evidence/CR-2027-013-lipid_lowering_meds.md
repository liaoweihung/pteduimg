# CR-2027-013　降血脂處方藥系列追加 4 款 1:1 互動式圖卡

- **範圍**：既有民眾版系列 `lipid_lowering_meds`（降血脂處方藥）尾端追加 4 頁（`lipid_crestor_rosuvastatin`、`lipid_lipitor_atorvastatin`、`lipid_atozet_ezetimibe_atorvastatin`、`lipid_vytorin_ezetimibe_simvastatin`），固定 `favorite_keys`（保護既有 `lipid_lowering_meds-0`）並補齊 9 張食藥署仿單連結。
- **基準檔**：`outputs/mgmt-before-20270102-1240.json`
- **素材來源**：`AI_doc_exchange_v3/20261230_lipid_lowering_meds/03_media/cards/`（冠脂妥採 `lipid_crestor_rosuvastatin_original_box.png`、立普妥、優泰脂、維妥力新版 7 顆排裝）與對應文案 `01_crestor_interactive_1x1_v1.md`、`03_lipitor_interactive_1x1_v1.md`、`04_atozet_interactive_1x1_v1.md`、`06_vytorin_interactive_1x1_v2.md`（2027-01-02，經獨立覆核報告 `review_interactive_batch_4_v1.md` 與藥師 P01/P02 及優先問答裁決）。
- **醫療複核**：四新頁 `needsMedicalReview=true`（待藥師具名複核登記）。
- **驗證結果**：
  - `build.py --incremental`（4 新頁＋更新 `lipid_livalo_pitavastatin.html` 與全域檔）通過。
  - `page-inventory.csv` 新增 4 列並合併全部 5 頁機器欄位；`--propose` 零差異、`source_errors=[]`。
  - `scripts/check_site.py` 通過（exit code 0）。
  - `scripts/project_change_tracker.py --check --range HEAD..HEAD` 通過（exit code 0，19 個未提交網站檔皆可追溯至 `CR-2027-013`）。
  - 基準比對（`outputs/mgmt-before-20270102-1240.json` → `outputs/mgmt-after.json`）：`Management errors: 0; warnings: 19; status: PASS`；`new=0, resolved=0, worsened=0, persistent=0`。
- **狀態**：已完成本機建置、驗證與基準比對，藥師於 2027-01-02 確認本機預覽並指示「可以發佈了」，準備提交與推送。
