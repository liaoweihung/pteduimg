# CR-2026-153 兒科藥水13頁文字版重點排版修正

- 範圍：pediatric_cold_syrup（levocetirizine、triprolidine_pse、loratadine、soltan、muco、sortuss、butamirate）、ped_abx（ped_abx_01～05）、pediatric_gi_syrup（ped_gi_domperidone）
- 基準檔：outputs/mgmt-before-20261204-1305.json
- 素材來源：無新素材；藥師 2026-12-04 回報頁面文字排版跑掉並同意一次修正。只把含 Markdown 的 sections 文字改成 blocks（段落／條列），移除 ###、反引號，用字不變，醫療日期不動。
- 複核：原為 pharmacist_reviewed 的10頁依作業卡4改為待複核（soltan、muco、sortuss 原本即待複核）。
- 檢查：增量建置通過；清冊零差異；check_site 僅既有 acne 錯誤；變更追蹤通過；基準比對 new=0、worsened=0。
