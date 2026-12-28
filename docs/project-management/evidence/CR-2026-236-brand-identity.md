# CR-2026-236 網站品牌識別整合（2026-12-28）

- 範圍：三個主頁頁首與導覽列共用尺寸、常用頁共用頁尾、全站 favicon／Apple／PWA 圖示、`sw.js` 品牌圖快取、來源模板（`build.py`、`scripts/site_footer.py`、`scripts/card_archive.py`）；併入社群分享預覽（`data/og-pages.json`、`scripts/build_og_images.py`、`assets/brand/og/*.png` 共 33 張及 32 個品牌頁＋16 個退出頁之 `og:image`/`twitter:image` 整合）。
- 授權：藥師於 2026-12-28 明確授權修改網站程式碼、品牌素材、OG 分享圖與必要文件，並於 Codex 獨立交叉驗收後授權收尾 commit／push。
- 基準檔：`outputs/mgmt-before-20261228-1033.json`。
- 維持不動：現行 740 頁個別衛教圖卡維持專屬分享圖；DiamondL 跨產品頁（`hub/*`、`feedback.html`）排除於藥局衛教助手 OG 模板之外；既有 SEO、`canonical`、`robots` 與醫療內容未變動。
- 素材：`docs/brand/assets/` 既有單色母圖，由 `scripts/build_brand_icons.py` 與 `scripts/build_og_images.py` 縮放產生，未重畫。
- 驗收截圖、量測與覆核紀錄：交換區 `20261228_rxaid_brand_identity/02_validation/`、`03_og_preview/`、`04_review/20261228_Codex_品牌識別獨立交叉驗收.md`（已修正 R01 規則指紋與退出頁清冊同步、R02 `topics/mom.html` `og:image:alt`）。
- 規則指紋：`rules-v2.json` 更新 page、footer、retirement、global 並記入 integration_history；756 頁清冊只變動機器欄位，人工欄位零變動。
- 既有單元測試失敗（修改前後相同）：`test_build_dates` 1 項、`test_incremental_build` 31 項（樣本缺 `favorites.html`）。
- 結果：完整建置與同步完成；現行 740 頁圖卡無變動；`build_brand_icons.py`、`build_og_images.py`、`check_site.py`、變更追蹤與圖卡快取測試通過；三頁頁首量測差異 0；常用頁 35/35、快取升級 16/16；基準比對 new=0、worsened=0。Google 搜尋、實體手機與正式站快取待發布後驗證。
