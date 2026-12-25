# CR-2026-221 evidence：鳳梨酵素頁刪除不必要資訊

- 範圍：bromelain_enzyme；基準檔：`outputs/mgmt-before-20261225-bromelain.json`。
- 依據：藥師 2026-12-25 原話「鳳梨酵素這頁很多不必要的資訊，例如不得製造的許可證，就不用放在網頁了。」
- 刪除：不得製造的 5 個品項（表格、內文、FAQ、仿單連結）、許可證張數、表格內許可證字號；其餘只調整銜接用語，未新增醫療內容，圖片不變。
- 保留：炎莫—Ｅ、益腫兩份仿單仍列於頁尾資料來源，因孕婦、幼兒及禁忌族群的說明引用自這兩份仿單。
- 日期：`updatedAt` 改為 2026-12-25；未重新查核來源，`sourceCheckedAt` 不變。複核後 `needsMedicalReview` 改為 `false`，修訂歸屬移除「待藥師複核」。
- FAQ：依藥師指示刪除與內文重複的 5 題（抗凝血藥、副作用、孕婦哺乳、小孩、咖啡和酒），保留 5 題；炎莫—Ｅ、益腫來源經藥師確認保留。
- 複核：bromelain_enzyme；藥局衛教助手製作者；2026-12-25；依據為本 CR 的預覽版本。藥師原話：「1. 保留 2.要精簡 3.可以」。複核後僅刪除上述同意精簡的 FAQ，其餘內容未改。
- 檢查結果：增量建置1頁成功；清冊零差異；check_site.py通過；project_change_tracker.py通過（CR=CR-2026-221）；藥師2026-12-25發布前複核1頁，needsMedicalReview改為false、清冊登記pharmacist_reviewed；基準比對 new=0、worsened=0。
