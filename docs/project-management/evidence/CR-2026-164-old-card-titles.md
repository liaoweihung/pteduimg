# CR-2026-164：舊卡頁面標題加入民眾搜尋說法

- 日期：2026-12-09
- 修改頁數：68 頁
- 另外：`img/ibuprofen_sol.webp` 的 `altText` 最後加上「（又稱伊普芬）」。
- 未改系列（不在問句對照表）：`diabetic_foot`、`elderly_skin_tear`、`over_one_oint`、`ped_fever_reducer`、`postoperative_wound`、`scar_care`、`tooth_extraction_meds`

## 新舊標題對照表

| 系列 | 圖檔 | 原標題 | 新標題 | 修改位置 |
| --- | --- | --- | --- | --- |
| dry_eye | img/dry_eye_tx.webp | 乾眼症常見治療 | 乾眼症怎麼辦？乾眼症常見治療 | cards.json + cards.manual.json |
| dry_eye | img/dry_eye_dailycare.webp | 乾眼症日常照護 | 乾眼症怎麼辦？乾眼症日常照護 | cards.json + cards.manual.json |
| Hantaviridae | img/Hantaviridae_01.webp | 漢他病毒 | 漢他病毒是什麼？預防漢他病毒關鍵是防鼠 | data/card_content.json |
| oral_hygiene | img/oral_hygiene_01.webp | 口腔清潔 | 刷牙、牙線怎麼用？漱口水怎麼選怎麼用 | data/card_content.json |
| oral_hygiene | img/oral_hygiene_02.webp | 口腔清潔 | 刷牙、牙線怎麼用？正確刷牙方式 | data/card_content.json |
| oral_hygiene | img/oral_hygiene_03.webp | 口腔清潔 | 刷牙、牙線怎麼用？牙齦流血小心牙周病 | data/card_content.json |
| oral_hygiene | img/oral_hygiene_04.webp | 口腔清潔 | 刷牙、牙線怎麼用？牙齦保健很重要 | data/card_content.json |
| oral_hygiene | img/oral_hygiene_05.webp | 口腔清潔 | 刷牙、牙線怎麼用？牙刷怎麼挑 | data/card_content.json |
| oral_hygiene | img/oral_hygiene_06.webp | 口腔清潔 | 刷牙、牙線怎麼用？牙間刷、水牙線怎麼用 | data/card_content.json |
| oral_hygiene | img/oral_hygiene_07.webp | 口腔清潔 | 刷牙、牙線怎麼用？假牙清潔很重要 | data/card_content.json |
| oral_hygiene | img/oral_hygiene_08.webp | 口腔清潔 | 刷牙、牙線怎麼用？假牙黏著劑怎麼用 | data/card_content.json |
| chinese_powder_prep | img/paste_prep_3.webp | 外用藥粉敷藥方式 | 中藥粉怎麼泡？外用藥粉敷藥方式 | cards.json + cards.manual.json |
| chinese_powder_prep | img/paste_prep_4.webp | 散劑保存與清潔 | 中藥粉怎麼泡？散劑保存與清潔 | cards.json + cards.manual.json |
| eye | img/eye_1.png | 步驟一：洗淨雙手 | 眼藥膏怎麼擦？步驟一：洗淨雙手 | cards.json + cards.manual.json |
| eye | img/eye_2.png | 步驟二：旋開瓶蓋 | 眼藥膏怎麼擦？步驟二：旋開瓶蓋 | cards.json + cards.manual.json |
| eye | img/eye_3.png | 步驟三：頭後仰，拉下眼瞼 | 眼藥膏怎麼擦？步驟三：頭後仰，拉下眼瞼 | cards.json + cards.manual.json |
| eye | img/eye_4.png | 步驟四：擠入藥膏 | 眼藥膏怎麼擦？步驟四：擠入藥膏 | cards.json + cards.manual.json |
| eye | img/eye_5.png | 步驟五：閉眼休息，按壓眼角 | 眼藥膏怎麼擦？步驟五：閉眼休息，按壓眼角 | cards.json + cards.manual.json |
| eye | img/eye_6.png | 步驟六：擦拭多餘藥膏，旋緊瓶蓋 | 眼藥膏怎麼擦？步驟六：擦拭多餘藥膏，旋緊瓶蓋 | cards.json + cards.manual.json |
| adult_diaper | img/adult_diaper_1.webp | 成人紙尿布的分類 | 成人紙尿布怎麼選？成人紙尿布的分類 | data/card_content.json |
| adult_diaper | img/adult_diaper_2.webp | 成人紙尿布怎麼挑 | 成人紙尿布怎麼選？成人紙尿布怎麼挑 | data/card_content.json |
| adult_diaper | img/adult_diaper_4.webp | 照護的小幫手 | 成人紙尿布怎麼選？照護的小幫手 | data/card_content.json |
| onitment_general | img/over_one_oint_02.webp | 藥膏一起擦 | 藥膏怎麼擦？藥膏一起擦 | data/card_content.json |
| onitment_general | img/over_one_oint_03.webp | 藥膏一起擦 | 藥膏怎麼擦？藥膏一起擦 | data/card_content.json |
| nasal | img/nasal_1.png | 步驟一：溫和清鼻腔 | 鼻噴劑怎麼噴？步驟一：溫和清鼻腔 | cards.json + cards.manual.json |
| nasal | img/nasal_2.png | 步驟二：搖勻藥瓶並朝空噴壓 | 鼻噴劑怎麼噴？步驟二：搖勻藥瓶並朝空噴壓 | cards.json + cards.manual.json |
| nasal | img/nasal_3.png | 步驟三：擺正姿勢，避免後仰 | 鼻噴劑怎麼噴？步驟三：擺正姿勢，避免後仰 | cards.json + cards.manual.json |
| nasal | img/nasal_4.png | 步驟四：交叉手噴藥，噴頭朝外側 | 鼻噴劑怎麼噴？步驟四：交叉手噴藥，噴頭朝外側 | cards.json + cards.manual.json |
| nasal | img/nasal_5.png | 步驟五：配合呼吸，蓋回瓶蓋 | 鼻噴劑怎麼噴？步驟五：配合呼吸，蓋回瓶蓋 | cards.json + cards.manual.json |
| hem_oint | img/hem_oint_1.png | 步驟一：清潔雙手並組裝藥膏 | 痔瘡藥膏怎麼擦？步驟一：清潔雙手並組裝藥膏 | cards.json + cards.manual.json |
| hem_oint | img/hem_oint_2.png | 步驟二：擠出少量藥膏潤滑注入管 | 痔瘡藥膏怎麼擦？步驟二：擠出少量藥膏潤滑注入管 | cards.json + cards.manual.json |
| hem_oint | img/hem_oint_3.png | 步驟三：左側臥並彎曲右膝 | 痔瘡藥膏怎麼擦？步驟三：左側臥並彎曲右膝 | cards.json + cards.manual.json |
| hem_oint | img/hem_oint_4.png | 步驟四：插入注入管，緩慢給藥 | 痔瘡藥膏怎麼擦？步驟四：插入注入管，緩慢給藥 | cards.json + cards.manual.json |
| hem_oint | img/hem_oint_5.png | 步驟五：撤出注入管並清潔 | 痔瘡藥膏怎麼擦？步驟五：撤出注入管並清潔 | cards.json + cards.manual.json |
| rectal | img/rec_1.png | 步驟一：洗淨並擦乾雙手 | 肛門塞劑怎麼塞？步驟一：洗淨並擦乾雙手 | cards.json + cards.manual.json |
| rectal | img/rec_2.png | 步驟二：檢查塞劑軟硬度 | 肛門塞劑怎麼塞？步驟二：檢查塞劑軟硬度 | cards.json + cards.manual.json |
| rectal | img/rec_3.png | 步驟三：拆除塞劑外包裝 | 肛門塞劑怎麼塞？步驟三：拆除塞劑外包裝 | cards.json + cards.manual.json |
| rectal | img/rec_4.png | 步驟四：潤滑塞劑尖端 | 肛門塞劑怎麼塞？步驟四：潤滑塞劑尖端 | cards.json + cards.manual.json |
| rectal | img/rec_5.png | 步驟五：側臥並彎曲上方膝蓋 | 肛門塞劑怎麼塞？步驟五：側臥並彎曲上方膝蓋 | cards.json + cards.manual.json |
| rectal | img/rec_6.png | 步驟六：將塞劑輕柔推入肛門 | 肛門塞劑怎麼塞？步驟六：將塞劑輕柔推入肛門 | cards.json + cards.manual.json |
| rectal | img/rec_7.png | 步驟七：夾緊臀部，保持側臥休息 | 肛門塞劑怎麼塞？步驟七：夾緊臀部，保持側臥休息 | cards.json + cards.manual.json |
| rectal | img/rec_8.png | 步驟八：丟棄包裝並再次洗手 | 肛門塞劑怎麼塞？步驟八：丟棄包裝並再次洗手 | cards.json + cards.manual.json |
| vaginal | img/vag_1.png | 步驟一：洗淨雙手並準備塞劑 | 陰道塞劑怎麼塞？步驟一：洗淨雙手並準備塞劑 | cards.json + cards.manual.json |
| vaginal | img/vag_2.png | 步驟二：選擇放鬆、方便置入的姿勢 | 陰道塞劑怎麼塞？步驟二：選擇放鬆、方便置入的姿勢 | cards.json + cards.manual.json |
| vaginal | img/vag_3.png | 步驟三：將藥錠推入陰道 | 陰道塞劑怎麼塞？步驟三：將藥錠推入陰道 | cards.json + cards.manual.json |
| vaginal | img/vag_4.png | 步驟四：使用衛生棉並躺下休息 | 陰道塞劑怎麼塞？步驟四：使用衛生棉並躺下休息 | cards.json + cards.manual.json |
| vag_oint | img/vag_oint_1.png | 步驟一：洗淨雙手並檢查包裝 | 陰道藥膏怎麼擦？步驟一：洗淨雙手並檢查包裝 | cards.json + cards.manual.json |
| vag_oint | img/vag_oint_2.png | 步驟二：將藥膏裝入投藥器 | 陰道藥膏怎麼擦？步驟二：將藥膏裝入投藥器 | cards.json + cards.manual.json |
| vag_oint | img/vag_oint_3.png | 步驟三：選擇姿勢並放鬆骨盆肌肉 | 陰道藥膏怎麼擦？步驟三：選擇姿勢並放鬆骨盆肌肉 | cards.json + cards.manual.json |
| vag_oint | img/vag_oint_4.png | 步驟四：置入投藥器並推入藥膏 | 陰道藥膏怎麼擦？步驟四：置入投藥器並推入藥膏 | cards.json + cards.manual.json |
| vag_oint | img/vag_oint_5.png | 步驟五：清潔投藥器並休息 | 陰道藥膏怎麼擦？步驟五：清潔投藥器並休息 | cards.json + cards.manual.json |
| Ped_abx_susp | img/Ped_abx_susp_3.png | 搖晃均勻方法 | 抗生素藥水怎麼泡？搖晃均勻方法 | data/card_content.json |
| Ped_abx_susp | img/Ped_abx_susp_4.png | 再加水到刻度線 | 抗生素藥水怎麼泡？再加水到刻度線 | data/card_content.json |
| Ped_abx_susp | img/Ped_abx_susp_5.png | 再次搖勻 | 抗生素藥水怎麼泡？再次搖勻 | data/card_content.json |
| Ped_abx_susp | img/Ped_abx_susp_6.png | 使用前要搖一搖 | 抗生素藥水怎麼泡？使用前要搖一搖 | data/card_content.json |
| Ped_abx_susp | img/Ped_abx_susp_8.png | 整合全部的步驟 | 抗生素藥水怎麼泡？整合全部的步驟 | data/card_content.json |
| artificial_tears | img/artificial_tears_1.webp | 眼睛為什麼會乾？ | 人工淚液怎麼選？眼睛為什麼會乾？ | data/card_content.json |
| artificial_tears | img/artificial_tears_4.webp | 人工淚液怎麼選？ | 人工淚液怎麼選？人工淚液怎麼選？ | data/card_content.json |
| angular_cheilitis | img/angular_cheilitis_02.webp | 單純皰疹怎麼辦？ | 嘴角破、口角炎怎麼辦？單純皰疹怎麼辦？ | cards.json + cards.manual.json |
| angular_cheilitis | img/angular_cheilitis_03.webp | 口角炎怎麼辦？ | 嘴角破、口角炎怎麼辦？口角炎怎麼辦？ | cards.json + cards.manual.json |
| tooth_extraction_daily_changes | img/tooth_extraction_weeks_1_2.webp | 1～2 週後：還有一個洞，是不是沒好？ | 拔牙後傷口每天怎麼變？1～2 週後：還有一個洞，是不是沒好？ | data/card_content.json |
| common_skin_redness_causes | img/common_skin_redness_causes.webp | 常見五種皮膚紅腫的原因 | 皮膚紅腫是什麼原因？紅疹怎麼分 | cards.json + cards.manual.json |
| common_skin_redness_causes | img/eczema_s.webp | 濕疹（皮膚發炎） | 皮膚紅腫是什麼原因？濕疹（皮膚發炎） | cards.json + cards.manual.json |
| common_skin_redness_causes | img/tinea_s.webp | 癬（黴菌感染） | 皮膚紅腫是什麼原因？癬（黴菌感染） | cards.json + cards.manual.json |
| common_skin_redness_causes | img/pus_s.webp | 膿（細菌感染） | 皮膚紅腫是什麼原因？膿（細菌感染） | cards.json + cards.manual.json |
| common_skin_redness_causes | img/hives_s.webp | 蕁麻疹 | 皮膚紅腫是什麼原因？蕁麻疹 | cards.json + cards.manual.json |
| eye_wash_solution | img/eye_wash_prepare.webp | 洗眼液使用前準備 | 洗眼液怎麼用？洗眼液使用前準備 | data/card_content.json |
| eye_wash_solution | img/eye_wash_pour_solution.webp | 洗眼液倒入洗眼杯 | 洗眼液怎麼用？洗眼液倒入洗眼杯 | cards.json + cards.manual.json |
