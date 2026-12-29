# CR-2026-251 Evidence：洗鼻器系列內文與常見問題去重

- **範圍**：`series:nasal_rinse` 全部 6 頁（`nasal_rinse_1`～`nasal_rinse_6`）。
- **問題**：`CR-2026-250` 將既有 Q&A 複製到 `faq` 欄位時未移除 `sections` 中相同段落，導致網頁版面中內文與「常見問題」區塊重複顯示相同文字。
- **基準檔**：`outputs/mgmt-before-20261230-0029.json`
- **修正原則**：逐頁移除 `sections` 與 `faq` 之間的重複段落，確保每一段原有衛教文字**只出現一次**（不遺漏任何警語、數值或敘述）；`updatedAt`、`sourceCheckedAt`、`revisionCredit` 維持原值 `2026-10-09`，醫療複核狀態維持未簽核。
- **檢查結果**：
  - `python -B build.py --incremental nasal_rinse_1 ... nasal_rinse_6`：成功（6 頁寫入，無 warning）。
  - 去重檢核：6 頁 `sections` 與 `faq` 標題／內文重複皆為 `set()`（0 重複）。
  - 清冊合併：`--apply-machine` 限頁更新 6 頁（人工欄位零變動），重跑 `--propose` 為零差異。
  - `check_site.py`：通過（`Site check passed.`）。
  - `project_change_tracker.py --check --range HEAD..HEAD`：通過（未提交 8 檔皆對應 `CR-2026-251`）。
  - 基準比對（`outputs/mgmt-before-20261230-0029.json` → `outputs/mgmt-after.json`）：`Management errors: 0; warnings: 19`，`new=0、worsened=0、resolved=0`。
