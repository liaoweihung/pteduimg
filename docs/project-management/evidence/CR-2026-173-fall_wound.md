# CR-2026-173 變更證據：小傷口系列追加 OK繃衛教圖卡（2 張）

- **範圍**：`series:fall_wound` 新增 `page:ok_bandage_how_to_apply`、`page:ok_bandage_joint_waterproof`（插於 `wound_oint` 之後）；同步 `seo.json` 中 `fall_wound` 既有 6 頁之 `keywords`；依藥師授權更新 `scripts/check_site.py`（`check_wound_regrouping` 改為檢查最低張數與動態總數，保留 12 個歷史收藏鍵與唯一性保護）並新增回歸測試 `tests/test_wound_regrouping.py`。
- **基準檔**：`outputs/mgmt-before-20261213-0031.json`
- **素材來源**：`AI_doc_exchange_v2/ok_bandage_20261212/ok-bandage-web-text-2026-12-12.md`（2026-12-12，藥師於 2026-12-13 確認定稿）、`ok_bandage_how_to_apply.jpg`、`ok_bandage_joint_waterproof.jpg`
- **連帶變更的既有頁**：`fall_wound` 系列既有 6 頁（`wound_when_to_seek_care`、`slipped_fall_wound`、`wound_4_soln`、`wound_oint`、`wound_tetanus`、`wound_healing_signs`），因插入新卡重算張數與上下頁導覽並同步 `seo.json` 標籤。
- **檢查結果**：
  - `python -B -m unittest tests/test_wound_regrouping.py -v`：5 項回歸測試全數通過。
  - `python -B build.py`：完整建置通過（614 頁）。
  - `python -B scripts/check_project_management.py --propose --page ...`（`fall_wound` 8 頁）：零差異。
  - `python -B scripts/check_site.py`：通過（EXIT=0）。
  - `python -B scripts/project_change_tracker.py --check --range HEAD..HEAD`：通過（`CR-2026-173`）。
  - 基準比對：`new=0, worsened=0, resolved=16`。
