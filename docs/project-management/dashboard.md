# 衛教助手網站狀態

入口 dashboard/index.html。執行 python -B scripts/build_dashboard.py 可重建；只寫 dashboard/，不改人工清冊。技術檢查沿用既有 machine_snapshot，不進行醫療內容重審。公開來源以 current 去重計數；hidden、retired另列。領域是 topics 分類，不是疾病數。專頁與工具尚未全面涵蓋其他資料庫。

2026-12-28 移除 Dashboard 自動更新工作流程。推送至 main 後不再自動提交快照或額外呼叫 Pages 建置 API。既有頁面保留最後一次發布的快照，請依頁面上的來源 SHA 與時間判讀。手動重建只更新本機檔案。

輸出只有技術摘要，noindex不是權限控制，不含私人審核者、證據全文或Google流量。清冊機械差異不等於醫療錯誤；dashboard使用本次技術檢測，不覆寫人工狀態。未註冊service worker。

2026-10-21 正式啟用：實作 e0d5dfb；Actions 39621013450 成功，自動輸出提交 5f469ee。Pages 回報 built；https://liaoweihung.github.io/pteduimg/dashboard/ 與 status.json 均 HTTP200，頁面標題為衛教助手網站狀態，來源版本 e0d5dfb。
