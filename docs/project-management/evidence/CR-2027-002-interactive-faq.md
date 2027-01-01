# CR-2027-002　圖卡頁選用「參考問題」

2027-01-01。依藥師確認的單層問答與網址錨點原型實作。基準為 a9524c360bb6a44f991aa74e2294c80aaa79e2fd。只交付共用技術，未新增任何實際衛教問答，未上線。

## 使用方式

在 `data/card_content.json` 個別圖卡的資料中，與 `faq` 同層選填以下欄位。下例只示範格式。

~~~json
{
  "interactiveFaq": [
    {"id": "first", "question": "示例問題一？", "answer": "第一題定稿答案。"},
    {"id": "second", "question": "示例問題二？", "answer": "第二題定稿答案。"}
  ]
}
~~~

- 未提供或空陣列沿用原頁。非空時，翻頁列下方、文字版前輸出靜態 details。原有 faq 留在文字版，兩組問答共用一份 FAQPage JSON-LD。問答只接受純文字，HTML 會跳脫。
- 每題 ID 以英文小寫字母起頭，其餘可用小寫英文字母、數字、底線及連字號。連結使用 #second 等片段。改順序或修訂問句時保留原 ID，避免舊連結失效。重複或保留 ID、缺漏文字、與常見問題重複的題目會阻擋建置。
- 一般進入、無效錨點都收合，有效錨點才置頂並展開。手動切換只替換網址片段，不重排、不新增瀏覽紀錄。停用 JS 仍可點開內容。沒有新增單題分享、分析事件、儲存或網路呼叫。網址片段會出現在網址列及複製的連結中，勿填個資。未驗證線上 GA4 設定。
- 圖片沿用原站顯示方式，未強制指定比例。未改既有文章、圖卡、仿單、推薦閱讀、首頁或快取邏輯。

## 驗證

- `tests/test_interactive_faq.py` 用合成問答檢查預設輸出、兩種問答共存、單用互動題、HTML 跳脫、JSON-LD、資料錯誤與文字缺漏。unittest discover 共 85 項通過。
- `tests/verify_interactive_faq.py` 在本機 Chrome 測試 320、390、1024 px，涵蓋鍵盤、手動點選、重新載入、切換錨點、無效錨點及停用 JS。未測實機。
- 隔離目錄分別用基準版與修改版完整建置。793 個比對項目無差異，含 784 個 cards HTML、根目錄 404、全域索引、兩份 sitemap、robots、sw.js、最近異動與文字整合報告。文字整合 670 成功、0 失敗。最後調整錨點重載捲動後，再逐頁比對 767 個現役及隱藏頁的記憶體輸出，全數相同。
- `tests/verify_incremental_repository.py` 驗證新增系列、既有系列追加、非相關頁保護、全域索引及重複建置零異動。`scripts/check_site.py`、`tests/verify_image_cache.cjs`、`tests/verify_pages_upgrade.cjs` 通過。
- 重驗後更新 page、global 規則指紋並保留歷史。以管理工具比對 783 列，767 列僅更新 rules_sha256，其中 738 列同步更新 checked_at。16 個退役頁、所有人工欄位及內容指紋維持原值。技術驗證不代表醫療複核。

- 同批更新 docs/material/README.md A 節的素材編輯建議。未啟用力清之頁面。此案未另存開工前報告，發布前以 a9524c36 提交前的管理報告（2027-01-01 11:41，783 頁、257 筆需求、0 錯誤）留存為 outputs/mgmt-before-CR-2027-002-a9524c36.json。比對 outputs/mgmt-after-CR-2027-002.json 通過，0 錯誤、19 提醒，基準比對 new=0、worsened=0。
