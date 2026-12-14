# CR-2026-180 逐頁 keywords 改由 card_content.json 提供（方案 A）

- 範圍：經藥師同意修改 build.py、scripts/check_site.py、docs/sop/01-new-series.md、docs/material/README.md（outputs/plan-a-keywords/ 的 patch）；migrate_keywords.py 把 42 頁 keywords 寫入 data/card_content.json；47 頁改用既有逐頁研究關鍵字（outputs/plan-a-keywords/planA-keyword-changes.md）。
- 基準檔：outputs/mgmt-before-20261214-1707.json
- 素材來源：藥師已準備好的 patch、migrate_keywords.py、keywords_plan.json、planA-keyword-changes.md（2026-12-14），網站作業未改寫內容。
- 檢查結果（2026-12-14，未通過，待藥師決定）：migrate_keywords.py 寫入 42 頁；完整建置通過，HTML 變動正好是 planA 的 47 頁且只改 keywords；89 頁清冊合併後零差異；check_site.py 通過（含「card_content.json uses only fields the site reads」）；變更追蹤通過；wart、drug_weight_gain_2、ped_myopia_atropine_01 的 meta 與 JSON-LD keywords 一致。
- 基準比對 new=551、worsened=0（outputs/mgmt-after.json）：543 頁 rules_sha256 漂移＋rules-v2 page 領域漂移（build.py 改動）；7 頁已複核頁（ped_cold_cetirizine、secorine、guaphen_syrup、levocetirizine、triprolidine_pse、loratadine、butamirate）因 card_content.json 加入 keywords，content_sha256 改變，複核變為 stale。
- 當場複核（2026-12-14）：上述 7 頁，複核者藥局衛教助手製作者，依據為本 CR 版本（card_content.json 只新增 keywords，其餘欄位未動）；藥師原話：「只加 keywords，照舊登記複核」。
- 規則指紋（藥師同意「照 CR-177 做」）：rules-v2.json 只更新 page 領域並記入 integration_history（source_revision 2980bf98）；以 --apply-machine 刷新 543 頁 rules_sha256（4 頁既有漂移不動）。重跑：清冊零差異、check_site.py 與變更追蹤通過、基準比對 new=0、worsened=0。
