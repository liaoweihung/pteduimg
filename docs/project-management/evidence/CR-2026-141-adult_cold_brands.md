# CR-2026-141 evidence
- 範圍：新增藥師版系列 `adult_cold_brands`（`adult_cold_brands_01`～`08`，8 頁），只放藥師版。圖片 `04_images/brand_cards/brand_01`～`08` 的 `*_v1.png`。
- 連帶變更的既有頁：無。
- 基準：`outputs/mgmt-before-20261202-1131.json`。
- 素材資料夾：`AI_doc_exchange_v2/adult_cold_search_research_20261202/`；文字 `05_web/adult_cold_web_text_2026-12-02.md`（2026-12-02），藥師提供並指示照抄；標示「待藥師複核」，`needsMedicalReview` 保持 true。
- 修訂歸屬：藥師 2026-12-02 確認採用 AI 建議文字「藥師提供素材與定稿文字，AI 協助圖卡繪製、仿單對照與網頁文字整理；醫療內容待藥師複核」。
- 頁面 ID 採作業卡格式 `_01`；藥師同意民眾版連到 `nasal_1`、`nasal_rinse_1`、`flu_oseltamivir_01`。
- 檢查：增量建置通過；Logo 目視（brands_02 Logo 壓框線，藥師接受）；390×844 手機模擬無橫向溢位；清冊提議零差異；變更追蹤通過；`check_site.py` 僅既有 acne 錯誤；基準比對 new=0、worsened=0。
