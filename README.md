# 心動密令｜HEARTBEAT PROTOCOL

百合向乙女遊戲專案起始模板。包含前端可操作原型、後端 API 骨架、資料庫 schema 與完整企劃文件。

> 本專案目前是可供擴充的開發起始版，不是已完成上線的商業遊戲。正式抽卡、登入、存檔與付款必須接上持久化資料庫、身分驗證及正式部署環境。

## 專案特色
- 三位攻略角色：林芷柔、江晚晴、沈語澄
- 主頁功能入口：劇情、關卡、抽卡、卡面圖鑑、活動、商店
- 前端互動原型：主頁切換、角色切換、抽卡結果展示、卡面圖鑑
- 後端抽卡 API 骨架：保底與兌換道具邏輯放在伺服器端
- PostgreSQL schema 初稿
- 手機／桌機 RWD 基礎版面

## 技術選型
- Frontend: React + TypeScript + Vite
- Backend: Node.js + Express + TypeScript
- Database: PostgreSQL
- Styling: CSS（RWD）
- Package manager: npm

## 專案結構
```text
heartbeat-protocol/
├── README.md
├── .gitignore
├── docs/
│   └── GAME_DESIGN.md
├── frontend/
│   ├── package.json
│   ├── index.html
│   └── src/
│       ├── main.tsx
│       ├── App.tsx
│       └── styles.css
└── backend/
    ├── package.json
    ├── tsconfig.json
    ├── sql/schema.sql
    └── src/
        └── server.ts
```

## 本機啟動

### 1. 前端
```bash
cd frontend
npm install
npm run dev
```
預設開啟 Vite 顯示的網址。

### 2. 後端
```bash
cd backend
npm install
npm run dev
```
預設 API：`http://localhost:3001`

### 3. 測試 API
```bash
curl http://localhost:3001/api/health
curl http://localhost:3001/api/characters
```

## 抽卡規則（原型）
- 每抽消耗 160 寶石。
- 每抽取得 1 枚當期兌換道具。
- 第 70 抽若仍未取得當期 UP SSR，強制取得 UP SSR。
- 累積 140 枚兌換道具可兌換指定當期卡。
- 重複卡轉換為突破素材（原型回傳素材數量）。
- 抽卡結果與保底計數由後端計算；前端不可自行指定抽卡結果。

**注意：** 範例後端目前使用記憶體資料，重新啟動會重置。正式版本必須改用 PostgreSQL 交易、登入驗證、伺服器安全亂數、請求冪等鍵與完整交易紀錄。

## GitHub 上傳
1. 在 GitHub 建立新的空白 repository，例如 `heartbeat-protocol`。
2. 解壓縮本專案 ZIP。
3. 在專案資料夾執行：
```bash
git init
git add .
git commit -m "Initial Heartbeat Protocol project"
git branch -M main
git remote add origin https://github.com/<你的帳號>/heartbeat-protocol.git
git push -u origin main
```

## 開發提醒
- 圖片目前以 CSS／文字占位呈現，尚未放入正式角色立繪與 27 張卡面插畫。
- 請先完成角色設定圖，再逐張製作卡面，維持角色外觀一致。
- 正式上線前需完成隱私權政策、服務條款、抽卡機率揭露、消費者保護及資安檢查。
