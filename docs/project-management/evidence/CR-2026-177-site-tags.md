# CR-2026-177 全站分類標籤重整

- 範圍：125 個圖卡系列（不含 site_guide）的 topics／departments；build.py、public.html、index.html 分類清單與顯示邏輯；docs/sop/card-data.md；4 個隱藏系列開啟 showFooter。
- 基準檔：outputs/mgmt-before-20261214-1310.json
- 依據：藥師 2026-12-14 在對話中逐項確認的分類對照表（Claude 專案文件 claude/tag-review-2026-12-14.md），並看過預覽後表示「可以上線了」。不改醫療內容。
- 藥師同意：修改程式（build.py、public.html、index.html）與規則文件 docs/sop/card-data.md。
- 結果：完整建置通過；631 頁清冊機械欄位合併後零差異；check_site.py、變更追蹤通過；rules-v2 只更新 page、global；基準比對 new=0、worsened=0、resolved=664。
- 例外：ped_cold_guaphen_syrup 不在本 CR 範圍（HTML 未變）。其圖片於 2026-12-09 壓 Logo 後內容指紋已與 2026-12-06 複核不符（既有問題），清冊列保留原狀，待藥師依作業卡 7 另行確認。
