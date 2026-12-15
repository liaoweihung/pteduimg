# CR-2026-183：既有 6 系列追加 14 張品牌與成分衛教圖卡
- 範圍：stomach_medicine(6)、adult_bloating(2)、probiotic_powder(3)、diarrhea_drugs(1)、constipation_medicines(1)、supplement_drug_qa(1，含 bromelain_enzyme)
- 基準檔：`outputs/mgmt-before-20261215-1115.json`（BASELINE OK）
- 素材來源：20261214_gi_brand_pages_batch 定稿 14 張 PNG（2026-12-15 藥師確認定稿）與 `_synthesis/antigravity/web_seo_aeo_bundle.json`（2026-12-15）
- 藥師決議：先寫入網站不 commit/push，後續由藥師另找 AI 覆核與簽核（全部 `needsMedicalReview: true`）
- 檢查結果：增量建置 74 頁／寫入 69 頁通過；14 張 Logo 裁切全無遮擋；`--propose` 零差異；`check_site.py`（652圖）與 `project_change_tracker.py` 通過；基準比對 `outputs/mgmt-after-20261215.json` `new=0, worsened=0`。
