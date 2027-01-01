# 兒科藥水劑量查詢測試證據（CR-2027-001）
- 可重跑：`node --test tests/ped-dose/core.test.cjs`（15/15，預期值手算）、`node --test tests/ped-dose/page.test.cjs`（14/14）、`node tests/ped-dose/build-static.cjs --check`（同步）。
- 瀏覽器：Chrome，320／360／390／1280 px。無水平捲動、無主控台錯誤，鍵盤可操作。
- 代表案例：安佳熱 4 歲每次 5～7.5 mL；依普芬 4 歲 16 kg 每次 4～8 mL（39°C 以下 4、以上 8）、一天最多 32 mL；胃利空 10 歲 50 kg 換算超過成人 10 mL，只顯示警示。
- 新舊版比對 最終版 6,734 組：6,124 組相同、595 組為預期修正、15 組只改提示文字，無用量數字變動。
- 隱私：攔截 dataLayer、網路請求、網址與 localStorage，均無體重、處方或計算值。
- 未做：實體手機、官方仿單 PDF 重新直讀（食藥署網站停機）、藥師複核。
