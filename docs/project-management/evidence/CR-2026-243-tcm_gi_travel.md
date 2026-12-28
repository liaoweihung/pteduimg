# CR-2026-243：新增腸胃與旅遊中成藥複方系列（`tcm_gi_travel`）4 張

- **範圍**：新增民眾版系列 `tcm_gi_travel`（4 頁：`tcm_gi_travel_overview`、`tcm_pingweisan_guide`、`tcm_anzhongsan_guide`、`tcm_huoxiang_zhengqisan_guide`）；無連帶變更的既有頁。
- **基準檔**：`outputs/mgmt-before-20261228-tcm-gi.json`（獨立工作副本 `C:/dev/rxaid-tcm-gi/pteduimg`，自 origin/main `88689514` 建立）
- **素材來源**：`AI_doc_exchange_v3/20261228_tcm_gi_travel`，圖片為 `03_media/cards/` 同名 PNG 4 張；`card_text_v3.md`、`web_text_v3.md`（2026-12-28）。藥師 2026-12-28 指示「整合並直接上架」。
- **使用獨立副本的原因**：主要工作區有 CR-2026-242 的未提交改動，藥師同意「1D 先單獨上架」。CR-2026-242 尚未提交，編號保留給該工作。
- **許可證連結**：皆為衛福部中醫藥司中藥許可證頁，放在「資料來源」，不使用 `data/label_links.json`。
- **與定稿的差異**：只去除 Markdown 標記，並在許可證來源名稱前加「衛福部中醫藥司中藥許可證：」；醫療內容未改。
- **醫療複核**：4 頁皆已複核；複核者「藥局衛教助手製作者」；日期 2026-12-28；依據為上述圖卡 4 張與網頁文字 v3。藥師原話：「已複核」。
- **檢查結果**：增量建置4頁成功；4頁清冊零差異；check_site.py通過；project_change_tracker.py通過（CR=CR-2026-243）；定稿408項與頁面逐項比對無遺漏；375px寬頁面、翻頁與民眾版搜尋正常；4張Logo清楚且無遮擋；基準比對 new=0、worsened=0。每頁一句既有引言由條列改為段落，以符合 check_site 格式，文字未改。首次提交 c0aa9eed 漏填本欄，由後續提交補上，網頁內容相同。
