# CR-2026-137 Evidence：probiotic_powder（妙利散 BM・表飛鳴－樂散）

- **範圍**：新增藥師版（`index.html`，`pharmacist_product`）系列 `probiotic_powder`（3 張：`miyarisan_bm_01`、`biofermin_r_02`、`intestinal_powder_03`），含圖片轉 WebP 加 Logo、逐頁網頁文字與食藥署仿單連結。
- **檢查基準檔**：`outputs/mgmt-before-20261201-0058.json`
- **素材來源**：`AI_doc_exchange_v2/miyarisan_biofermin_r_20261201/` 內 `miyarisan_bm_01_v3.png`、`biofermin_r_02_v2.png`、`intestinal_powder_03.png` 與 `02_網頁補充文字.md`（2026-12-01 更新；年齡界線已確認，藥師於 2026-12-01 指示確認無誤後製作網頁、檢視本機預覽並授權 commit／push）。
- **檢查結果**：增量建置 3 頁通過；3 張 Logo 目視清楚未蓋字；HTML 確認摘要／分段／兩日期／內容更新／仿單與來源連結正常；清冊 3 頁合併後 `--propose` 零差異；`check_site.py` 本次無新增錯誤（僅既有 `topics/acne.html`）；變更追蹤本地檢查通過（`CR-2026-137`）；基準比對 `new=0`、`worsened=0`。
- **醫療複核狀態**：尚待藥師複核（`needsMedicalReview: true`）。
