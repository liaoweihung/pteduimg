# CR-2026-201：4 頁高曝光 0 點擊 SEO（標題、摘要、FAQ）優化

- 範圍：`gastroenteritis` 系列（`gastroenteritis_what_to_eat`、`gastroenteritis_how_long`）與 `stomach_pain_reflux` 系列（`gerd_symptoms`、`gerd_food`），共 4 頁。
- 基準檔：`outputs/mgmt-before-20261221-1046.json`
- 素材與拍板：藥師於 2026-12-21 拍板採用「建議 A」並補入 8 題對應高曝光查詢之 FAQ（答案皆取自各頁既有內文，不重畫圖卡、不改醫療內容，`needsMedicalReview` 維持 `true`，不更動醫療更新日期）。
- 30 天 GSC 基準（2026-11-20～2026-12-19，全 0 點擊）：`gastroenteritis_what_to_eat` 271 曝光/均排 7.8；`gerd_symptoms` 148 曝光/均排 6.0；`gerd_food` 125 曝光/均排 11.0；`gastroenteritis_how_long` 108 曝光/均排 11.9。
- 檢查結果：增量建置 14 頁完成；14 頁清冊 `--propose` 零差異；`check_site.py` 通過；`project_change_tracker.py` 通過（CR=CR-2026-201）；4 頁 HTML 標題／摘要／FAQ JSON-LD 確認無誤；基準比對 new=0、worsened=0。
