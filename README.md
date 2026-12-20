# Duebird Web（`https://duebird.pages.dev/`）

香港大專生功課 Deadline 與 Lecture Notes 助手 — 支援 27 間院校，免登入即用，所有資料只儲存喺用戶本機瀏覽器。

- **主要公開網址（Cloudflare Pages）**：`https://duebird.pages.dev/`
- **GitHub 備份鏡像**：`https://github.com/Itckt/duebird-web`

## 結構（零後端純靜態網站）
- `index.html` — 主頁面（含嚴格 CSP、`no-referrer` 與 Open Graph 分享預覽標籤）
- `style.css` — 介面樣式（含 IG / Threads 內置瀏覽器提示條樣式）
- `app.js` — 主應用程式（已打包版本）
- `inapp-banner.js` — 偵測 Instagram / Threads / Facebook / WeChat / LINE 內置瀏覽器並提示切換 Safari / Chrome（零 `innerHTML`、符合 `script-src 'self'`）
- `offline.js` — PWA Service Worker 離線快取（已針對 Cloudflare Pages 優化根路徑 `/` 快取與追蹤查詢參數）
- `site.webmanifest` — PWA 清單與圖示設定
- `og-cover.png` — Threads / IG / WhatsApp 分享預覽封面圖（1200×630）
- `pdf.min.mjs` / `pdf.worker.min.mjs` — 自託管 PDF 處理引擎
- `font.woff2` — 自託管字體
- `.nojekyll` — 確保 GitHub Pages 鏡像原樣發佈所有靜態資源

## 日後綁定自訂網域
1. 於 Cloudflare Pages 專案（`duebird`）加入自訂網域並完成 DNS 驗證。
2. 將 `index.html` 內嘅 `og:url`、`og:image`、`twitter:image` 更新為新網域並重新部署。
