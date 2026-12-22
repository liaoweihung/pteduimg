# CR-2026-209 evidence：10 頁相鄰段落重複句刪除

- 範圍：chang_kuo_chou_stomach_powder、golden_cross_stomach_powder、calcium_carbonate_antacid、ningshih_tablets、dimethicone_simethicone_brands、antibiophilus_capsules、shin_biofermin_s、wakamoto_vs_biofermin、magnesium_oxide_constipation、bromelain_enzyme（見 change-requests.csv related_ids）。
- 基準檔：`outputs/mgmt-before-20261222-1720.json`
- 素材來源：藥師 2026-12-22 指定「超過 15 個字、連在一起的段落有重複才刪除」，看過 v2 清單後表示「好的 修改好 然後 commit/push」。
- 內容：刪除段落開頭與條列第一條相同的句子 15 處；碳酸鈣對照表前的舉例（與表格第一列重複）縮短 1 處。只改 `data/card_content.json`，沒有改寫醫療內容，日期不動；`needsMedicalReview` 維持 `true`。
- 未改：艾胃逆服（藥師表示沒有問題）。
- 檢查結果：增量建置10頁通過；10頁清冊零差異；check_site.py通過；project_change_tracker.py通過（CR=CR-2026-209）；基準比對 new=0、worsened=0（既有 108 項為歷史管理債）；頁面確認：15 句在網頁上各只出現一次。
