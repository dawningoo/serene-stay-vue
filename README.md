# Serene Stay

這是以 Vue 3 + Vite 開發的虛構飯店官方網站前端作品，從純 HTML/CSS 版型重構，包含房型介紹、設施服務，以及線上預訂流程。

🔗 Live Demo: https://serenestayhotel.vercel.app

![首頁](./docs/home.webp)

![列表](./docs/rooms.webp)

![詳情](./docs/room.webp)

![預訂](./docs/booking.webp)

## 功能特色

- 響應式設計（Mobile-First）
- 房型展示
- 設施介紹
- 漢堡選單
- 房型列表（入住人數篩選、價格排序）
- 房型詳情（依網址參數載入房型資料）
- 訂房流程
  - 選擇日期與人數，即時計算金額（含週末加價 20%）
  - 檢查入住日期不能早於當日，阻擋不存在日期
  - 聯絡資料驗證（姓名、Email、手機）
  - 送出訂單
- API 連線失敗時改用本地房型資料，僅供瀏覽，不開放預訂
- 預訂完成
- 找不到頁面時的 404 提示

## 技術棧

- Vue 3（Composition API、`<script setup>`）
- Vue Router
- SCSS（BEM 命名、mixin 管理斷點）
- Vite
- Vitest（單元測試）

## 快速開始

```
git clone https://github.com/dawningoo/serene-stay-vue.git
cd serene-stay-vue
npm install
cp .env.example .env
npm run dev
```

## 測試

```
npm run test
```

## 專案結構

```
src/
├── api/          API 呼叫
├── assets/       資源
├── components/   元件
├── composables/  共用邏輯
├── data/         資料
├── router/       路由
├── utils/        工具函式
└── views/        頁面
```

## 開發規劃

- [ ] 關鍵字搜尋
- [ ] 聯絡電話支援國際區碼
- [ ] 收藏房型（使用 Pinia）

## 開發說明

此作品開發過程有使用 AI 作為學習與輔助工具。

此作品使用公開之練習用 API，訂單資料可被他人瀏覽，請勿輸入真實個資。
