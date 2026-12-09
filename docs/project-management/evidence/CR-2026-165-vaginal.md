# CR-2026-165 陰道塞劑系列換圖（vag_1～vag_4）

- 範圍：`series:vaginal`（`vag_1`、`vag_2`、`vag_3`、`vag_4`），沿用原路徑 `img/vag_1.png`～`img/vag_4.png` 換圖並疊加官方黑色 Logo。
- 基準檔：`outputs/mgmt-before-20261209-1736.json`
- 素材來源：藥師 2026-12-09 提供之 4 張 Gemini 新繪圖卡（`Gemini_Generated_Image_9gi9gl9gi9gl9gi9.jpeg`→`vag_1.png`、`lgno7plgno7plgno.jpeg`→`vag_2.png`、`108zyi108zyi108z.jpeg`→`vag_3.png`、`p6cdpjp6cdpjp6cd.jpeg`→`vag_4.png`）；藥師確認先還原 `data/card_text_web_integration_report.md` 讓建置重產，本次先換圖、暫不補 `data/card_content.json` 逐頁文字稿。
- 檢查結果：4 張黑色 Logo 位於右下角未遮字；增量建置通過（更新 `sw.js` 版本指紋與 `data/card_text_web_integration_report.md`）；清冊合併 `vag_1`～`vag_4` 後 `--propose` 零差異；`check_site.py` 僅既有 `acne` 錯誤；`project_change_tracker.py --check --range HEAD..HEAD` 通過；基準比對 `new=0`、`worsened=0`。
