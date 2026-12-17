# CR-2026-189 新增系列「痛風用藥」4 張圖卡

- **範圍**：新增系列 `gout_drugs`（4 頁：colchicine、allopurinol、febuxostat、benzbromarone）。
- **基準檔**：`outputs/mgmt-before-20261217-1726.json`
- **素材來源**：
  - 圖片：`AI_doc_exchange_v3/20261215_topic_discovery_batch/03_media/cards/image_prompts_20261217/gout_drug_*.png`（4 張，1086×1448，藥師拍板不調尺寸）。
  - 文字：`AI_doc_exchange_v3/20261215_topic_discovery_batch/02_content/gout_drugs/web_handoff_seo_aeo.md`（唯一定稿版本，已套用覆核報告 R03～R08、R12）。
  - 系列資訊：藥師指定系列標題「痛風用藥」、icon 😣；系列 ID `gout_drugs`（沿用頁檔名字首）；分類比照既有 `gout_uric_acid` 系列（民眾／`chronic_conditions`）。
  - 藥師定稿確認：依[獨立覆核報告](../../../AI_doc_exchange_v3/20261215_topic_discovery_batch/04_review/20261217_gout_drug_pages_review/review.md) R01～R12 全部拍板記錄（2026-12-17）。

## 檢查結果（2026-12-17）

- **增量建置**：`python -B build.py --incremental gout_drug_colchicine gout_drug_allopurinol gout_drug_febuxostat gout_drug_benzbromarone gout_causes_uric_acid_crystals` 通過（14 頁受影響：4 新頁＋ gout_uric_acid 既有 10 頁因互設 `related_series` 連帶更新頁尾）。
- **清冊合併**：`--propose`／`--apply-machine` 限頁處理 14 頁，`manual_fields_verified_unchanged: true`；最後再跑一次 `--propose` 為零差異。
- **check_site.py**：Site check passed。
- **project_change_tracker.py --check --range HEAD..HEAD**：「目前查詢範圍的網站變更都有可追溯管理連結」，無「缺少管理連結」。
- **基準比對**：`new=0`、`worsened=0`（`outputs/mgmt-before-20261217-1726.json` → `outputs/mgmt-after.json`）。
- **Logo 檢查**：4 張圖右下角裁切逐張目視，Logo 清楚可見、未蓋到文字或重要圖案（黑色 Logo，底色淺）。
- **頁面確認**：開啟 `cards/gout_drug_colchicine.html` 確認標題、摘要、分段、兩個日期、食藥署仿單連結、站內互連（卡 4／卡 5）與系列內翻頁（第 1～4 張）均正確；`gout_uric_acid` 系列頁尾已出現「相關系列：痛風用藥」連結。
- **`git diff --stat`**：僅本次相關檔案（圖片、兩份 cards JSON、`data/card_content.json`、`data/label_links.json`、`cards/*.html`、建置產生的全站檔案、`docs/project-management/` 的變更），未動到 `build.py`、`templates/`、`scripts/`、`index.html`、`public.html`。
- **尚待藥師**：手機實際操作確認、Logo 目視複核；`needsMedicalReview` 維持 `true`，待藥師另行複核（本次文字已由同一 AI 覆核並製作，建議安排一次獨立覆核）。
- **未 commit、未 push**：依規定停在工作目錄，待藥師明確要求才進行發布（作業卡 6）。

## 當場複核（2026-12-17）

- 藥師表示已複核 4 頁最後定稿版本。依作業卡 0 第 5 步，`data/card_content.json` 4 頁 `needsMedicalReview` 改為 `false`；未另要求顯示審閱狀態，故不加 `reviewStatus`。
- 預設值：複核者「藥局衛教助手製作者」、複核日期 2026-12-17、依據「本 CR 的預覽版本」。
- 重新建置（`--incremental` 同 4 頁，0 筆 HTML 變動，僅資料欄位更新）；清冊 `--propose`／`--apply-machine` 限 4 頁、最後 `--propose` 零差異；`content-relations.csv` 4 筆 `has_card` 關聯已於上階段寫入。
