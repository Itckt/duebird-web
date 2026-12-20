# Duebird Web（`https://duebird.radarhk.app/`）

香港大專生功課 Deadline 與 Lecture Notes 助手 — 支援 27 間院校，免登入即用，所有資料只儲存喺用戶本機瀏覽器。

- **主要公開網址**：`https://duebird.radarhk.app/`（透過 `radarhk.app` Name.com `CNAME` 免費綁定，全站 HTTPS）
- **GitHub 專案**：`https://github.com/Itckt/duebird-web`

## 結構（零後端純靜態網站）
- `CNAME` — 綁定免費自訂子網域 `duebird.radarhk.app`
- `index.html` — 主頁面（含嚴格 CSP、`no-referrer` 與 Open Graph 分享預覽標籤）
- `style.css` — 介面樣式（含 IG / Threads 內置瀏覽器提示條樣式）
- `app.js` — 主應用程式（已打包版本）
- `inapp-banner.js` — 偵測 Instagram / Threads / Facebook / WeChat / LINE 內置瀏覽器並提示切換 Safari / Chrome（零 `innerHTML`、符合 `script-src 'self'`）
- `offline.js` — PWA Service Worker 離線快取（已優化根路徑 `/` 快取與追蹤查詢參數）
- `site.webmanifest` — PWA 清單與圖示設定
- `og-cover.png` — Threads / IG / WhatsApp 分享預覽封面圖（1200×630）
- `pdf.min.mjs` / `pdf.worker.min.mjs` — 自託管 PDF 處理引擎
- `font.woff2` — 自託管字體
- `.nojekyll` — 確保 GitHub Pages 原樣發佈所有靜態資源

## 更新部署流程
1. 修改檔案後（如更新靜態資源記得順手改 `offline.js` 嘅 `cacheName` 版本尾綴）。
2. `git add -A && git commit -m "Update Duebird Web" && git push`
3. GitHub Pages 會自動於約 30–60 秒內更新 `https://duebird.radarhk.app/`。
