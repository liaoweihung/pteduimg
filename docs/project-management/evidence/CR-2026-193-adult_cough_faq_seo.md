# CR-2026-193 證據：成人咳嗽 13 頁補強 FAQ 與 4 頁 SEO/AEO

- 日期：2026-12-18
- 來源定稿：`AI_doc_exchange_v3/20261217_existing_cards_muse_faq/02_content/topic04_adult_cough_faq_seo.md`（2026-12-17 藥師拍板 R01～R13 全部採用）
- 字號查核：`AI_doc_exchange_v3/20261217_existing_cards_muse_faq/01_research/tfda_inserts/topic04_成人咳嗽6藥品_字號有效性確認.md`（甘草止咳水、愛克痰、龍角散、鼻福錠、舒立效、川貝枇杷膏共 6 藥品許可證字號均查核為有效）

## 變更內容

13 頁各新增 FAQ，共 20 題，分配：

- `cough_suppressant_or_expectorant`：+2（三高藥間隔、加量換藥疑慮）
- `cough_at_night`：+2（吃藥一週仍加重、偏方疑慮）
- `cough_what_to_eat`：+1（為什麼不能吃橘子）
- `cough_phlegm_yellow_sputum`：+2（看哪科、黃綠痰就醫時機）
- `cough_dry_itchy_throat`：+2（潤喉產品、半夜乾癢咳是否代表沒效）
- `cough_persistent_see_doctor`：+1（咳三週是什麼病）
- `cough_without_cold`：+1（久咳吃胃藥沒改善）
- `brown_mixture`：+2（胸悶心臟病史、成癮疑慮與喝幾天）
- `actein_acetylcysteine`：+1（粉可否直接吃）
- `ryukakusan_cough`：+2（暫時鎮咳是否沒用、可否與慢性病藥同時含）
- `chuanbei_pipa_gao`：+2（晚上咳有效嗎、與西藥間隔）
- `peace_tablets_adult`：+1（為何開鼻福錠而非止咳藥）
- `strepsils_dry_cough`：+1（口味差異與止咳成分）

`cough_what_to_eat` 既有 FAQ「吃甜的會生痰嗎？」：依藥師指示**不修改**，維持原答案。

4 個高曝光低點擊頁另更新：

- `cough_suppressant_or_expectorant`：seoTitle、metaDescription 補一句、新增 keywords（原無此欄位）
- `cough_at_night`：同上
- `cough_what_to_eat`：同上
- `brown_mixture`：seoTitle（「喝了胸悶正常嗎」取代「一次喝多少」）、metaDescription 補一句、新增 keywords

全部 13 頁 `title`／H1／圖卡圖片不動；`updatedAt` 更新為 2026-12-18；`needsMedicalReview` 全數設為 `true`（新增醫療內容，本次無藥師當場複核紀錄，維持待複核狀態）。

## 檢查結果

- 整合前已先 commit 清掉一筆無關的未提交改動（`docs/project-management/search-tracking.md`，2026-12-18，與本次主題 4 無關），再 `git pull --ff-only`（遇分叉改用 `git rebase origin/main`，無衝突）確保工作區乾淨。
- 基準快照：`outputs/mgmt-baseline-CR-2026-193.json`（BASELINE OK）。
- `python -B build.py --incremental` 13 頁成功；13 張卡片頁面 + `all-cards.html`／`seo.json`／`sitemap.xml`／`sitemap-main.xml`／`sw.js` 同步更新，無額外系列連動。
- `cards.json`／`cards.manual.json` 確認 `cough_symptoms`、`cough_drugs` 兩系列 `showFooter` 原已為 `true`，未需變更。
- 13 頁清冊 `--propose`／`--apply-machine`／`--propose` 合併後零差異（`machine_field_proposals` 為 0）。
- `scripts/check_site.py` 全數通過。
- `scripts/project_change_tracker.py --check --range HEAD..HEAD`：19 個未提交網站檔案全數連結 CR-2026-193，無缺少管理連結。
- `git status --short`：變更範圍僅 13 張卡片頁 + `all-cards.html`、`data/card_content.json`、`docs/project-management/change-requests.csv`、`docs/project-management/page-inventory.csv`、`seo.json`、`sitemap.xml`、`sitemap-main.xml`、`sw.js`，與本次任務一致；其餘未追蹤檔案為既有無關項目。
- 頁面確認：`cards/brown_mixture.html` `<title>` 已換新 seoTitle（「喝了胸悶正常嗎」取代「一次喝多少」），新增 FAQ 內容（「喝甘草止咳水覺得胸悶…」「甘草止咳水含鴉片成分…」等）已出現在渲染後 HTML；`cards/cough_what_to_eat.html` 新增「為什麼老一輩都說咳嗽不能吃橘子？」已出現，既有「吃甜的會生痰嗎？」維持原答案未改。
- 基準比對（`outputs/mgmt-after-CR-2026-193.json`）：`new=0`、`worsened=0`、`persistent=115`（皆為既有、與本次變更無關的系統性問題）。
- 2026-12-19 使用者明確指示「Commit並push」，依 `docs/sop/06-publish.md` 作業卡 6：`git pull --ff-only`（已是最新）→ 把本 CR 的 `validation_result` 從「建置與檢查進行中」改為上述實際通過結果 → 只 `git add` 任務清單內 22 個檔案（確認 `git diff --cached --stat` 與清單一致）→ commit `6765ef7`「整合「成人咳嗽」13 頁補強 FAQ 與 4 頁 SEO/AEO CR-2026-193」→ `git push` 成功（main: f5e925c3→6765ef76）。GitHub Pages 部署需幾分鐘，上線後請藥師用手機檢查。
