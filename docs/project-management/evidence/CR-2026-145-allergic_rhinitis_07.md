# CR-2026-145 evidence
- 範圍：allergic_rhinitis 系列尾端新增第 7 張 `allergic_rhinitis_07`（鼻噴劑分兩種：救急 vs 每天用），不重新編號；收藏編號建立 `allergic_rhinitis-0`～`-5`，新卡 `allergic_rhinitis-allergic_rhinitis_07`。
- 基準：`outputs/mgmt-before-20261202-cr144.json`（與 CR-2026-146 同一次開工、同一 commit）。
- 圖片：`AI_doc_exchange_v2/04_delivery/鼻噴劑對照/nasal_spray_01_v2.png`（1080×1440），加黑色正式 Logo 轉 WebP。
- 文字：`outputs/allergic_rhinitis_fix/c_drafts.md` 3-3 節（2026-12-02）。藥師 2026-12-02 指示依圖卡調整：「幾分鐘」改「很快」、「不會造成反彈作用」改「不會越噴越塞，但仍要照天數使用」、altText 依新圖重寫；「詳見第 5 張」改為卡片標題。參考資料沿用第 5 張（長庚、臺大×2）；仿單 021477、024654、025186。
- 修訂歸屬沿用系列「藥師規劃與審閱，AI 協助資料查核與網頁文字撰寫」。新頁待藥師複核。
- 連帶變更的既有頁：allergic_rhinitis_01～06（張數與翻頁），03、05 推薦閱讀另見 CR-2026-146。
- 建置與頁面：增量建置通過；Logo 黑色清楚未蓋字；375×812 手機版 07 頁 7/7、06→07 翻頁、FAQ 與 FAQPage、3 筆仿單、推薦閱讀 03／05 正常，無橫向溢位。
- 檢查：清冊新增 07 列並合併後提議零差異；變更追蹤通過；check_site.py 僅既有 acne 錯誤；基準比對 new=0、worsened=0。
- 編號：開工時原擬 CR-2026-144，同步遠端後發現已被 adult_cold 使用，改為 CR-2026-145；本機增量建置狀態快取因此重建（未改程式）。
