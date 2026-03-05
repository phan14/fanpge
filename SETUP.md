# Hướng dẫn Setup - Fanpage Bot Marketing

## ✅ Bước 1: Cài đặt Dependencies

```bash
# Cài tất cả
npm install

# Hoặc cài riêng
npm install --workspace frontend
npm install --workspace backend
```

## ⚙️ Bước 2: Cấu hình Environment

### Backend Configuration

Tạo file `backend/.env`:

```env
# Server
PORT=4000

# Database (Optional - fallback to in-memory)
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=

# AI (Optional - fallback to heuristic)
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4o-mini

# Bot Config
COMMENT_ZALO=09xxxxxxxx
MAX_COMMENTS_PER_HOUR=5
MAX_COMMENTS_PER_DAY=20
COMMENT_DELAY_MINUTES_MIN=5
COMMENT_DELAY_MINUTES_MAX=15

# Optional - for real Playwright Facebook automation
FACEBOOK_EMAIL=your@email.com
FACEBOOK_PASSWORD=your_password
PLAYWRIGHT_HEADLESS=true
```

## 🚀 Bước 3: Chạy Development

```bash
# Chạy cả frontend + backend
npm run dev
```

**Hoặc chạy riêng:**

```bash
# Terminal 1: Backend (port 4000)
npm run dev:backend

# Terminal 2: Frontend (port 5173)
npm run dev:frontend
```

## 🌐 Bước 4: Truy cập Dashboard

- **Frontend**: http://localhost:5173
- **Backend Health**: http://localhost:4000/api/health
- **API Status**: http://localhost:4000/api/dashboard/status

## 📊 Bước 5: Test Bot

1. Vào Dashboard → Tab "Dashboard"
2. Bấm nút **"Bắt đầu Bot"** 
3. Xem logs ở terminal để theo dõi
4. Vào tab "Phân tích" để xem charts
5. Vào tab "Bài viết" và "Comments" để xem chi tiết

## 🗄️ Bước 6: Setup Supabase (Optional)

Nếu muốn lưu trữ data lâu dài:

1. Tạo tài khoản tại https://supabase.com
2. Tạo project mới
3. Vào SQL Editor và chạy script từ: `backend/migrations/001_create_initial_schema.sql`
4. Copy `Project URL` và `Service Role Key` vào `backend/.env`

## 🤖 Bước 7: Setup OpenAI (Optional)

Nếu muốn phân tích bài viết bằng AI:

1. Tạo tài khoản tại https://platform.openai.com
2. Tạo API Key
3. Thêm vào `backend/.env`:
   ```
   OPENAI_API_KEY=sk-proj-xxxxx
   OPENAI_MODEL=gpt-4o-mini
   ```

## 🎯 Bước 8: Setup Real Facebook Automation (Advanced)

Nếu muốn bot tự động post comment lên Facebook thật:

1. Cài Playwright: `npm install --save-dev playwright`
2. Cài browser: `npx playwright install chromium`
3. Thêm credentials vào `backend/.env`:
   ```
   FACEBOOK_EMAIL=your@email.com
   FACEBOOK_PASSWORD=your_password
   PLAYWRIGHT_HEADLESS=false
   ```
4. Bot sẽ tự động login và post comments

## 📝 Environment Variables Reference

| Variable | Default | Mô tả |
|----------|---------|-------|
| `PORT` | 4000 | Port backend server |
| `SUPABASE_URL` | - | URL Supabase project |
| `SUPABASE_SERVICE_ROLE_KEY` | - | Service role key |
| `OPENAI_API_KEY` | - | OpenAI API key |
| `OPENAI_MODEL` | gpt-4o-mini | Model OpenAI |
| `COMMENT_ZALO` | 09xxxxxxxx | Số Zalo để comment |
| `MAX_COMMENTS_PER_HOUR` | 5 | Max comments/giờ |
| `MAX_COMMENTS_PER_DAY` | 20 | Max comments/ngày |
| `COMMENT_DELAY_MINUTES_MIN` | 5 | Delay min (phút) |
| `COMMENT_DELAY_MINUTES_MAX` | 15 | Delay max (phút) |
| `FACEBOOK_EMAIL` | - | Email Facebook (tùy chọn) |
| `FACEBOOK_PASSWORD` | - | Password Facebook (tùy chọn) |
| `PLAYWRIGHT_HEADLESS` | true | Chế độ headless Playwright |

## ✨ Features hiện có

✅ Dashboard realtime
✅ Bot tìm bài viết Facebook (mock + Playwright support)
✅ AI phân tích bài viết (OpenAI + heuristic)
✅ Auto comment với spam protection
✅ Schedule chạy mỗi 10 phút
✅ Analytics & charts
✅ Xem danh sách bài viết
✅ Xem danh sách comments
✅ Cấu hình hệ thống
✅ Supabase + In-memory database

## 🆘 Troubleshooting

### Port already in use
```bash
# Windows
netstat -ano | findstr :4000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :4000
kill -9 <PID>
```

### Module not found
```bash
rm -rf node_modules package-lock.json
npm install
npm install --workspace backend
npm install --workspace frontend
```

### Frontend can't connect to backend
Kiểm tra:
- Backend chạy ở port 4000?
- Frontend vite.config.js có proxy `/api` tới backend?
- CORS được enable?

## 📞 Hỗ trợ

Nếu gặp vấn đề, kiểm tra:
1. Terminal logs
2. Browser console (F12)
3. Network tab (F12)
4. Cấu hình .env file
