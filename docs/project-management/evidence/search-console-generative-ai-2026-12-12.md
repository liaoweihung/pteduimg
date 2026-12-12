# Google 生成式 AI 搜尋（AI Overviews / AI Mode）成效分析報告（2026-12-12）

## 1. 觀測基本資訊

- **觀測日期**：2026-12-12
- **Search Console 資源**：`https://liaoweihung.github.io/` 與 `https://liaoweihung.github.io/pteduimg/`（兩者數據完全一致，所有有曝光頁面均位於 `/pteduimg/` 下）
- **資料來源與查詢方式**：因現有 `google-search-console` MCP 的 `search_analytics` 工具尚未支援 `scope` 參數，本次以本機 ADC 憑證直接呼叫 Search Console API `POST https://searchconsole.googleapis.com/webmasters/v3/sites/{siteUrl}/searchAnalytics/query`（`type="web"`，分別查詢 `scope="generativeAi"` 與 `scope="overall"`，`dimensions=["page"]`，`rowLimit=1000`）。
- **查詢區間**：
  - 歷史全期（自 Google 開放 `generativeAi` 資料首日起）：`2026-05-18` ～ `2026-12-10`
  - 最近 28 天：`2026-11-12` ～ `2026-12-10`
- **指標限制與解讀邊界**：
  - `scope="generativeAi"` 僅回傳 `impressions`、`clicks`、`ctr`，不提供 `query` 維度與平均排名。
  - 此報表為 Google Search Console 生成式 AI 搜尋觀測，不替代逐題人工實測引用或 ChatGPT 等外部 AI 平台流量證據。

---

## 2. 全站總覽（`generativeAi` vs. `overall`）

| 統計區間 | 範圍（`scope`） | 曝光數 | 點擊數 | 平均 CTR | AI 佔全站比例 |
| :--- | :--- | ---: | ---: | ---: | :--- |
| **自 2026-05-18 起**（2026-05-18 ～ 2026-12-10） | `generativeAi` | 2,281 | 208 | **9.12%** | 曝光佔 17.5%、**點擊佔 57.5%** |
| | `overall`（全站） | 13,049 | 362 | 2.77% | — |
| **最近 28 天**（2026-11-12 ～ 2026-12-10） | `generativeAi` | 2,040 | 194 | **9.51%** | 曝光佔 18.0%、**點擊佔 60.4%** |
| | `overall`（全站） | 11,331 | 321 | 2.83% | — |

**觀測重點**：
- 全站共有 **59 頁**（近 28 天為 **56 頁**）出現 `generativeAi` 曝光。
- 近 90% 的 AI 搜尋曝光與點擊集中在最近 28 天。
- 生成式 AI 搜尋平均 CTR（9.12%～9.51%）約為全站整體平均 CTR（2.77%～2.83%）的 **3.3 倍**，已成為網站最主要的搜尋點擊來源。

---

## 3. 生成式 AI 搜尋 Top 15 頁面（依 AI 曝光由高到低）

> 統計區間：`2026-05-18` ～ `2026-12-10`（右欄併列最近 28 天 `2026-11-12` ～ `2026-12-10` 表現）

| 排名 | 頁面（`/pteduimg/cards/...`） | 主題 | AI 曝光 | AI 點擊 | AI CTR | 近 28 天曝光 / CTR |
| ---: | :--- | :--- | ---: | ---: | ---: | :--- |
| 1 | `ped_cold_secorine.html` | 息咳寧糖漿 | 1,019 | 99 | 9.72% | 951 / 10.09% |
| 2 | `ped_cold_guaphen_syrup.html` | 咳酚糖漿 | 280 | 31 | 11.07% | 212 / 13.68% |
| 3 | `ped_cold_exdila_liquid.html` | 息咳液 | 238 | 29 | 12.18% | 185 / 11.89% |
| 4 | `adult_cold_brands_03.html` | 伏冒熱飲散（一般） | 101 | 6 | **5.94%** | 101 / 5.94% |
| 5 | `antiphen.html` | 安佳熱糖漿 | 68 | 4 | **5.88%** | 68 / 5.88% |
| 6 | `biofermin_r_02.html` | 表飛鳴 R | 64 | 7 | 10.94% | 64 / 10.94% |
| 7 | `ibuprofen_sol.html` | 依普芬口服懸液 | 53 | 2 | **3.77%** | 52 / 3.85% |
| 8 | `hydrocolloid_how_to_use.html` | 人工皮用法 | 52 | 4 | 7.69% | 49 / 8.16% |
| 9 | `ped_cold_peace_syrup.html` | 鼻福糖漿 | 46 | 5 | 10.87% | 33 / 12.12% |
| 10 | `miyarisan_bm_01.html` | 妙利散 | 41 | 4 | 9.76% | 41 / 9.76% |
| 11 | `ped_cold_cetirizine.html` | 勝克敏液 | 40 | 5 | 12.50% | 34 / 14.71% |
| 12 | `over_one_oint_01.html` | 兩種藥膏一起擦 | 32 | 0 | **0.00%** | 23 / 0.00% |
| 13 | `japan_otc_drug_classification.html` | 日本藥品分級 | 27 | 0 | **0.00%** | 27 / 0.00% |
| 14 | `acne_patch_when_to_use.html` | 痘痘貼適用時機 | 23 | 1 | **4.35%** | 未進前 15 |
| 15 | `motion_sickness_meds_2.html` | 兒童暈車糖漿 | 21 | 1 | **4.76%** | 21 / 4.76% |

