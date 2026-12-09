# CR-2026-164：舊卡頁面標題加入民眾搜尋說法（含修正）

- 日期：2026-12-09
- 網頁 `<title>` 實際生效頁數：87 頁（另有 `img/ibuprofen_sol.webp` 的 `altText` 末加上「（又稱伊普芬）」）
- 修正說明：
  1. 補齊 45 頁無 `card_content` 紀錄頁面之 `seo.json`（`build.py` 實際以 `seo.json` 既有欄位為優先來源，覆寫 `cards.json` 的 `texts`）。
  2. 補改先前 `texts` 為空、標題僅存於 `seo.json` 的 19 頁（涵蓋 `Ped_susp`、`Hpylori_exam`、`Res3_ABCovid`、`bugspray`、`Osteo_tooth`、`child_height_weight`、`Champix`、`DM_damage`、`hair_wash`、`Wet_Wrap`、`Hantaviridae_02`、`over_one_oint_04`）。
  3. 指定修正：`artificial_tears_4` 改為「人工淚液怎麼選？種類與挑選重點」、`angular_cheilitis_03` 改為「嘴角破、口角炎怎麼辦？擦藥與照護」、`over_one_oint_02` 改為「藥膏怎麼擦？常見搭配注意事項」、`over_one_oint_03` 改為「藥膏怎麼擦？不同劑型的藥膏一起塗抹」，並同步 `onitment_general` 至 `cards.manual.json`。
- 仍未改的系列與原因：
  - 不在問句對照表內（7 系列）：`diabetic_foot`、`elderly_skin_tear`、`over_one_oint`（僅跨系列共用之 `02`/`03` 依指令修正）、`ped_fever_reducer`、`postoperative_wound`、`scar_care`、`tooth_extraction_meds`
  - 在對照表內但無任何頁面符合 3 項條件（皆 > 8 字且非「步驟」/數字開頭、非系列同名，8 系列）：`throat_spray`、`common_trauma_tcm`、`knee_brace_guide`、`heat_exhaustion`、`diosmin_use`、`rosacea_care`、`insomnia_sleep_aids`、`condom_use`

## 新舊網頁標題對照表

