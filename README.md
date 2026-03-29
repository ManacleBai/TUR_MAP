# 南九州行程規劃頁

這是一個可直接部署到 GitHub Pages 的純前端旅遊頁，現在版本改成固定行程展示，重點是：

- 直接顯示 4/25 到 4/30 的每日安排
- 每天的住宿、路線與通勤時間一目了然
- 用圖片輔助景點與活動氛圍
- 保留 Google Maps 當日路線顯示

## 本機打開

直接開啟 `index.html` 即可。

## 啟用 Google Maps

1. 到 Google Cloud 建立專案並啟用：
2. `Maps JavaScript API`
3. `Directions API`
4. 建立瀏覽器用 API key
5. 如果要部署到 GitHub Pages，請對 key 加上 HTTP referrer 限制，例如：

`https://manaclebai.github.io/*`

之後把 key 貼進頁面中的 `Google Maps API Key` 欄位即可。

## 部署到 GitHub Pages

1. 建立新的 GitHub repository。
2. 把目前資料夾內容推上去。
3. 到 GitHub repository 的 `Settings > Pages`。
4. 如果目前用的是新介面，選 `Static HTML` workflow。
5. 等 GitHub Actions 部署完成。
6. 之後網站網址通常會是：

`https://<你的 GitHub 帳號>.github.io/<repository-name>/`
