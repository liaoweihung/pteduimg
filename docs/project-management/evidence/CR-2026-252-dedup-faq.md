# CR-2026-252 Evidence：既有 6 頁內文與常見問題去重及 check_site.py 自動檢查

- **範圍**：
  - `data/card_content.json` 與對應 6 頁：`hemorr_sitbath_2`、`smoking_cessation_meds_04`、`gastroenteritis_what_to_eat`、`gastroenteritis_how_long`、`gerd_symptoms`、`gerd_food`。
  - `scripts/check_site.py`：新增 `sections` 與 `faq` 相似度 **> 90%** 的嚴格檢查（失敗直接 `FAIL`）。
- **基準檔**：`outputs/mgmt-before-20261230-0047.json`
- **修正原則**：逐頁移除 `sections` 與 `faq` 之間 98%～100% 重複的段落（保留較完整的一處；步驟/三要原則保留於 `sections`、問答類保留於 `faq`），不新增或改寫任何醫療宣稱、劑量或警語；6 頁皆維持 `medical_review_status=unknown` 與原日期。
- **檢查結果**：
  - `python -B build.py --incremental ...`：6 頁建置成功（`gerd_food` 保留兩段 `<p>` 於 `sections` 以符合高信心文字模板檢核）。
  - `scripts/check_site.py`：`OK   sections and faq have no > 90% duplicates`，且全站 `Site check passed.`。
  - 清冊合併：`--apply-machine` 限頁更新 6 頁（人工欄位零變動），重跑 `--propose` 為零差異。
  - `project_change_tracker.py --check --range HEAD..HEAD`：通過（未提交 8 檔皆對應 `CR-2026-252`）。
  - 基準比對：`outputs/mgmt-before-20261230-0047.json` → `outputs/mgmt-after.json`：`Management errors: 0; warnings: 19`，`new=0、worsened=0`。
