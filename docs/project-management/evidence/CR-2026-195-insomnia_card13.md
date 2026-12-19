# CR-2026-195 evidence：insomnia_card13 貝可芬腎功能 FAQ 警語修改

- 範圍：`insomnia_medication` 系列 `insomnia_card13` 一頁，`data/card_content.json` 內「腎功能不好的人可以吃貝可芬（Baclofen／倍鬆）嗎？」FAQ 的異常嗜睡警語，其餘原文、圖片、標題、網址不動。
- 基準檔：`outputs/mgmt-before-20261219-1500.json`
- 素材來源：使用者於對話中提供定稿警語文字（取代原「若服藥後出現異常嗜睡或意識不清，應儘速回診」）；保留原文後段「切勿自行加量，也不可未經醫囑突然停藥」。不涉及藥名、劑量、適應症變更。
- 不標記為已複核（`needsMedicalReview` 維持 `true`）。

## 修改前後文字

**修改前**（該段警語）：
> 若服藥後出現異常嗜睡或意識不清，應儘速回診；

**修改後**：
> 服藥後若出現意識不清、叫不醒、呼吸困難或抽搐，請立即打 119，不要等門診。若比平常明顯嗜睡，但能正常應答、呼吸正常，請儘速聯絡開藥醫師。

其餘原文（含「切勿自行加量，也不可未經醫囑突然停藥（長期服用後突然停藥可能引發幻覺、錯亂、興奮或痙攣）。」）保留不變。

## 檢查結果
- 增量建置 `insomnia_card13` 完成（`cards/insomnia_card13.html`、`sw.js`）。
- 清冊合併：`--page insomnia_card13` propose → apply-machine → 再 propose 零差異。
- `scripts/check_site.py` 全部通過。
- `scripts/project_change_tracker.py --check --range HEAD..HEAD`：未提交變更已連結 CR-2026-195。
- `git diff --stat`：僅 `cards/insomnia_card13.html`、`data/card_content.json`、`docs/project-management/change-requests.csv`、`docs/project-management/page-inventory.csv`、`sw.js` 五檔，無不明改動。
- 頁面確認：`cards/insomnia_card13.html` 中可見 FAQ（`<h3>`/`<p>`）與 FAQPage JSON-LD 的該題答案文字一致；舊句「若服藥後出現異常嗜睡或意識不清，應儘速回診」已不存在（`grep` 計數為 0）；其餘段落、標題、圖片、網址未變。
- 基準比對：`outputs/mgmt-before-20261219-1500.json` vs `outputs/mgmt-after.json` → new=0、worsened=0（persistent=113，為既有歷史管理債，與本次無關）。
