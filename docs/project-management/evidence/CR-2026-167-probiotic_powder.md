# CR-2026-167 證據紀錄

- 範圍：既有系列 `probiotic_powder`（標題改為「益生菌與整腸藥：妙利散、表飛鳴、若元錠」，新增 tags、開啟 showFooter）於 `intestinal_powder_03` 後新增 `wakamoto_strong`、`wakamoto_probiotic` 2 頁，並設定 `related_series`（`stomach_medicine`、`japan_meds_myths` 雙向）與站內互連。
- 連帶變更的既有頁：`antibiotic_probiotic_timing`、`stomach_meds_probiotic`、`japan_meds_more_effective`（新增 `related_links` 站內互連）；`stomach_medicine`、`japan_meds_myths`（雙向 `related_series`）。
- 基準檔：`outputs/mgmt-before-20261210-0030.json`
- 素材來源：文字 `wakamoto-web-text-2026-12-09.md`（藥師 2026-12-09 定稿、查核日 2026-12-09）；圖檔 `wakamoto_strong_bottles_revised.png`、`wakamoto_probiotic_bottles_revised.png`（2026-12-10 藥瓶顏色修訂版，不含 Logo）。
- 檢查結果：增量建置通過（54 頁）；2 張新圖縮為 1080×1440 WebP 並加黑色 Logo（目視無遮擋）；手機版（390×844）驗證兩頁表格無橫向爆版、頁數 4/5 與 5/5、`all-cards.html` 系列新標題已更新；清冊新增 2 列並合併 54 頁後 `--propose` 零差異；`check_site.py` 本次無新增錯誤（僅既有 `acne`／`topics/acne.html`）；變更追蹤通過（`CR-2026-167`）；基準比對 `new=0、worsened=0`。