| 網頁路徑 | 原標題 | 新標題 |
| --- | --- | --- |
| cards/5_ways_stomatch.html | 保胃五招｜胃幽門螺旋桿菌檢查 | 幽門桿菌怎麼檢查？保胃五招 |
| cards/adult_diaper_1.html | 成人紙尿布的分類 | 成人紙尿布怎麼選？成人紙尿布的分類 |
| cards/adult_diaper_2.html | 成人紙尿布怎麼挑 | 成人紙尿布怎麼選？成人紙尿布怎麼挑 |
| cards/adult_diaper_4.html | 照護的小幫手 | 成人紙尿布怎麼選？照護的小幫手 |
| cards/angular_cheilitis_02.html | 單純皰疹怎麼辦？ | 嘴角破、口角炎怎麼辦？單純皰疹怎麼辦？ |
| cards/angular_cheilitis_03.html | 口角炎怎麼辦？ | 嘴角破、口角炎怎麼辦？擦藥與照護 |
| cards/artificial_tears_1.html | 眼睛為什麼會乾？ | 人工淚液怎麼選？眼睛為什麼會乾？ |
| cards/artificial_tears_4.html | 人工淚液怎麼選？ | 人工淚液怎麼選？種類與挑選重點 |
| cards/AugmentinSyrup.html | 安滅菌糖漿泡製 | 安滅菌糖漿怎麼泡？泡製及保存說明 |
| cards/bugspray_1.html | 防蚊液使用步驟 | 防蚊液怎麼選？防蚊液使用步驟 |
| cards/bugspray_2.html | 防蚊液的用藥安全 | 防蚊液怎麼選？防蚊液的用藥安全 |
| cards/bugspray_3.html | 防蚊液的成分 | 防蚊液怎麼選？防蚊液的成分 |
| cards/Champix.html | 戒必適Champix | 戒必適怎麼吃？戒菸小幫手服用指南 |
| cards/common_skin_redness_causes.html | 常見五種皮膚紅腫的原因 | 皮膚紅腫是什麼原因？紅疹怎麼分 |
| cards/DM_damage.html | 長期高血糖的危害 | 長期高血糖有什麼危害？血糖偏高的危害 |
| cards/dry_eye_dailycare.html | 乾眼症日常照護 | 乾眼症怎麼辦？乾眼症日常照護 |
| cards/dry_eye_tx.html | 乾眼症常見治療 | 乾眼症怎麼辦？乾眼症常見治療 |
| cards/eczema_s.html | 濕疹（皮膚發炎） | 皮膚紅腫是什麼原因？濕疹（皮膚發炎） |
| cards/eye_1.html | 步驟一：洗淨雙手｜眼藥膏 | 眼藥膏怎麼擦？步驟一：洗淨雙手 |
| cards/eye_2.html | 步驟二：旋開瓶蓋｜眼藥膏 | 眼藥膏怎麼擦？步驟二：旋開瓶蓋 |
| cards/eye_3.html | 步驟三：頭後仰，拉下眼瞼｜眼藥膏 | 眼藥膏怎麼擦？步驟三：頭後仰，拉下眼瞼 |
| cards/eye_4.html | 步驟四：擠入藥膏｜眼藥膏 | 眼藥膏怎麼擦？步驟四：擠入藥膏 |
| cards/eye_5.html | 步驟五：閉眼休息，按壓眼角｜眼藥膏 | 眼藥膏怎麼擦？步驟五：閉眼休息，按壓眼角 |
| cards/eye_6.html | 步驟六：擦拭多餘藥膏，旋緊瓶蓋｜眼藥膏 | 眼藥膏怎麼擦？步驟六：擦拭多餘藥膏，旋緊瓶蓋 |
| cards/eye_wash_pour_solution.html | 洗眼液倒入洗眼杯 | 洗眼液怎麼用？洗眼液倒入洗眼杯 |
| cards/eye_wash_prepare.html | 洗眼液使用前準備 | 洗眼液怎麼用？洗眼液使用前準備 |
| cards/Hantaviridae_01.html | 漢他病毒 | 漢他病毒是什麼？預防漢他病毒關鍵是防鼠 |
| cards/Hantaviridae_02.html | 防鼠是關鍵｜漢他病毒 | 漢他病毒是什麼？防鼠是關鍵 |
| cards/height_prediction.html | 身高預測｜小孩身高體重 | 小孩身高體重標準身高預測 |
| cards/hem_oint_1.html | 步驟一：清潔雙手並組裝藥膏｜痔瘡軟膏(內) | 痔瘡藥膏怎麼擦？步驟一：清潔雙手並組裝藥膏 |
| cards/hem_oint_2.html | 步驟二：擠出少量藥膏潤滑注入管｜痔瘡軟膏(內) | 痔瘡藥膏怎麼擦？步驟二：擠出少量藥膏潤滑注入管 |
| cards/hem_oint_3.html | 步驟三：左側臥並彎曲右膝｜痔瘡軟膏(內) | 痔瘡藥膏怎麼擦？步驟三：左側臥並彎曲右膝 |
| cards/hem_oint_4.html | 步驟四：插入注入管，緩慢給藥｜痔瘡軟膏(內) | 痔瘡藥膏怎麼擦？步驟四：插入注入管，緩慢給藥 |
| cards/hem_oint_5.html | 步驟五：撤出注入管並清潔｜痔瘡軟膏(內) | 痔瘡藥膏怎麼擦？步驟五：撤出注入管並清潔 |
| cards/hives_s.html | 蕑麻疹 | 皮膚紅腫是什麼原因？蕁麻疹 |
| cards/methodology_of_exam_Hp.html | 檢查方法與原理｜胃幽門螺旋桿菌檢查 | 幽門桿菌怎麼檢查？檢查方法與原理 |
| cards/nasal_1.html | 步驟一：溫和清鼻腔｜鼻噴劑 | 鼻噴劑怎麼噴？步驟一：溫和清鼻腔 |
| cards/nasal_2.html | 步驟二：搖勻藥瓶並朝空噴壓｜鼻噴劑 | 鼻噴劑怎麼噴？步驟二：搖勻藥瓶並朝空噴壓 |
| cards/nasal_3.html | 步驟三：擺正姿勢，避免後仰｜鼻噴劑 | 鼻噴劑怎麼噴？步驟三：擺正姿勢，避免後仰 |
| cards/nasal_4.html | 步驟四：交叉手噴藥，噴頭朝外側｜鼻噴劑 | 鼻噴劑怎麼噴？步驟四：交叉手噴藥，噴頭朝外側 |
| cards/nasal_5.html | 步驟五：配合呼吸，蓋回瓶蓋｜鼻噴劑 | 鼻噴劑怎麼噴？步驟五：配合呼吸，蓋回瓶蓋 |
| cards/oral_hygiene_01.html | 口腔清潔 | 刷牙、牙線怎麼用？漱口水怎麼選怎麼用 |
| cards/oral_hygiene_02.html | 口腔清潔 | 刷牙、牙線怎麼用？正確刷牙方式 |
| cards/oral_hygiene_03.html | 口腔清潔 | 刷牙、牙線怎麼用？牙齦流血小心牙周病 |
| cards/oral_hygiene_04.html | 口腔清潔 | 刷牙、牙線怎麼用？牙齦保健很重要 |
| cards/oral_hygiene_05.html | 口腔清潔 | 刷牙、牙線怎麼用？牙刷怎麼挑 |
| cards/oral_hygiene_06.html | 口腔清潔 | 刷牙、牙線怎麼用？牙間刷、水牙線怎麼用 |
| cards/oral_hygiene_07.html | 口腔清潔 | 刷牙、牙線怎麼用？假牙清潔很重要 |
| cards/oral_hygiene_08.html | 口腔清潔 | 刷牙、牙線怎麼用？假牙黏著劑怎麼用 |
| cards/Osteo_tooth_03.html | 拔牙後的風險｜骨鬆藥與拔牙 | 吃骨鬆藥可以拔牙嗎？拔牙後的風險 |
| cards/Osteo_tooth_04.html | 骨鬆藥與拔牙判斷流程 | 吃骨鬆藥可以拔牙嗎？判斷流程 |
| cards/over_one_oint_02.html | 藥膏一起擦 | 藥膏怎麼擦？常見搭配注意事項 |
| cards/over_one_oint_03.html | 藥膏一起擦 | 藥膏怎麼擦？不同劑型的藥膏一起塗抹 |
| cards/over_one_oint_04.html | 藥膏的使用｜藥膏一起擦 | 藥膏怎麼擦？不同藥膏一起擦注意重點 |
| cards/paste_prep_3.html | 外用藥粉敷藥方式｜中藥散劑怎麼調 | 中藥粉怎麼泡？外用藥粉敷藥方式 |
| cards/paste_prep_4.html | 散劑保存與清潔｜中藥散劑怎麼調 | 中藥粉怎麼泡？散劑保存與清潔 |
| cards/Ped_abx_susp_3.html | 搖晃均勻方法 | 抗生素藥水怎麼泡？搖晃均勻方法 |
| cards/Ped_abx_susp_4.html | 再加水到刻度線 | 抗生素藥水怎麼泡？再加水到刻度線 |
| cards/Ped_abx_susp_5.html | 再次搖勻 | 抗生素藥水怎麼泡？再次搖勻 |
| cards/Ped_abx_susp_6.html | 使用前要搖一搖 | 抗生素藥水怎麼泡？使用前要搖一搖 |
| cards/Ped_abx_susp_8.html | 整合全部的步驟 | 抗生素藥水怎麼泡？整合全部的步驟 |
| cards/Ps_hair_wash.html | 洗去頭皮油膏 | 頭皮藥膏怎麼洗掉？頭皮乾癬油油的藥膏怎麼洗 |
| cards/pus_s.html | 膿（細菌感染） | 皮膚紅腫是什麼原因？膿（細菌感染） |
| cards/rec_1.html | 步驟一：洗淨並擦乾雙手｜肛門塞劑 | 肛門塞劑怎麼塞？步驟一：洗淨並擦乾雙手 |
| cards/rec_2.html | 步驟二：檢查塞劑軟硬度｜肛門塞劑 | 肛門塞劑怎麼塞？步驟二：檢查塞劑軟硬度 |
| cards/rec_3.html | 步驟三：拆除塞劑外包裝｜肛門塞劑 | 肛門塞劑怎麼塞？步驟三：拆除塞劑外包裝 |
| cards/rec_4.html | 步驟四：潤滑塞劑尖端｜肛門塞劑 | 肛門塞劑怎麼塞？步驟四：潤滑塞劑尖端 |
| cards/rec_5.html | 步驟五：側臥並彎曲上方膝蓋｜肛門塞劑 | 肛門塞劑怎麼塞？步驟五：側臥並彎曲上方膝蓋 |
| cards/rec_6.html | 步驟六：將塞劑輕柔推入肛門｜肛門塞劑 | 肛門塞劑怎麼塞？步驟六：將塞劑輕柔推入肛門 |
| cards/rec_7.html | 步驟七：夾緊臀部，保持側臥休息｜肛門塞劑 | 肛門塞劑怎麼塞？步驟七：夾緊臀部，保持側臥休息 |
| cards/rec_8.html | 步驟八：丟棄包裝並再次洗手｜肛門塞劑 | 肛門塞劑怎麼塞？步驟八：丟棄包裝並再次洗手 |
| cards/Res3_ABCovid_1.html | 三合一快篩簡介 | 三合一快篩怎麼做？簡介 |
| cards/Res3_ABCovid_2.html | 快篩檢驗方式｜三合一快篩 | 三合一快篩怎麼做？快篩檢驗方式 |
| cards/Res3_ABCovid_3.html | 快篩結果怎麼看｜三合一快篩 | 三合一快篩怎麼做？快篩結果怎麼看 |
| cards/tinea_s.html | 癬（黴菌感染） | 皮膚紅腫是什麼原因？癬（黴菌感染） |
| cards/tooth_extraction_weeks_1_2.html | 1～2 週後：還有一個洞，是不是沒好？ | 拔牙後傷口每天怎麼變？1～2 週後：還有一個洞，是不是沒好？ |
| cards/treatment_of_Hpylore.html | 胃幽門螺旋桿菌檢查治療方式 | 幽門桿菌怎麼檢查？治療方式 |
| cards/vag_1.html | 步驟一：洗淨雙手並準備塞劑｜陰道塞劑 | 陰道塞劑怎麼塞？步驟一：洗淨雙手並準備塞劑 |
| cards/vag_2.html | 步驟二：選擇放鬆、方便置入的姿勢｜陰道塞劑 | 陰道塞劑怎麼塞？步驟二：選擇放鬆、方便置入的姿勢 |
| cards/vag_3.html | 步驟三：將藥錠推入陰道｜陰道塞劑 | 陰道塞劑怎麼塞？步驟三：將藥錠推入陰道 |
| cards/vag_4.html | 步驟四：使用衛生棉並躺下休息｜陰道塞劑 | 陰道塞劑怎麼塞？步驟四：使用衛生棉並躺下休息 |
| cards/vag_oint_1.html | 步驟一：洗淨雙手並檢查包裝｜陰道軟膏 | 陰道藥膏怎麼擦？步驟一：洗淨雙手並檢查包裝 |
| cards/vag_oint_2.html | 步驟二：將藥膏裝入投藥器｜陰道軟膏 | 陰道藥膏怎麼擦？步驟二：將藥膏裝入投藥器 |
| cards/vag_oint_3.html | 步驟三：選擇姿勢並放鬆骨盆肌肉｜陰道軟膏 | 陰道藥膏怎麼擦？步驟三：選擇姿勢並放鬆骨盆肌肉 |
| cards/vag_oint_4.html | 步驟四：置入投藥器並推入藥膏｜陰道軟膏 | 陰道藥膏怎麼擦？步驟四：置入投藥器並推入藥膏 |
| cards/vag_oint_5.html | 步驟五：清潔投藥器並休息｜陰道軟膏 | 陰道藥膏怎麼擦？步驟五：清潔投藥器並休息 |
| cards/Wet_Wrap.html | 濕敷療法 | 濕敷怎麼做？異位性皮膚炎的濕敷療法 |
