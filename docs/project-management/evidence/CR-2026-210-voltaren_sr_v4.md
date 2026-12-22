# CR-2026-210 服他寧 SR v4 整合

- 系列：rx_nsaid_meds；修改頁：voltaren_sr_diclofenac_sodium
- 基準檔：outputs/mgmt-before-20261222-voltaren_v4.json（BASELINE OK）
- 素材：AI_doc_exchange_v3/20261220_voltaren_sr_card final v4 + v4 PNG
- 仿單：衛署藥輸字第020895號及其他 7 款同成分長效錠（沿用 label_links）

## 檢查結果
- 增量建置通過（v4 PNG + 文字修訂一併重寫 voltaren 頁）
- 1 頁清冊 --propose 零差異（--apply-machine 更新 source_needs_medical_review、content_sha256、source_sha256、last_updated_at、last_updated_cr）
- check_site.py 通過；project_change_tracker --range HEAD..HEAD 通過
- 基準比對 new=0、worsened=0

## 複核登記（同筆 CR，依作業卡 0 第 5 步）
- 複核者：藥局衛教助手製作者
- 複核日期：2026-12-22
- 依據：本 CR 的預覽版本（AI_doc_exchange_v3/20261220_voltaren_sr_card final v4）
- card_content.json：needsMedicalReview 由 true 改為 false
- page-inventory.csv voltaren 列：medical_review_status=pharmacist_reviewed、medical_review_evidence=本檔、reviewer=藥局衛教助手製作者、review_date=2026-12-22、reviewed_content_sha256=bbb185974bc4c50891ebe4366a7b492f5b2affdf04f3d7982ca7239929112b20、review_required=no、last_human_confirmed_at=2026-12-22（review_reason 清空）
