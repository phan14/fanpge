# Configuration Guide - Fanpage Bot Marketing

Hướng dẫn chi tiết cấu hình cho mỗi module và tính năng.

## 1. Environment Setup

### Backend Environment File

Tạo file `backend/.env`:

```env
# Server Configuration
PORT=4000

# Database (Supabase)
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-key-here

# AI Configuration (OpenAI)
OPENAI_API_KEY=sk-xxxxxxxx
OPENAI_MODEL=gpt-4o-mini

# Bot Configuration
COMMENT_ZALO=09xxxxxxxxx
MAX_COMMENTS_PER_HOUR=5
MAX_COMMENTS_PER_DAY=20
COMMENT_DELAY_MINUTES_MIN=5
COMMENT_DELAY_MINUTES_MAX=15
```

### Environment Variables Reference

| Biến | Loại | Bắt buộc | Mô tả | Ví dụ |
|------|------|---------|-------|-------|
| PORT | number | No | Port chạy backend | 4000 |
| SUPABASE_URL | string | No | URL Supabase project | https://xxx.supabase.co |
| SUPABASE_SERVICE_ROLE_KEY | string | No | Service role key Supabase | eyJhbGc... |
| OPENAI_API_KEY | string | No | API Key từ OpenAI | sk-proj-xxx |
| OPENAI_MODEL | string | No | Model OpenAI | gpt-4o-mini |
| COMMENT_ZALO | string | No | Số Zalo để comment | 09123456789 |
| MAX_COMMENTS_PER_HOUR | number | No | Max comment/giờ | 5 |
| MAX_COMMENTS_PER_DAY | number | No | Max comment/ngày | 20 |
| COMMENT_DELAY_MINUTES_MIN | number | No | Delay min (phút) | 5 |
| COMMENT_DELAY_MINUTES_MAX | number | No | Delay max (phút) | 15 |

## 2. Supabase Setup (Optional)

### Tạo Supabase Project

1. Vào https://supabase.com
2. Click "New Project"
3. Cấu hình:
   - Database name: `fanpage_bot`
   - Password: tạo mật khẩu mạnh
   - Region: chọn gần nhất

### Tạo Tables

#### Table: posts

```sql
CREATE TABLE posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_url TEXT NOT NULL,
  keyword TEXT,
  content TEXT,
  found_time TIMESTAMP DEFAULT now(),
  source TEXT DEFAULT 'facebook_search',
  created_at TIMESTAMP DEFAULT now()
);

CREATE INDEX idx_posts_found_time ON posts(found_time);
CREATE INDEX idx_posts_keyword ON posts(keyword);
```

#### Table: comments

```sql
CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  comment_text TEXT NOT NULL,
  comment_time TIMESTAMP DEFAULT now(),
  created_at TIMESTAMP DEFAULT now()
);

CREATE INDEX idx_comments_post_id ON comments(post_id);
CREATE INDEX idx_comments_comment_time ON comments(comment_time);
```

### Lấy Connection Info

1. Vào "Project Settings"
2. Tab "API"
3. Copy:
   - `Project URL` → `SUPABASE_URL`
   - `service_role` (secret) → `SUPABASE_SERVICE_ROLE_KEY`

## 3. OpenAI Setup (Optional)

### Tạo API Key

1. Vào https://platform.openai.com
2. Đăng nhập/Tạo tài khoản
3. Click "API keys" (bên trái)
4. Click "Create new secret key"
5. Copy key → `OPENAI_API_KEY`

### Model Selection

```
gpt-4o-mini       - Rẻ, nhanh, tốt cho phân tích text
gpt-4             - Đắt, chậm, chính xác nhất
gpt-3.5-turbo     - Cũ, rẻ hơn gpt-4o-mini
```

Khuyến nghị: **gpt-4o-mini**

### Pricing

```
Input:  $0.15 per 1M tokens
Output: $0.60 per 1M tokens

Ước tính:
- 100 posts/ngày = ~$0.10/ngày
- 3000 posts/tháng = ~$3/tháng
```

## 4. Facebook Bot Setup (Future)

### Playwright Authentication

Để crawl Facebook thực, cần:

1. **Browser binary**: Playwright tự download
2. **Facebook credentials**: Email + Password
3. **Session persistence**: Lưu cookies

### Planned Implementation

```javascript
// Sẽ implement sau
async function loginFacebook(email, password) {
  const browser = await chromium.launch()
  const context = await browser.newContext()
  const page = await context.newPage()
  
  await page.goto('https://facebook.com')
  await page.fill('input[name="email"]', email)
  await page.fill('input[name="pass"]', password)
  await page.click('button[type="submit"]')
  // ...
}
```

## 5. Comment Templates Configuration

### Customize Templates

Edit `backend/src/modules/bot/facebookCommenter.js`:

```javascript
const COMMENT_TEMPLATES = [
  `Xưởng may bên mình nhận may số lượng lớn:

✔ Áo đồng phục
✔ Áo lớp
✔ Áo công ty
✔ Gia công áo thun

