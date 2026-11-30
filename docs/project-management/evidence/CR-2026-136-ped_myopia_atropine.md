# CR-2026-136：新增兒童近視阿托平眼藥水系列 ped_myopia_atropine（4 張）

- 範圍：新系列 `ped_myopia_atropine`（public_education，topics：eyes），頁 `ped_myopia_atropine_01`～`_04`。連帶變更的既有頁：`artificial_tears` 系列（互設 related_series）。
- 基準檔：`outputs/mgmt-before-20261130-2352.json`
- 圖片：`AI_doc_exchange_v2/04_delivery/兒童近視阿托平眼藥水/01_阿托平產品與濃度.png`～`04_用藥不適與就醫警訊.png`（1086×1448，2026-11-30 定稿）。
- 文字：同資料夾 `圖卡文字稿.md` 及 `AI_doc_exchange_v2/ped_oseltamivir_atropine_20261124/02_final/ped_eye_atropine_drops.md`（資料查核日期 2026-11-24），藥師 2026-11-30 確認上架並指示補齊 SEO、關鍵字、FAQ 與仿單連結。
- 修訂歸屬：藥師選定「藥師提供並確認圖卡與網頁文字；AI 依仿單協助整理」。
- 複核：藥師於本機草稿預覽確認可上架（未明確表示已完成醫療複核），維持 `needsMedicalReview: true`、`review_required: yes` 待藥師複核。
- Logo：4 張皆自動選用黑色 Logo，目視清楚且未遮蓋文字或重要圖案。
- 驗證結果：增量建置 16 頁通過；HTML 確認摘要、分段、兩日期、內容更新列、18 筆仿單連結與 FAQPage JSON-LD 正常；清冊 16 頁合併後 `--propose` 零差異；`check_site.py` 本次無新增錯誤（僅既有 `topics/acne.html`）；`project_change_tracker.py --check --range HEAD..HEAD` 通過（CR-2026-136）；基準比對 `new=0`、`worsened=0`、`resolved=24`。
