# rxaid.tw 子專案路徑（Cloudflare Worker）

`rxaid.tw/ped_abx/` 與 `rxaid.tw/note/` 的內容來自各自的 repo，由這個 Worker 以正式網址提供。**本資料夾是 Worker 的唯一來源，不要在 Cloudflare 後台直接改程式。**

```text
rxaid.tw/ped_abx*、/note*  → Worker → 各 repo 的 GitHub Pages
rxaid.tw 其他網址            → 主站（不經過 Worker）
Worker 停用、超額或故障       → 主站 ped_abx/、note/ 的備援頁 → 原始站（?backup=1）
```

| 檔案 | 用途 |
|---|---|
| `worker.js` | Worker 程式 |
| `wrangler.jsonc` | 名稱、路由與部署設定 |
| `worker.test.mjs` | 單元測試，不需安裝套件 |
| `verify_live.mjs` | 部署後唯讀檢查 |
| 主站 `ped_abx/`、`note/` | 備援頁，**不可放計算器或劑量副本** |

## 平常更新子專案

直接在 `ped_abx` 或 `note` repo 修改並推送即可，**不需要動 Worker 或主站**。`ped_abx` 每次修改都要更新 `sw.js` 的 `CACHE_NAME`。頁面內連到 Hub 時使用 `https://rxaid.tw/hub/…`。

## 快取規則

1. **主站 `sw.js`** 的 `EXTERNAL_PROJECTS` 排除這兩個路徑，不回應也不儲存。移除排除會讓使用者看到舊劑量。
2. **Worker** 不使用 Cloudflare 快取，HTML、JS、CSS、JSON 一律回 `no-cache`，瀏覽器每次都會確認版本。不要為這兩個路徑建立 Cloudflare 的 Cache Rule。
3. **`ped_abx/sw.js`** 採網路優先，離線或伺服器錯誤時才用已存版本。備援頁不會存進快取。

GitHub Pages 自己的 CDN 標示 `max-age=600`，推送後最多可能要等約 10 分鐘。

## 額度

免費方案每天 100,000 次，UTC 午夜（台灣 08:00）重置，只有這兩個路徑會計入。

| 操作 | 本機實測請求數 |
|---|---|
| 首次開啟計算器（含離線快取安裝） | 19 |
| 再次開啟計算器 | 6 |
| `note` 首頁或文章 | 2 |
| Hub 首頁（兩個圖示） | 2 |

## 首次部署

需要 Node.js。在本資料夾執行，`wrangler login` 會開啟瀏覽器，由網站擁有者登入。

```powershell
npx wrangler@4 login
```
```powershell
npx wrangler@4 deploy
```
```powershell
npx wrangler@4 secret put UPSTREAM_ORIGIN
```

`UPSTREAM_ORIGIN` 填 `https://<GitHub 帳號>.github.io`，結尾不加斜線。它是 secret，重新部署不會消失。**不可寫進 `wrangler.jsonc` 的 `vars`，否則會取代並刪除 secret。** 設定完成前，兩個路徑會先走備援頁，這是正常的。

接著到 Cloudflare 後台，把兩條路由的超額處理都設為 **Fail open**。`wrangler.jsonc` 沒有這個設定，部署後要人工確認。若是 fail closed，超額時新使用者會看到錯誤 1027。

最後回到 repo 根目錄檢查：

```powershell
node infra/cloudflare/rxaid-paths/verify_live.mjs https://<GitHub 帳號>.github.io
```

## 修改 Worker

1. 修改 `worker.js`，執行 `node --test infra/cloudflare/rxaid-paths/worker.test.mjs`。
2. 在本資料夾執行 `npx wrangler@4 deploy`。
3. 執行 `verify_live.mjs`，並確認路由仍是 Fail open。
4. 程式提交到 repo，讓 repo 和線上版本一致。

新增子專案時要同時改四處：`worker.js` 的 `PROJECTS`、`wrangler.jsonc` 的路由、主站 `sw.js` 的 `EXTERNAL_PROJECTS`、本資料夾的測試。

## 回復

| 狀況 | 做法 |
|---|---|
| 新版 Worker 有問題 | 在本資料夾執行 `npx wrangler@4 rollback` |
| Worker 要立刻停用 | 在後台移除兩條路由。計算器和 `note` 首頁會自動走備援頁；`note` 內頁會是 404，需接著還原 `note` |
| 完全退回舊架構 | 依序還原主站 `hub/index.html`、`ped_abx` 和 `note` 的轉址提交，再移除路由。主站 `sw.js` 的排除可以保留 |

先還原轉址，再移除路由，避免舊網址轉到打不開的頁面。

## 搬離 Cloudflare 或 GitHub Pages

- 換掉子專案的主機：只改 `UPSTREAM_ORIGIN`，並更新備援頁網址。
- 離開 Cloudflare：在新主機用反向代理或直接放檔案，維持相同路徑和上述快取規則即可，使用者網址不變。
