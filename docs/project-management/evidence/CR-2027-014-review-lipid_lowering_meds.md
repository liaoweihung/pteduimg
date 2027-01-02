# CR-2027-014 登記藥師複核：降血脂處方藥 5 頁
- 範圍：lipid_lowering_meds 系列 5 頁（lipid_livalo_pitavastatin、lipid_crestor_rosuvastatin、lipid_lipitor_atorvastatin、lipid_atozet_ezetimibe_atorvastatin、lipid_vytorin_ezetimibe_simvastatin），圖文不變，無排除頁。
- 基準：outputs/mgmt-before-20270102-1305.json
- 複核者：藥局衛教助手製作者；日期：2027-01-02；頁面顯示審閱狀態：不顯示。
- 依據與版本：力清之為藥師確認的 CR-2027-004 版本（02_livalo_pitavastatin_interactive_1x1_v3.md、lipid_livalo_pitavastatin.png，網站提交 8ebaba4e）；冠脂妥、立普妥、優泰脂、維妥力為藥師在本對話確認的 CR-2027-013 版本（網站提交 633881a3）。藥師原話：「也都完成醫療覆核了」、「是的 commit/push」。
- 檢查：增量建置 5 頁成功（HTML 無變動）；5 頁清冊零差異；`check_site.py` 與 `project_change_tracker.py` 通過；基準比對 `Management errors: 0; warnings: 19; status: PASS`、`new=0、worsened=0`。
