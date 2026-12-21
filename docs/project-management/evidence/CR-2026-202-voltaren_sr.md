# CR-2026-202 服他寧 75 毫克長效錠（Voltaren SR）插入 rx_nsaid_meds 第 4 張

## 範圍
- 系列：`rx_nsaid_meds`（處方消炎止痛藥）
- 新頁：`voltaren_sr_diclofenac_sodium`（第 4 張，排在 cataflam／celebrex／arcoxia 之後）
- 連帶變更的既有頁：`cataflam_diclofenac_oral`（補上本頁的反向推薦閱讀）

## 基準檔
`outputs/mgmt-before-20261221-voltaren.json`（BASELINE OK）

## 素材來源
- 交換區：`AI_doc_exchange_v3/20261220_voltaren_sr_card`（BRIEF.md）
- 文字定稿：`02_content/final.md`（final v3 精簡版，藥師 2026-12-21「精簡版 OK」拍板）
- 圖檔：`03_media/cards/voltaren_sr_diclofenac_sodium.png`（1080×1440，無 Logo；藥師 2026-12-21 於交換區會話中確認食藥署外盒、排裝、藥錠參考圖與現有包裝一致）
- 仿單：衛署藥輸字第020895號（2026-12-21 查詢有效至 2030/04/28，網頁版仿單存 `01_research/tfda_inserts_20261221/`）

## 檢查結果
- 增量建置：`python -B build.py --incremental voltaren_sr_diclofenac_sodium cataflam_diclofenac_oral` → 4 頁重寫（cataflam、celebrex、arcoxia、voltaren_sr）。
- 清冊合併：對 4 頁 `--apply-machine`（cataflam `last_updated_at/last_updated_cr/content_sha256/source_sha256/checked_at`；celebrex、arcoxia 僅 `source_sha256/checked_at`），之後 4 頁 `--propose` 零差異。voltaren_sr 新頁已依作業卡 1 第 8 步手動欄位加入清冊。
- `scripts/check_site.py`：通過。
- `scripts/project_change_tracker.py --check --range HEAD..HEAD`：通過（有需求紀錄；CR=CR-2026-202）。
- `git diff --stat`：除本次相關檔案外，`docs/project-management/search-tracking.md` 另有既有未提交改動（非本次工作，提交時不納入）。
- 基準比對：`outputs/mgmt-after.json` → new=0, worsened=0, persistent=108（歷史管理債，未因本次變動增加）。

