# CR-2026-256：新增女性與情緒睡眠中成藥複方系列（`tcm_women_mood`）5 張

- **範圍**：新增民眾版系列 `tcm_women_mood`（5 頁：`tcm_women_mood_overview`、`tcm_siwutang_guide`、`tcm_jiawei_xiaoyaosan_guide`、`tcm_zhongjiangtang_guide`、`tcm_yigansan_guide`）；無連帶變更的既有頁。
- **基準檔**：`outputs/mgmt-before-20261231-tcm-women-mood.json`
- **素材來源**：`AI_doc_exchange_v3/20261227_tcm_women_mood`，圖片為 `03_media/cards/` 5 張 PNG（總覽用 `tcm_women_mood_overview_noted.png`，其餘同名）；`card_text_v2.md` 加植物示意註記、`web_text_v2.md`。藥師 2026-12-31 指示「整合」。
- **仿單連結**：中將湯碎片劑（食藥署）寫入 `data/label_links.json`；中醫藥司許可證放在「資料來源」。
- **醫療複核**：5 頁，複核者「網站作者」（藥師 2026-12-31 指定署名），日期 2026-12-31，依據上述圖卡與 `web_text_v2.md`；藥師原話「確認複核」。
- **排版**：定稿文字未改；「現代研究怎麼看」與總覽「先看成因」首句改以段落呈現，兩張表格的儲存格加換行。
- **檢查結果**：增量建置5頁成功（4 張既有頁僅「接下來可以看」自動增加本系列連結：bzd_z_sleep_aids、insomnia_card03、urethritis_prevent_recurrence、vulvar_itch_cleaning）；9頁清冊零差異；check_site.py通過；project_change_tracker.py通過（CR=CR-2026-256）；定稿文字逐行比對 5 頁零缺漏；5 張 Logo 目視清楚、未遮擋；基準比對 new=0、worsened=0。藥師 2026-12-31 於提供本機預覽後指示「上架」。
