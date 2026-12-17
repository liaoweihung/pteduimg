# CR-2026-188：新增系列「痛風與尿酸」

- 範圍：新系列 `gout_uric_acid`，10 頁新卡。
- 基準檔：`outputs/mgmt-before-20261217-1500.json`
- 素材來源：
  - 文字：`C:\Users\liaow\OneDrive\文件\APP Development\衛教助手\AI_doc_exchange_v3\20261215_topic_discovery_batch\02_content\gout_web_text_seo_2026-12-17.md`（已定稿；第一節檢查紀錄不上網頁，依指示僅取第二～五節內容）
  - 圖卡：同資料夾 `03_media\cards\` 的 10 張 PNG（檔名＝頁 ID，1080×1440，不含 Logo，使用者已核對），同資料夾另有 4 張 `gout_drug_*.png`（中間素材）與 `.py`/`.md` 檔，依指示不上傳。
  - 藥師定稿確認：見素材檔「一、檢查結果」第 3 節【決定】（2026-12-17）。
- 主題／科別：`topics: chronic_conditions`、`departments: metabolism`。素材建議科別含「風濕免疫科」，但 `docs/sop/card-data.md` 的科別代碼表沒有風濕免疫科，故只填 `metabolism`，另行回報藥師。
- 食藥署仿單連結：寫入 `data/label_links.json`，網址以許可證字號組成（未上網查核）。
- revisionCredit：依指示留空，待藥師補。
- 連帶變更的既有頁：`DM_damage`、`bromelain_enzyme`、`diabetic_foot`（因新系列加入 `chronic_conditions` 主題，三頁頁尾「接下來可以看」連結隨之更新；已用 `--apply-machine` 補齊三頁機械欄位，人工欄位未變動）。
- 檢查結果：增量建置（10 新頁＋3 連帶頁）通過；`check_site.py` 通過；清冊 `--propose` 兩輪皆零差異；`project_change_tracker.py --check` 通過（無缺少管理連結）；`git diff --stat` 未動到 `build.py`/`templates/`/`scripts/`/`index.html`/`public.html`；基準比對 new=0、worsened=0。
- 頁面確認：10 頁皆可開、摘要／分段重點／兩個日期／來源連結／內容更新列齊全；4 頁（gout_flare_first_aid、colchicine_use_and_safety、urate_lowering_medicines_safety、gout_urate_lowering_long_term）有仿單連結；手機版（375px）表格可橫向捲動、不爆版；FAQPage 結構化資料有輸出；首頁搜尋「痛風」可找到系列；同系列翻頁 1/10～10/10 與頁內互連（含跨系列連到 painkiller_need_stomach_medicine、high_protein_supplement）可點擊正確。
- 外部連結：food/drug 仿單與多數參考連結以 `curl` 可開；`mcp.fda.gov.tw`（仿單查詢站）與 `ntuh.gov.tw` 低普林飲食 PDF 對 `curl` 回傳阻擋（非瀏覽器 UA），以瀏覽器打開皆正常，屬已知的機器人阻擋，非死連結。
- 待藥師：Logo 目視檢查（已由 AI 初檢 10 張裁切皆清楚無遮擋，仍需藥師確認）、科別「風濕免疫科」是否要新增分類代碼、revisionCredit 補填、醫療複核。
