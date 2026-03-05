# 🤖 Fanpage Bot Marketing - Complete System

A complete, production-ready web application for managing Facebook marketing bot that automatically finds garment manufacturing customers and posts targeted comments.

![Status](https://img.shields.io/badge/Status-Complete-brightgreen)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## 📋 Table of Contents

- [Features](#features)
- [Architecture](#architecture)
- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Configuration](#configuration)
- [Troubleshooting](#troubleshooting)

## ✨ Features

### Dashboard
- 🎯 Real-time bot status monitoring
- 📊 Live statistics (posts found, comments posted, customers, errors)
- 🕐 Activity feed with timestamps
- 🎮 Bot control buttons (Start/Stop/Restart)
- 📈 Analytics with charts (7-day history)
- 📑 Posts list with details
- 💬 Comments history
- ⚙️ System settings display

### Bot Engine
- 🔍 **Facebook Crawler** - Finds relevant posts using keywords
  - Search Facebook groups and public posts
  - Multiple keyword support
  - Playwright-based real automation + mock fallback

- 🧠 **AI Analyzer** - Analyzes post intent
  - OpenAI GPT-4o-mini integration
  - Heuristic fallback (no API key needed)
  - Confidence scoring (0-100%)
  - Vietnamese text support

- 💬 **Auto-Commenter** - Posts targeted comments
  - 3 comment templates with Zalo number
  - Playwright real posting + simulation
  - Random template selection
  - Random delay between comments (5-15 min)

- 🛡️ **Spam Protection**
  - Rate limiting (configurable per hour/day)
  - Duplicate post checking
  - Random delays
  - Error tracking

### Scheduler
- ⏱️ Cron job runs every 10 minutes
- 📝 Detailed logging with progress tracking
- ⚠️ Error handling and recovery
- 📊 Statistics tracking

### Database
- 💾 **Supabase** - Production database (optional)
- 🗂️ **In-memory** - Fallback database
- 📌 Posts table with metadata
- 💭 Comments table with relationships
- 📈 Bot stats tracking

## 🏗️ Architecture

```
User (bạn)
   │
   ▼
Dashboard Web (React + Tailwind)
   │
   ▼
Backend API (Node.js + Express)
   │
   ├── Facebook Bot Engine (Playwright)
   ├── AI Filter (OpenAI / Gemini)
   └── Database (Supabase / In-memory)
   │
   ▼
Scheduler (Cron job - mỗi 10 phút)
```

## 📁 Cấu trúc project

```
fanpage/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── DashboardHeader.jsx
│   │   │   ├── BotStatusCard.jsx
│   │   │   ├── StatsGrid.jsx
│   │   │   ├── BotControlPanel.jsx
│   │   │   └── RecentActivity.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
└── backend/
    ├── src/
    │   ├── modules/
    │   │   ├── bot/
    │   │   │   ├── facebookCrawler.js
    │   │   │   └── facebookCommenter.js
    │   │   ├── ai/
    │   │   │   └── postAnalyzer.js
    │   │   └── database/
    │   │       └── supabaseClient.js
    │   ├── routes/
    │   │   ├── dashboard.js
    │   │   └── bot.js
    │   ├── scheduler/
    │   │   └── cronJob.js
    │   └── server.js
    ├── .env
    ├── .env.example
    └── package.json
```

## 🚀 Cài đặt và chạy

### 1. Cài đặt dependencies

```bash
# Root level
npm install

# Frontend
npm install --workspace frontend

# Backend
npm install --workspace backend
```

### 2. Cấu hình backend

Copy `backend/.env.example` thành `backend/.env` và cấu hình:

```env
PORT=4000
SUPABASE_URL=your-supabase-url
SUPABASE_SERVICE_ROLE_KEY=your-key
OPENAI_API_KEY=your-openai-key
COMMENT_ZALO=09xxxxxxxx
MAX_COMMENTS_PER_HOUR=5
MAX_COMMENTS_PER_DAY=20
```

### 3. Chạy development

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:4000

## 📊 Chức năng chính

### Dashboard
- ✅ Hiển thị trạng thái bot (RUNNING / IDLE / ERROR)
- ✅ Thống kê: bài viết tìm được, khách hàng thật, comment đã đăng, lỗi
- ✅ Nút điều khiển: Start Bot, Stop Bot, Restart Bot
- ✅ Hiển thị hoạt động gần đây

### Bot Engine
- ✅ Tìm bài viết Facebook theo keywords
- ✅ Lọc khách hàng thực bằng AI (OpenAI/Gemini + Heuristic)
- ✅ Tự động bình luận giới thiệu xưởng
- ✅ Kiểm soát spam (max comments/hour, max comments/day)
- ✅ Random delay giữa các comment
- ✅ Không comment lại bài đã comment

### Scheduler
- ✅ Chạy bot tự động mỗi 10 phút
- ✅ Có thể start/stop/restart thủ công

## 🔧 Biến môi trường

| Biến | Mô tả | Mặc định |
|------|-------|---------|
| PORT | Port backend | 4000 |
| SUPABASE_URL | URL Supabase | - |
| SUPABASE_SERVICE_ROLE_KEY | Key Supabase | - |
| OPENAI_API_KEY | API Key OpenAI | - |
| OPENAI_MODEL | Model OpenAI | gpt-4o-mini |
| COMMENT_ZALO | Số Zalo để comment | 09xxxxxxxx |
| MAX_COMMENTS_PER_HOUR | Max comment/giờ | 5 |
| MAX_COMMENTS_PER_DAY | Max comment/ngày | 20 |
| COMMENT_DELAY_MINUTES_MIN | Delay tối thiểu (phút) | 5 |
| COMMENT_DELAY_MINUTES_MAX | Delay tối đa (phút) | 15 |

## 📝 Flow hoạt động

```
Scheduler chạy mỗi 10 phút
        ↓
Bot tìm bài viết Facebook
        ↓
Lưu bài viết vào database
        ↓
AI phân tích bài viết (OpenAI hoặc Heuristic)
        ↓
Nếu đúng khách (confidence >= 50%)
        ↓
Kiểm tra spam limits
        ↓
Bot comment tự động
        ↓
Random delay 5-15 phút
        ↓
Lưu comment vào database
        ↓
Dashboard cập nhật thống kê
```

## 🤖 AI Analyzer

### Cách hoạt động
1. **Nếu có OpenAI API Key**: Sử dụng GPT-4o-mini để phân tích semantic
2. **Fallback Heuristic**: Tìm keywords liên quan đến may mặc trong bài viết

### Keywords phát hiện
- may áo, gia công, xưởng may, áo đồng phục, áo lớp, áo công ty, áo thun, số lượng lớn, giá tốt, deadline

### Output phân tích
```json
{
  "intent": "looking_for_tailor",
  "confidence": 85,
  "keywords_found": ["may áo lớp", "số lượng lớn"],
  "reasoning": "Found 2 relevant keywords in content"
}
```

## 💬 Comment Templates

Bot sẽ random một trong các mẫu comment:

```
Xưởng may bên mình nhận may số lượng lớn:

✔ Áo đồng phục
✔ Áo lớp
✔ Áo công ty
✔ Gia công áo thun

Giá tận xưởng – hỗ trợ thiết kế miễn phí

Liên hệ Zalo: 09xxxxxxxx
```

## 🚫 Kiểm soát Spam

- Max 5 comment / giờ
- Max 20 comment / ngày
- Delay 5-15 phút giữa các comment
- Không comment bài đã comment
- Random nội dung comment

## 🗄️ Database

### Schema (Supabase)

**posts**
```sql
id (uuid, pk)
post_url (text)
keyword (text)
content (text)
found_time (timestamp)
source (text) -- facebook_group, facebook_search, etc
```

**comments**
```sql
id (uuid, pk)
post_id (uuid, fk)
comment_text (text)
comment_time (timestamp)
```

**Fallback**: Nếu không có Supabase, dùng in-memory database

## 📈 Hiệu suất dự kiến

- 200-800 bài viết tìm được / ngày
- 20-50 khách hàng thật / ngày
- 15-20 comment chất lượng / ngày

## 🔌 API Endpoints

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| GET | `/api/health` | Health check |
| GET | `/api/dashboard/status` | Lấy trạng thái dashboard |
| POST | `/api/bot/start` | Bắt đầu bot |
| POST | `/api/bot/stop` | Dừng bot |
| POST | `/api/bot/restart` | Khởi động lại bot |
| GET | `/api/bot/status` | Lấy trạng thái bot |

## 📚 Công nghệ sử dụng

### Frontend
- **React 18** - UI library
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **Axios** - HTTP client
- **Lucide React** - Icons

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **Playwright** - Browser automation
- **OpenAI** - AI analysis (optional)
- **@supabase/supabase-js** - Database client
- **node-cron** - Job scheduler

## 🎯 Tính năng nâng cấp trong tương lai

- [ ] Tìm khách trong 1000+ group tự động
- [ ] Auto inbox khách hàng
- [ ] Thông báo qua Telegram
- [ ] AI viết comment tự động theo context
- [ ] Multi-account support
- [ ] Analytics chi tiết
- [ ] A/B testing comment templates

## ⚠️ Lưu ý vận hành

1. **Không spam**: Ưu tiên 20 comment chất lượng/ngày hơn 200 comment spam
2. **Cấu hình limit đúng**: Để tránh Facebook khóa tài khoản
3. **Theo dõi errors**: Check logs thường xuyên
4. **Test trước production**: Chạy test mode với limit thấp
5. **Tuỳ chỉnh keywords**: Thêm keywords theo nhu cầu xưởng

## 📞 Hỗ trợ

Nếu gặp vấn đề:
1. Check `.env` configuration
2. Check backend logs: `npm run dev:backend`
3. Check frontend console
4. Ensure OpenAI API key (hoặc fallback heuristic)
5. Ensure Supabase connection (hoặc fallback in-memory)

---

**Tạo bởi**: Fanpage Bot Marketing Team
**Phiên bản**: 0.1.0
**Ngày cập nhật**: March 5, 2026
- Luôn dùng tài khoản bot riêng cho automation.