---

## 4. 高 AI 曝光但點擊率偏低頁面診斷（CTR < 6%，對照全站 AI 平均 9.12%）

### 觀測事實與可能原因

| 頁面 | AI 曝光 / 點擊 / CTR | 實際檢視頁面結構與文案之觀測 | 可能導致低 CTR 的原因（推論） |
| :--- | :--- | :--- | :--- |
| `adult_cold_brands_03.html` | 101 / 6 / 5.94% | `metaDescription` 與 FAQ 完整列出每包成分、24 小時上限 4 包及與加強配方差異 | AI 摘要直接完整回答，形成零點擊滿足 |
| `antiphen.html` | 68 / 4 / 5.88% | 內建藥師圖卡與線上計算機按鈕，但原 `seoTitle` / `metaDescription` 未提及 | 高競爭兒科退燒詞，未凸顯「圖卡＋計算機」差異化 |
| `ibuprofen_sol.html` | 53 / 2 / 3.77% | 原 `metaDescription` 與 FAQ 直接給出 0.25 / 0.5 mL 公式，未提及圖卡與計算機 | 高競爭詞且公式在摘要即被劇透，缺乏點擊核對誘因 |
| `over_one_oint_01.html` | 32 / 0 / 0.00% | **缺少 `FAQPage` JSON-LD**（2026-09-27 舊版）；GA `page_title` 仍為「藥膏的使用」；摘要寫「沒有固定通則」 | 缺少結構化 FAQ 與具體塗抹情境鉤子 |
| `japan_otc_drug_classification.html` | 27 / 0 / 0.00% | 摘要完整寫出三類定義與帶回台灣上限（每種 12 個、合計 36 個） | 純事實定義題被 AI 摘要一句話解答完畢 |
| `acne_patch_when_to_use.html` | 23 / 1 / 4.35% | **缺少 `FAQPage` JSON-LD**；摘要已給出「白頭可貼、紅腫深層效果有限」結論 | 缺少 FAQ 結構化資料與外觀圖卡比對誘因 |
| `motion_sickness_meds_2.html` | 21 / 1 / 4.76% | 摘要已完整寫出分齡 mL 數與出發前 30～60 分鐘；標題偏長 | 標題在引用卡片易被截斷，且核心數字已在摘要講完 |

---

## 5. 優化行動與交接清單（供後續 AI 追蹤／接手）

### 已完成
- **兒科退燒藥 2 頁差異化切角（`CR-2026-170`，commit `128baa9`）**：
  - 已更新 `antiphen.html` 與 `ibuprofen_sol.html` 的 `seoTitle`、`metaDescription`，突出頁面既有的「藥師衛教圖卡」與「線上體重劑量計算機」，並強化交替退燒、同成分避雷（舒抑痛／馬蓋先）與嘔吐脫水警訊切角。
  - 已於 2026-12-12 完成藥師複核與推送。建議於 **2026-12-26 後**（至少觀察 14～28 天）重跑 `scope="generativeAi"` 追蹤這兩頁 CTR 變化。

### 待處理優先項目
1. **補齊缺少的 `FAQPage` JSON-LD**：
   - `over_one_oint_01.html`（並同步修正舊版 GA `page_title`、補強常見藥膏併用情境與 FTU 圖解切角）
   - `acne_patch_when_to_use.html`（強化「4 種痘痘外觀判斷圖卡」與更換時機點擊誘因）
2. **改善零點擊劇透型頁面之 `seoTitle` / `metaDescription`**：
   - `adult_cold_brands_03.html`：主打「一般 vs. 加強配方成分對照表」與「含 acetaminophen 感冒藥不可重複避雷」。
   - `japan_otc_drug_classification.html`：主打「包裝 `[2]` / `(2)` 標示圖解」與「旅日購藥行前核對清單」。
   - `motion_sickness_meds_2.html`：精簡標題至前 25 字內聚焦核心，主打「6 歲以下替代方案」與「感冒／過敏藥併用禁忌表」。

> **提醒**：後續修改任何圖卡頁面時，請先讀 `AGENTS.md`、`docs/sop/00-common.md` 與 `docs/sop/04-edit-card-page.md`，所有文案調整須先由藥師定稿，不直接修改 `cards/*.html`。
