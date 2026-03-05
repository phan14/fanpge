# Quick Start Guide - Fanpage Bot Marketing

## 📋 Bước 1: Cài đặt Dependencies

```bash
# Cài tất cả dependencies
npm install

# Hoặc cài riêng
npm install --workspace frontend
npm install --workspace backend
```

## ⚙️ Bước 2: Cấu hình Environment

### Backend Configuration

Tạo file `backend/.env` với nội dung:

```env
PORT=4000
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4o-mini
COMMENT_ZALO=09xxxxxxxx
MAX_COMMENTS_PER_HOUR=5
MAX_COMMENTS_PER_DAY=20
COMMENT_DELAY_MINUTES_MIN=5
COMMENT_DELAY_MINUTES_MAX=15
```

**Lưu ý**: 
- Nếu không có `OPENAI_API_KEY`, bot sẽ fallback sang heuristic AI
- Nếu không có `SUPABASE_URL`, bot sẽ dùng in-memory database
- Nhập số Zalo thật vào `COMMENT_ZALO`

## 🚀 Bước 3: Chạy Development

```bash
# Chạy cả frontend + backend
npm run dev
```

Hoặc chạy riêng:

```bash
# Terminal 1: Backend
npm run dev:backend

# Terminal 2: Frontend
npm run dev:frontend
```

## 🌐 Bước 4: Truy cập Dashboard

Mở trình duyệt và vào:
- **Dashboard**: http://localhost:5173
- **API**: http://localhost:4000

## 🧪 Bước 5: Test Bot

1. Vào dashboard
2. Bấm nút **"Bắt đầu Bot"**
3. Bot sẽ:
   - Tìm bài viết Facebook (mock data)
   - Phân tích bằng AI
   - Đăng comment tự động
   - Cập nhật dashboard

Xem logs ở terminal để theo dõi hoạt động.

## 📊 Dashboard Features

| Tính năng | Mô tả |
|-----------|-------|
| Bot Status | Hiển thị trạng thái (RUNNING/IDLE) |
| Posts Found | Số bài viết tìm được |
| Valid Customers | Số khách hàng thật |
| Comments Posted | Comment đã đăng |
| Start Bot | Bắt đầu bot cycle |
| Stop Bot | Dừng bot |
| Restart Bot | Khởi động lại |
| Recent Activity | Hoạt động gần đây |

## 🔑 Tính năng chính

### 1. Facebook Crawler
- Tìm bài viết theo keywords
- Lưu vào database
- Mock data để test

### 2. AI Analyzer
- Phân tích intent bằng OpenAI (hoặc heuristic)
- Confidence score >= 50% mới comment
- Phát hiện keywords liên quan may mặc

### 3. Auto Commenter
- Đăng comment tự động
- 3 mẫu comment khác nhau
- Random delay 5-15 phút

### 4. Spam Protection
- Max 5 comment/giờ
- Max 20 comment/ngày
- Không comment bài đã comment
- Random nội dung

### 5. Scheduler
- Chạy mỗi 10 phút (cron job)
- Có thể start/stop thủ công

## 🐛 Debugging

### Check Backend Logs
```bash
npm run dev:backend
# Xem logs realtime
```

### Check API Health
```bash
curl http://localhost:4000/api/health
```

### Check Dashboard Status
```bash
curl http://localhost:4000/api/dashboard/status
```

## 📁 File Structure

```
fanpage/
├── frontend/          # React dashboard
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── backend/           # Node.js API + Bot
│   ├── src/
│   │   ├── modules/   # bot, ai, database
│   │   ├── routes/    # API endpoints
│   │   ├── scheduler/ # Cron job
│   │   └── server.js  # Main server
│   ├── .env           # Config
│   └── package.json
│
└── package.json       # Root workspace
```

## 🎯 Next Steps

1. **Kết nối Supabase** (optional)
   - Tạo table `posts` và `comments`
   - Thêm `SUPABASE_URL` và `SUPABASE_SERVICE_ROLE_KEY`

2. **Thêm OpenAI API Key** (optional)
   - Lấy từ https://platform.openai.com
   - Thêm `OPENAI_API_KEY` vào `.env`

3. **Customize Keywords**
   - Edit `backend/src/modules/bot/facebookCrawler.js`
   - Thêm keywords phù hợp với xưởng

4. **Test Real Facebook** (sau)
   - Dùng Playwright để login
   - Crawl bài viết thực

## ⚠️ Lưu ý

- **Bot tạm thời dùng mock data** (không connect real Facebook)
- **AI phân tích hoạt động** (OpenAI + Heuristic)
- **Spam protection bật sẵn** - Cấu hình tùy nhu cầu
- **Database lưu in-memory** - Dữ liệu mất khi restart

## 🆘 Gặp lỗi?

1. **Port 4000/5173 đang sử dụng**
   ```bash
   # Đổi port backend
   PORT=5000 npm run dev:backend
   ```

2. **Module not found**
   ```bash
   npm install
   ```

3. **OPENAI_API_KEY lỗi**
   - Xóa `OPENAI_API_KEY` khỏi `.env`
   - Bot sẽ dùng heuristic AI

---

**Happy coding! 🚀**
