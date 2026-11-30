# CR-2026-135：主力兒科藥水 6 頁 SEO 與 FAQPage AEO 補齊

- 範圍：`pediatric_cold_syrup`（`ped_cold_guaphen_syrup`、`ped_cold_exdila_liquid`、`ped_cold_peace_syrup`、`ped_cold_cetirizine`）與 `ped_fever_reducer`（`antiphen`、`ibuprofen_sol`），共 6 頁。
- 基準檔：`outputs/mgmt-before-20261130-1730.json`
- 素材來源：全部擷取自各頁 `data/card_content.json` 既有 `summary` 與 `sections` 原文，不改醫療事實與日期；藥師於 2026-11-30 確認草稿 `pediatric_syrup_aeo_seo_draft.md` 定稿。
- 複核處理：`antiphen`、`ibuprofen_sol` 原為 2026-11-23 已複核，因新增 `faq` 使內容指紋變動，依作業卡 4 先改為待藥師重新複核並保留歷史紀錄。
- 驗證結果：增量建置 22 頁通過；6 頁 HTML 確認輸出可見常見問題與 4 題 `FAQPage` JSON-LD；清冊 22 頁合併後 `--propose` 零差異；`check_site.py` 無新增錯誤（僅既有 `topics/acne.html`）；`project_change_tracker.py --check --range HEAD..HEAD` 通過（CR-2026-135）；基準比對 `new=0`、`worsened=0`、`resolved=4`。
