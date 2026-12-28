# 網站品牌識別規格

適用於藥局衛教助手網站的頁首、分頁圖示與手機桌面圖示。Logo 外觀規範仍以 [Brand Guide v2.3](BRAND_GUIDE_v2.3.md) 為準。社群分享圖（`og:image`、`twitter:image`、根目錄 `icon.png`）另案管理，不在本文件範圍。

## 母圖與產生方式

| 用途 | 母圖（`docs/brand/assets/`） |
|---|---|
| 外部圖示（只有大鬍子頭像） | `logo_monochrome_black_light_background.png` |
| 頁首 Logo（頭像加「助手」） | `logo_black_transparent.png` |

所有圖檔由 `scripts/build_brand_icons.py` 縮放、置中、上色產生，不重畫。黑白兩版頁首 Logo 使用同一份透明度，輪廓、畫布與留白相同，不可各自製作。

```powershell
C:\dev\ptedu_env\Scripts\python.exe -B scripts/build_brand_icons.py          # 檢查
C:\dev\ptedu_env\Scripts\python.exe -B scripts/build_brand_icons.py --write  # 重新產生
```

## 圖示用途與尺寸

底色 `#FDFDFD`、圖案 `#101010`，不透明，不加文字、漸層或陰影。

| 檔案 | 尺寸 | 用途 | 頭像外接圓占比 |
|---|---|---|---:|
| `assets/brand/favicon-mono-32.png` | 32 | 瀏覽器分頁 | 98% |
| `assets/brand/favicon-mono-192.png` | 192 | 高解析分頁、Google 搜尋 | 88% |
| `favicon.ico` | 16、32、48 | 未宣告圖示的頁面 | 98% |
| `assets/brand/apple-touch-icon.png`、`apple-touch-icon.png` | 180 | iPhone／iPad 桌面 | 84% |
| `assets/brand/icon-192.png`、`icon-512.png` | 192、512 | PWA | 84% |
| `assets/brand/icon-maskable-512.png` | 512 | Android 裁切圖示（安全區 80%） | 74% |
| `assets/brand/logo-mono-black.png`、`logo-mono-white.png` | 364 × 192 | 淺色底／深色底頁首，以 44px 高顯示 | — |

## 三個主頁的頁首

尺寸只寫在 `css/brand-header.css`；頁面專屬 CSS 不可再設定頁首或導覽列尺寸。

| 項目 | 尺寸 |
|---|---|
| 品牌列／導覽列最小高度 | 80px／52px |
| Logo 高度 | 44px |
| 品牌名稱／副標題 | 21px／12px（以 rem 設定，隨瀏覽器字級放大） |
| 底線 | 三頁都有 1px；深色頁與底色同色 |

| 頁面 | 底色 | 名稱 | 副標題 | 底線 | Logo |
|---|---|---|---|---|---|
| 藥師 `pharmacist-page` | `#2c3e50` | `#fff` | `#d5dfe7` | `#2c3e50` | 白 |
| 民眾 `public-page` | `#fff` | `#1e3a8a` | `#526773` | `#e0f2fe` | 黑 |
| 常用 `favorites-page` | `#fef3c7` | `#203b48` | `#78350f` | `#fde68a` | 黑 |

## 新增頁面

1. `<head>` 加入兩行（子資料夾用 `../assets/...`）：
   ```html
   <link rel="icon" type="image/png" sizes="32x32" href="assets/brand/favicon-mono-32.png">
   <link rel="icon" type="image/png" sizes="192x192" href="assets/brand/favicon-mono-192.png">
   ```
2. 圖卡、退出頁、目錄與 404 由 `build.py`、`scripts/card_archive.py` 產生，要改模板，不改產物。
3. 若使用主頁頁首：載入 `css/brand-header.css`，在該檔新增一組配色變數，不另寫尺寸。
4. DiamondL 跨產品頁（`hub/index.html`、`hub/pharmacy-tools.html`、`hub/feedback.html`）使用 💎 圖示，不套用大鬍子。

## 更新圖示時

- 圖示路徑維持不變（Google 要求網址穩定）。不要改 `manifest.json` 的 `start_url`、檔名或位置，也不要新增 `id`、`scope`。
- `manifest.json` 內三個圖示的 `?v=` 一起加 1，已安裝的 Android 版本才會偵測到更新。
- 更換頁首 Logo 時，三個主頁的 `?v=` 與 `build.py` 的 `BRAND_CACHE_ITEMS` 一起加 1；修改 `brand-header.css` 時，三個主頁的 `?v=` 一起加 1。
- 執行 `build.py` 更新 `sw.js`，再執行 `scripts/check_site.py`；它會檢查圖示宣告、檔案與三頁版本是否一致。