Giá tận xưởng – hỗ trợ thiết kế miễn phí

Liên hệ Zalo: ${process.env.COMMENT_ZALO}`,

  // Thêm template khác ở đây
]
```

### Best Practices

1. **Tránh spam**: Không copy-paste cùng comment
2. **Personalize**: Mention từ khóa bài viết
3. **CTA rõ**: Số điện thoại/Zalo
4. **Dung lượng**: Max 2000 ký tự
5. **Emoji**: Dùng moderate

## 6. Keywords Configuration

### Custom Keywords

Edit `backend/src/modules/bot/facebookCrawler.js`:

```javascript
const KEYWORDS = [
  'cần xưởng may',
  'tìm xưởng may',
  'may áo đồng phục',
  'may áo lớp',
  // Thêm keywords của bạn
  'may đầm',
  'may quần',
]
```

### AI Analyzer Keywords

Edit `backend/src/modules/ai/postAnalyzer.js`:

```javascript
const HEURISTIC_KEYWORDS = [
  'may áo',
  'gia công',
  'xưởng may',
  // ...
]
```

## 7. Spam Protection Tuning

### Cấu hình Safe (Conservative)

```env
MAX_COMMENTS_PER_HOUR=3
MAX_COMMENTS_PER_DAY=10
COMMENT_DELAY_MINUTES_MIN=10
COMMENT_DELAY_MINUTES_MAX=30
```

→ 10 comment/ngày, rất ít spam risk

### Cấu hình Aggressive

```env
MAX_COMMENTS_PER_HOUR=8
MAX_COMMENTS_PER_DAY=40
COMMENT_DELAY_MINUTES_MIN=2
COMMENT_DELAY_MINUTES_MAX=5
```

→ 40 comment/ngày, cao risk khóa tài khoản

### Cấu hình Balanced (Recommended)

```env
MAX_COMMENTS_PER_HOUR=5
MAX_COMMENTS_PER_DAY=20
COMMENT_DELAY_MINUTES_MIN=5
COMMENT_DELAY_MINUTES_MAX=15
```

→ 20 comment/ngày, bình thường

## 8. Scheduler Configuration

### Cron Schedule

File: `backend/src/scheduler/cronJob.js`

```javascript
// Chạy mỗi 10 phút (mặc định)
cron.schedule('*/10 * * * *', async () => { ... })

// Các cron expressions khác:
'0 */6 * * *'    // Mỗi 6 giờ
'0 9 * * *'      // 9:00 sáng hàng ngày
'0 9,18 * * *'   // 9 sáng + 6 chiều
'*/30 * * * *'   // Mỗi 30 phút
```

### Monitor Scheduler

Check logs:
```bash
npm run dev:backend
# Xem [Scheduler] messages
```

## 9. AI Analyzer Tuning

### Confidence Threshold

File: `backend/src/modules/ai/postAnalyzer.js`

```javascript
// Mặc định: >= 50%
if (analysis.confidence >= 50) {
  // Post comment
}

// Tăng lên 70% → Chỉ comment bài chắc chắn
if (analysis.confidence >= 70) { ... }

// Giảm xuống 30% → Comment bài có khả năng
if (analysis.confidence >= 30) { ... }
```

### AI Fallback

Nếu OpenAI fail, sẽ dùng heuristic (keyword matching)

```javascript
// Heuristic keywords trong postAnalyzer.js
const HEURISTIC_KEYWORDS = [...]
```

## 10. Performance Tuning

### Database Optimization

```sql
-- Thêm index cho query nhanh
CREATE INDEX idx_comments_post_id ON comments(post_id);
CREATE INDEX idx_posts_found_time ON posts(found_time);

-- Archive posts cũ (monthly)
DELETE FROM posts WHERE found_time < NOW() - INTERVAL '3 months';
```

### Memory Optimization

```javascript
// Giới hạn số posts lưu in-memory
const MAX_POSTS_IN_MEMORY = 1000
if (inMemoryDb.posts.length > MAX_POSTS_IN_MEMORY) {
  inMemoryDb.posts = inMemoryDb.posts.slice(-500)
}
```

### Network Optimization

```javascript
// Batch insert posts
await savePosts(newPosts) // Chứ không save từng cái

// Pagination khi fetch
const page = 1
const limit = 50
```

## Troubleshooting

### Issue: "SUPABASE_URL is not set"
**Solution**: Nếu không có Supabase, bot dùng in-memory (OK cho test)

### Issue: "Invalid OPENAI_API_KEY"
**Solution**: Kiểm tra API key, hoặc bỏ đi để dùng heuristic

### Issue: "Bot commented many times"
**Solution**: Giảm `MAX_COMMENTS_PER_DAY`, tăng `COMMENT_DELAY`

### Issue: "Facebook blocks comments"
**Solution**: 
- Giảm frequency
- Thêm variation trong comments
- Dùng real browser

---

**Last Updated**: March 5, 2026
