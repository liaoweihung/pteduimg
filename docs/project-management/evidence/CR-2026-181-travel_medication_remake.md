# CR-2026-181 Evidence

- 範圍：travel_medication 系列 10 張既有圖卡換圖、換文字、調整排列順序
- 基準檔：outputs/mgmt-before-20261215-1500.json
- 素材來源：交付資料夾 `20261214_travel_medication/02_content/web_v1/`
  - 圖片：cards_v5_revised.zip（12 張 PNG，含 C04 七格藥盒修訂版、C12 海關制服修訂版），SHA256 全數驗證通過
  - 文字：pages.json（V1 定稿）、web_text.md（同版審閱稿）
  - 藥師 2026-12-15 採用本版
- 連帶變更：系列 steps 重新排列、favorite_keys 建立、texts 移除
- 建置結果：build.py 完整建置 638 頁（+2 新頁）；check_site.py 通過；project_change_tracker --check 通過；清冊 --propose 零差異
- 基準比對：new=0、worsened=0、persistent=85（皆歷史既存）
- Logo 檢查：12 張圖片右下角 Logo 清楚可見
- 瀏覽器驗證：C01(1/12)、C04(4/12)、C07(7/12)、C11(11/12) 頁面內容與導覽正確
