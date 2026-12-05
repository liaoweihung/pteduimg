# CR-2026-155 勝克敏液換圖與體重劑量說明

- 範圍：page:ped_cold_cetirizine（系列 pediatric_cold_syrup）
- 基準檔：outputs/mgmt-before-20261205-2340.json
- 素材：藥師 2026-12-05 於對話提供新版圖卡 PNG（941×1672，不含 Logo）與「勝克敏液可以用體重除以四來計算劑量嗎？」定稿文字
- 處理：圖轉 WebP 加 Logo 覆蓋 img/ped_cold_cetirizine.webp；取代原「需要依體重計算嗎？」段落，FAQ 加入同題；needsMedicalReview 維持 true
- 結果：增量建置通過，頁面出現新段落與 FAQ；換圖已加 Logo，sw.js revisedImageUrls 已含新圖；清冊合併後--propose零差異；check_site.py 僅既有 topics/acne.html 錯誤；變更追蹤通過；基準比對 new=0、worsened=0；待藥師複核。
- Logo：右下角 Logo 疊在量杯底部陰影邊緣，未蓋到文字
- 複核：ped_cold_cetirizine，藥局衛教助手製作者，2026-12-05，依據本 CR 的定稿版本；藥師原話「logo is fine. skip my text reference. reviewed」；文字來源不另列參考文獻（藥師指示）
