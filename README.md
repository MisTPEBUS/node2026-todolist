# HexSchool 2026 Todo List API

這是一個只使用 Node.js 內建 `http` 模組實作的 Todo List API，資料暫存在記憶體中，重新啟動伺服器後會清空。

## 啟動

需要 Node.js 18 以上版本：

```bash
npm start
```

預設網址為 `http://localhost:2330`。

## API

| 方法   | 路徑         | 功能            | JSON body                    |
| ------ | ------------ | --------------- | ---------------------------- |
| GET    | `/todos`     | 取得全部 todos  | 無                           |
| GET    | `/todos/:id` | 依 id 取得 todo | 無                           |
| POST   | `/todos`     | 新增 todo       | `{ "name": "學習 Node.js" }` |
| PATCH  | `/todos/:id` | 依 id 更新 todo | `{ "name": "完成作業" }`     |
| DELETE | `/todos/:id` | 依 id 刪除 todo | 無                           |

成功時回傳 HTTP 200；輸入錯誤或找不到指定 todo 時回傳 HTTP 400。
