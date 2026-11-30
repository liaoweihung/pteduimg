# CR-2026-132：便秘系列插入「腹樂疏與腹樂輕（Forlax）」

- 範圍：既有系列 `constipation_medicines` 在 `laxative_osmotic` 後插入 `forlax_macrogol`；同步更新 `data/label_links.json`（2 筆仿單）。插在中間，採完整建置。
- 基準檔：`outputs/mgmt-before-20261130-1316.json`
- 素材來源：藥師 2026-11-30 定稿圖卡 `腹樂疏與腹樂輕_01.png`（3:4，藥師確認採用）→ `img/forlax_macrogol.webp`；網頁文字 `腹樂疏與腹樂輕_網頁文字與SEO_2026-11-30.md`；圖卡文字 `腹樂疏與腹樂輕_圖卡定稿與製圖提示詞_2026-11-30.md`。
- 複核：`forlax_macrogol`，複核者「藥局衛教助手製作者」，2026-11-30，依據素材 `腹樂疏與腹樂輕_網頁文字與SEO_2026-11-30.md`；藥師原話：「確認已復核」。
- Logo：右下角黑色 Logo 蓋到圖卡末句「不宜長期自行使用」的「自行」二字下緣（原因：素材文字延伸進 Logo 區）；藥師 2026-11-30 回覆「接受現狀」。
- 驗證結果：完整建置通過（便秘系列 8 頁）；清冊合併後 `--propose` 零差異；`check_site.py` 本次無新增錯誤（僅既有 `topics/acne.html`）；`project_change_tracker.py --check --range HEAD..HEAD` 通過（CR-2026-132）；基準比對 `new=0`、`worsened=0`、`resolved=14`。
