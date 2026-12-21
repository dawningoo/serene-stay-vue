# Serene Stay

以 Vue 3 + Vite 開發的飯店訂房網站前端作品，從純 HTML/CSS 版型重構而來，包含房型瀏覽、篩選排序、即時計價與線上預訂流程。

🔗 Live Demo: https://serenestayhotel.vercel.app

> 此作品使用公開之練習用 API，訂單資料可被他人瀏覽，請勿輸入真實個資。

![首頁](./docs/home.webp)

| 房型列表                   | 房型詳情                  | 預訂確認                     |
| -------------------------- | ------------------------- | ---------------------------- |
| ![列表](./docs/rooms.webp) | ![詳情](./docs/room.webp) | ![預訂](./docs/booking.webp) |

## 功能特色

- **房型列表**：依入住人數篩選、依價格排序
- **房型詳情**：選擇入住／退房日期與人數，即時計算住宿晚數與總價（週五、週六加價 20%）
- **日期驗證**：入住日不可早於今日、退房日必須晚於入住日、阻擋不存在日期（例如 2026-02-30）
- **預訂流程**：聯絡資料驗證（姓名、Email、手機）→ 建立訂單 → 預訂完成頁
- **API 失敗備援**：連線失敗時改用本地房型資料，僅供瀏覽、不開放預訂
- **其他**：響應式設計（Mobile-First）、手機版漢堡選單、404 頁面、分享連結預覽（Open Graph）

## 技術棧

| 類別       | 使用技術                                               |
| ---------- | ------------------------------------------------------ |
| 框架       | Vue 3（Composition API、`<script setup>`）、Vue Router |
| 樣式       | SCSS（BEM 命名、mixin 管理斷點）                       |
| 建置       | Vite                                                   |
| 測試       | Vitest（單元測試）                                     |
| 程式碼品質 | ESLint、oxlint、Prettier                               |
| 部署       | Vercel                                                 |

## 已知限制

- **購物車為所有訪客共用**：練習用 API 沒有使用者區分，兩人同時預訂時可能互相影響購物車內容。
- **訂單金額未含週末加價**：API 以「房價 × 晚數」計算訂單金額，含週末加價的正確總額目前記錄在訂單備註中。
- **手機號碼僅支援台灣手機格式**（09 開頭 10 碼）。

## 後續規劃

- [ ] 改用 TypeScript
- [ ] 以 Pinia 快取房型資料，避免重複請求
- [ ] 後台管理：管理員登入、路由守衛、訂單管理、房型管理
- [ ] 元件測試（Vue Test Utils）與 CI（GitHub Actions）
- [ ] 無障礙改善：鍵盤焦點樣式、手機選單焦點管理、表單欄位錯誤提示

## 快速開始

```bash
git clone https://github.com/dawningoo/serene-stay-vue.git
cd serene-stay-vue
npm install
cp .env.example .env
npm run dev
```

## 常用指令

```bash
npm run test   # 執行單元測試
npm run lint   # 檢查並自動修正程式碼風格
npm run build  # 建置正式版本
```

## 專案結構

```
src/
├── api/          API 呼叫
├── assets/       圖片與樣式
├── components/   元件
├── composables/  共用邏輯
├── data/         靜態資料與備援資料
├── router/       路由
├── utils/        工具函式
└── views/        頁面
```

## 開發說明

- 開發過程中使用 Claude 作為學習與輔助工具，主要用於：討論實作方向、技術選擇、觀念解釋、code review
- 程式碼由我自行撰寫或逐行確認後才採用，每次修改後執行 lint 與測試，並在瀏覽器手動測試相關流程
