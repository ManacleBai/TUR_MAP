# 旅遊行程規劃台

這是一個可直接部署到 GitHub Pages 的純前端旅遊行程頁，提供：

- 日期與旅程摘要
- 每日行程卡片與圖片預覽
- 拖拉調整每日停靠點
- 用關鍵字查詢推薦景點或餐廳
- 透過自然語句快速生成旅遊草案
- 接上 Google Maps 顯示地圖、Places 搜尋與路線時間

## 本機打開

直接開啟 `index.html` 即可。

## 啟用 Google Maps

1. 到 Google Cloud 建立專案並啟用：
2. `Maps JavaScript API`
3. `Places API`
4. `Directions API (Legacy)` 或對應可用的路線服務
5. 建立瀏覽器用 API key
6. 如果要部署到 GitHub Pages，請對 key 加上 HTTP referrer 限制，例如：

`https://manaclebai.github.io/*`

之後把 key 貼進頁面中的 `Google Maps API Key` 欄位即可。

## 部署到 GitHub Pages

1. 建立新的 GitHub repository。
2. 把目前資料夾內容推上去。
3. 到 GitHub repository 的 `Settings > Pages`。
4. `Build and deployment` 選 `Deploy from a branch`。
5. Branch 選 `main`，Folder 選 `/ (root)`。
6. 儲存後等待 GitHub 產生 Pages 網址。

如果 repository 名稱是 `travel-planner`，網址通常會像：

`https://<你的 GitHub 帳號>.github.io/travel-planner/`
