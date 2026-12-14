# 分類代碼對照表

系列資料（cards.json、cards.manual.json）的分類欄位只能使用本表的代碼，自行編造的代碼不會生效。

**每個系列都要同時填兩種分類（2026-12-14 起）**：主題 `topics` 與科別 `departments`，兩種都可以填多個，第一個主題視為主要主題（圖卡頁最下方「接下來可以看」照順序列出）。民眾系列與藥師系列都要填；`site_guide` 不填。

- 民眾版（public.html）用 `topics` 做「依主題瀏覽」，只列 `public_education` 系列。
- 藥師版（index.html）用 `departments` 做「依科別瀏覽」；選了科別時，同科別的民眾系列也會列在「可給民眾看的衛教圖卡」。
- 主題頁（`topics/` 底下）的分類寫在 public.html 與 index.html 的 `topicHubs` 清單。

**命名規則**：主題名稱盡量 4 個字，做不到才用 3 或 2 個字；症狀類直接用症狀名。新增分類需要修改首頁程式與 build.py，屬於改程式，須先經藥師同意，不能只改本表。

## 主題（`topics`）

| 代碼 | 主題 |
|---|---|
| `skin_wound` | 皮膚問題 |
| `wound_care` | 傷口疤痕 |
| `acne` | 痘痘粉刺 |
| `eyes` | 眼睛保健 |
| `oral_health` | 口腔牙齒 |
| `throat` | 感冒相關 |
| `gastrointestinal` | 腸胃不適 |
| `elimination_care` | 排便肛門 |
| `infectious_diseases` | 傳染疾病 |
| `infant_care` | 兒童照護 |
| `pregnancy` | 懷孕哺乳 |
| `elderly_care` | 長者照護 |
| `chronic_conditions` | 慢性疾病 |
| `sleep` | 睡眠問題 |
| `sports_injury` | 運動關節 |
| `insect_repellent` | 中暑蚊蟲 |
| `travel_medication` | 出國旅遊 |
| `medication_basics` | 藥品雜問 |
| `intimate_health` | 私密相關 |
| `smoking_cessation` | 戒菸相關 |

民眾版「依主題瀏覽」：「最近新增」最前，接著固定 4 個熱門主題（腸胃不適、感冒相關、皮膚問題、痘痘粉刺，寫在 public.html 的 `PINNED_TOPIC_IDS`），其餘隨機。

## 科別（`departments`）

| 代碼 | 科別 |
|---|---|
| `family_medicine` | 家醫科 |
| `pediatrics` | 兒科 |
| `gastroenterology` | 腸胃科 |
| `colorectal_surgery` | 大腸直腸外科 |
| `general_surgery` | 外科 |
| `plastic_surgery` | 整形外科 |
| `orthopedics` | 骨科／復健科 |
| `ent` | 耳鼻喉科 |
| `ophthalmology` | 眼科 |
| `dermatology` | 皮膚科 |
| `obstetrics_gynecology` | 婦產科 |
| `urology` | 泌尿科 |
| `chest_medicine` | 胸腔內科 |
| `cardiology` | 心臟血管科 |
| `metabolism` | 新陳代謝科 |
| `psychiatry` | 身心科 |
| `infectious_disease` | 感染科 |
| `dentistry` | 牙科 |
| `chinese_medicine` | 中醫 |
| `pharmacy_general` | 藥事通用 |

`pharmacist_general` 用於一般藥事衛教，`pharmacist_product` 用於特定產品衛教。
