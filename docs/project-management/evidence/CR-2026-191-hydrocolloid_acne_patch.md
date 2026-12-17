# CR-2026-191 evidence

- 範圍：hydrocolloid_how_to_use、hydrocolloid_apply_steps、hydrocolloid_change_steps（series:wound_dressings）、acne_patch_when_to_use、acne_patch_how_to_use、acne_patch_broken_skin（series:acne_patch_use）六頁 FAQ／SEO 補強
- 基準檔：outputs/mgmt-before-20261217-2129.json
- 素材來源：AI_doc_exchange_v3/20261217_existing_cards_muse_faq/02_content/topic02_hydrocolloid_acne_patch_faq_seo.md（藥師 2026-12-17 已確認整合，R01～R08 全部照定稿採用）
- 整合方式：執行交換區提供的 `topic02_apply_faq_seo.py`，以 url 比對 6 頁，寫入 faq、references、seoTitle、metaDescription、keywords；hydrocolloid_how_to_use 第 5 題補句（1-2）；acne_patch_how_to_use「白天可以貼嗎？可以化妝嗎？」段落依 R04 縮為一句；acne_patch_broken_skin 補 revisionCredit；needsMedicalReview 維持 true，不手改 JSON。
- 兩系列（wound_dressings、acne_patch_use）在 cards.json／cards.manual.json 已有 `"showFooter": true`（CR-2026-177 時已開啟），本次不需再改。
- 增量建置 `hydrocolloid_how_to_use hydrocolloid_apply_steps hydrocolloid_change_steps acne_patch_when_to_use acne_patch_how_to_use acne_patch_broken_skin`，連動重建 10 頁（另含 oint_choose、artficial_vs_paraffin、wound_care、wound_cover 導覽文字）。
- 經藥師同意修改 `scripts/check_site.py`：`check_wound_regrouping` 原本寫死舊 wound 群組 12 張圖的 SEO keywords 必須等於系列 tags，與本次 build.py 既有的逐頁 keywords 覆蓋功能衝突（hydrocolloid 三頁依定稿寫入逐頁 keywords）；新增 `page_content_keywords()` 比照 `build.py` 的 `card_content_keywords` 邏輯，有逐頁 keywords 時以逐頁值為準，否則沿用系列 tags。
- 檢查：清冊 `--propose`/`--apply-machine --page ...`/`--propose` 零差異；`check_site.py` 通過；`project_change_tracker.py --check --range HEAD..HEAD` 確認未提交網站檔案皆連結 CR-2026-191；`git diff --stat` 僅本次相關檔案；10 頁 HTML 逐一確認標題、摘要、FAQ、參考連結皆正確呈現；基準比對 new=0、worsened=0（persistent=115，皆既有管理債，與本次無關）。
