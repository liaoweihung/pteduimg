# CR-2026-207 變更證據：新增低劑量阿斯匹靈（`low_dose_aspirin`）系列 1 張

- **範圍**：新增藥師產品系列 `low_dose_aspirin`（1 頁 `low_dose_aspirin_bokey_espin`），未改動其他系列。
- **開工基準檔**：`outputs/mgmt-before-20261222-1544.json`。
- **素材來源**：`AI_doc_exchange_v3/20261221_low_dose_aspirin/`：無 Logo PNG `03_media/cards/low_dose_aspirin_bokey_espin.png`（1080×1440）；文字 `02_content/final.md` v2.2（2026-12-22）。AI 全流程試驗，藥師 2026-12-22 確認定稿：「D4 採用北醫說法，附上來源，其他照你的做法，可以整合並上架」；成品圖檢查（`04_review/image_check_v1_2026-12-22.md`）排裝模糊等三項經藥師確認不修。
- **醫療複核狀態**：維持 `needsMedicalReview: true`（藥師未表示已複核）。
- **整合備註**：網頁「產品與仿單」表格取官方品名、劑型規格、許可證字號 3 欄，TFDA 直連改由 `data/label_links.json` 仿單連結呈現；首頁「最近新增」只收民眾系列，本系列為藥師產品系列，未列入屬正常。
- **檢查結果**：增量建置 1 頁成功；清冊 `--apply-machine`／`--propose` 零差異；`check_site.py` 通過；`project_change_tracker.py --check --range HEAD..HEAD` 通過（CR=CR-2026-207）；WebP 右下角黑色透明 Logo 目視清晰無遮擋；本機預覽頁面、1/1 翻頁與首頁列表正常；基準比對 `new=0、worsened=0`（基準檔 `outputs/mgmt-before-20261222-1544.json`）。
