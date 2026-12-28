# 藥局工具與 Hub 維護規範

新增、修改、更名、移動、退出或移除藥局工作工具時，操作前讀完本檔。醫藥計算器及含計算或判讀邏輯的工具，另依 [醫藥計算器工作規範 v1.0](medical-calculator-guide-v1.md) 處理醫療來源、交接包、驗證與手機版面。所有本機路徑以 pteduimg 根目錄為準。技術與 Git 規範見 [建置與發布](site-build-and-release.md)，管理紀錄見 [專案管理 SOP](project-management/README.md)。

## Pharmacy Tool Pages and Hub Synchronization

Hub 於 2026-12-28 整合進本 repo 的 `hub/` 資料夾，網址為 `https://rxaid.tw/hub/`（CR-2026-234）。工具與 Hub 在同一次修改中更新，不再分兩個 repo 同步。

新增、修改、更名、移動、退出或移除藥局工作工具時，同一次作業要檢查 Hub：

- `hub/pharmacy-tools.html` 是獨立的工具目錄。`hub/index.html` 只放目錄入口，`藥局工作用工具` 維持在最後一項，緊接 `藥師自我學資料分享` 之後，不在 Hub 首頁嵌入工具清單。
- `hub/feedback.html` 是全站共用的意見回饋表單，以 `?source=` 記錄來源。根目錄的 `feedback.html` 只負責轉址。
- Hub 連到主站工具時用 `../` 相對路徑，並保留 `../web/` 等子路徑。新的公開工具要加入目錄；既有工具要核對名稱、說明、網址、順序、是否可用，以及畫面上的工具總數。未公開的原型或隱藏工具不自動列入。
- 工具的返回連結指向 `hub/pharmacy-tools.html`。HTML 頁面用相對路徑；共用 JavaScript 用 `/hub/` 開頭，因為 `web/` 子資料夾的頁面也會載入。`calc.html` 的工具目錄連結一併檢查。
- 檢查 Hub 首頁入口、完整工具目錄、各工具連結與返回導覽。工具修改不需動 Hub 時，回報已檢查且一致。
- 舊網址 `https://liaoweihung.github.io/hub/` 由 `https://github.com/liaoweihung/hub.git` 提供轉址，並清除舊 `/pteduimg/` 快取。該 repo 不再放內容，本機工作副本在 `output/hub/`，不可提交到本 repo。
- `ped_abx` 與 `note` 各自保有獨立 repo，由 Cloudflare Worker 以 `https://rxaid.tw/ped_abx/`、`https://rxaid.tw/note/` 提供。Hub 用 `../ped_abx/`、`../note/` 連結。本 repo 的 `ped_abx/`、`note/` 只是備援頁，不可放計算器或劑量副本。部署、快取與回復見 [infra/cloudflare/rxaid-paths/README.md](../infra/cloudflare/rxaid-paths/README.md)。
- 使用者看得到的 GitHub 網址只剩兩個核准例外：「找回舊版收藏」視窗，以及 Worker 停用時的備援頁。
- Changes to tool navigation must preserve the existing cache-first strategy and user-initiated update experience. Run `python scripts/check_site.py` after changes to tool navigation or shared tool shells.
