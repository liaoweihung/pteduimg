# CR-2026-250 Evidence：洗鼻器系列做法 A（總覽頁升級與 SEO/AEO 補強）

- **範圍**：`series:nasal_rinse` 6 頁（`nasal_rinse_1`～`nasal_rinse_6`），依藥師 2026-12-29 指示採「做法 A」。
- **基準檔**：`outputs/mgmt-before-20261229-2342.json`
- **改動內容**：
  - `nasal_rinse_1`：升級為系列總覽頁（`expandText: true`、補強 `seoTitle`/`metaDescription`、新增「各步驟圖卡導覽」段落、`related_links` 連向分頁 2～6、`faq` 6 題）。
  - `nasal_rinse_2`～`nasal_rinse_6`：開啟 `expandText: true`，並將各頁既有 Q&A 段落結構化為 `faq`（自動產生 `FAQPage` JSON-LD）。
- **醫療內容與日期**：全部文字與 FAQ 均整理自既有 `data/card_content.json`（`nasal_rinse_1`～`6`），未新增或改寫任何醫療宣稱、劑量、溫度或警語；`updatedAt`、`sourceCheckedAt`、`revisionCredit` 維持原值 `2026-10-09`，醫療複核狀態維持未簽核。
- **檢查結果**：
  - `python -B build.py --incremental nasal_rinse_1 ... nasal_rinse_6`：成功（6 頁寫入，無 warning）。
  - HTML 檢核：`nasal_rinse_1`（1,252 字、`expandText=open`、`FAQPage`、`related_links`）、`nasal_rinse_2`（839 字）、`nasal_rinse_3`（815 字）、`nasal_rinse_4`（596 字）、`nasal_rinse_5`（629 字）、`nasal_rinse_6`（863 字）均具備預設展開文字與 `FAQPage` JSON-LD。
  - 清冊合併：`--apply-machine` 限頁更新 6 頁（人工欄位零變動），重跑 `--propose` 為零差異。
  - `check_site.py`：通過（`Site check passed.`）。
  - `project_change_tracker.py --check --range HEAD..HEAD`：通過（未提交 10 檔皆對應 `CR-2026-250`）。
  - 基準比對（`outputs/mgmt-before-20261229-2342.json` → `outputs/mgmt-after.json`）：`Management errors: 0; warnings: 19`，`new=0、worsened=0、resolved=0`。
