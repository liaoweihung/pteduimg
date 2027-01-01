# CR-2027-004　新增降血脂處方藥系列首張（力清之 1:1 互動式圖卡）

- **範圍**：新增民眾版系列 `lipid_lowering_meds`（降血脂處方藥），首張頁 `lipid_livalo_pitavastatin`（力清之 1:1 方形圖卡、`interactiveFaq` 8 題、`faq` 3 題與 3 張食藥署仿單連結）。
- **基準檔**：`outputs/mgmt-before-20270101-1342.json`
- **素材來源**：`AI_doc_exchange_v3/20261230_lipid_lowering_meds/03_media/cards/lipid_livalo_pitavastatin.png`、對應文字 `02_content/02_livalo_pitavastatin_interactive_1x1_v3.md`（2027-01-01），經獨立覆核與藥師 2027-01-01 裁決確認並指示上架。
- **醫療複核**：`needsMedicalReview=true`（待藥師具名複核登記）。
- **檢查結果**：增量建置 1 頁（`cards/lipid_livalo_pitavastatin.html`）成功；疊加黑色正式 Logo 目視通過；`page-inventory.csv` 零差異；`check_site.py` 與 `project_change_tracker.py` 通過；基準比對 `new=0、worsened=0`（0 錯誤、19 提醒）。
