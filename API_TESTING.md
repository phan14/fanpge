# API Testing Guide

Complete API reference and testing guide for Fanpage Bot Marketing Backend.

## 🔗 Base URLs

- **Development**: http://localhost:4000
- **Production**: https://your-domain.com

## 📋 API Endpoints

### 1. Health Check

```bash
GET /api/health
```

**Response (200 OK):**
```json
{
  "status": "ok",
  "timestamp": "2026-03-05T10:30:45.123Z"
}
```

**cURL:**
```bash
curl http://localhost:4000/api/health
```

---

### 2. Dashboard Status

```bash
GET /api/dashboard/status
```

**Response (200 OK):**
```json
{
  "status": "running|idle",
  "stats": {
    "postsFound": 57,
    "validCustomers": 23,
    "commentsPosted": 12,
    "errors": 0
  },
  "activities": [
    {
      "message": "Bài viết tìm được: 57",
      "timestamp": "05/03/2026 10:30:45"
    }
  ]
}
```

**JavaScript:**
```javascript
const response = await fetch('/api/dashboard/status')
const data = await response.json()
console.log(data)
```

**cURL:**
```bash
curl http://localhost:4000/api/dashboard/status
```

---

### 3. Get All Posts

```bash
GET /api/dashboard/posts?limit=50
```

**Query Parameters:**
- `limit` (optional): Number of posts to return (default: 50)

**Response (200 OK):**
```json
{
  "success": true,
  "count": 3,
  "posts": [
    {
      "id": "post_1709631045000",
      "url": "https://facebook.com/groups/12345/posts/67890",
      "keyword": "may áo lớp",
      "content": "Ai biết xưởng may áo lớp giá tốt không?",
      "found_time": "2026-03-05T10:30:45.000Z",
      "source": "facebook_group"
    }
  ]
}
```

**cURL:**
```bash
curl http://localhost:4000/api/dashboard/posts?limit=100
```

---

### 4. Get All Comments

```bash
GET /api/dashboard/comments?limit=100
```

**Query Parameters:**
- `limit` (optional): Number of comments to return (default: 100)

**Response (200 OK):**
```json
{
  "success": true,
  "count": 2,
  "comments": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "post_id": "post_1709631045000",
      "comment_text": "Xưởng may bên mình nhận may số lượng lớn...",
      "comment_time": "2026-03-05T10:35:00.000Z",
      "posts": {
        "id": "post_1709631045000",
        "content": "Ai biết xưởng may áo lớp giá tốt không?"
      }
    }
  ]
}
```

**cURL:**
```bash
curl http://localhost:4000/api/dashboard/comments?limit=200
```

---

### 5. Get Analytics Data

```bash
GET /api/dashboard/analytics
```

**Response (200 OK):**
```json
{
  "success": true,
  "chartData": [
    {
      "name": "04/03/2026",
      "comments": 5,
      "posts": 0,
      "customers": 0
    },
    {
      "name": "05/03/2026",
      "comments": 12,
      "posts": 0,
      "customers": 0
    }
  ],
  "stats": {
    "totalPosts": 57,
    "totalComments": 12,
    "totalCustomers": 23,
    "totalErrors": 0,
    "averageCommentsPerDay": "1.71"
  }
}
```

---

### 6. Get Settings

```bash
GET /api/dashboard/settings
```

**Response (200 OK):**
```json
{
  "success": true,
  "settings": {
    "maxCommentsPerHour": 5,
    "maxCommentsPerDay": 20,
    "delayMinMin": 5,
    "delayMinMax": 15,
    "commentZalo": "0912345678",
    "hasOpenAI": true,
    "hasSupabase": false
  }
}
```

---

### 7. Start Bot

```bash
POST /api/bot/start
```

**Request:**
```bash
curl -X POST http://localhost:4000/api/bot/start
```

**Response (200 OK):**
```json
{
  "status": "Bot started"
}
```

---

### 8. Stop Bot

```bash
POST /api/bot/stop
```

**Request:**
```bash
curl -X POST http://localhost:4000/api/bot/stop
```

**Response (200 OK):**
```json
{
  "status": "Bot stopped"
}
```

---

### 9. Restart Bot

```bash
POST /api/bot/restart
```

**Request:**
```bash
curl -X POST http://localhost:4000/api/bot/restart
```

**Response (200 OK):**
```json
{
  "status": "Bot restarted"
}
```

---

### 10. Get Bot Status

```bash
GET /api/bot/status
```

**Response (200 OK):**
```json
{
  "status": "running|idle|error"
}
```

---

## 🧪 Testing Scenarios

### Scenario 1: Full Bot Cycle

```bash
# 1. Check health
curl http://localhost:4000/api/health

# 2. Start bot
curl -X POST http://localhost:4000/api/bot/start

# 3. Wait 10-15 seconds for cycle
sleep 15

# 4. Get status
curl http://localhost:4000/api/dashboard/status

# 5. Get posts found
curl http://localhost:4000/api/dashboard/posts

# 6. Get comments posted
curl http://localhost:4000/api/dashboard/comments

# 7. Stop bot
curl -X POST http://localhost:4000/api/bot/stop
```

### Scenario 2: Check Analytics

```bash
# Get analytics data
curl http://localhost:4000/api/dashboard/analytics

# Get settings
curl http://localhost:4000/api/dashboard/settings
```

### Scenario 3: JavaScript Frontend Test

```javascript
async function testAPI() {
  try {
    // Health check
    const health = await fetch('/api/health')
    console.log('Health:', await health.json())

    // Start bot
    const start = await fetch('/api/bot/start', { method: 'POST' })
    console.log('Start:', await start.json())

    // Wait
    await new Promise(r => setTimeout(r, 5000))

    // Get status
    const status = await fetch('/api/dashboard/status')
    console.log('Status:', await status.json())

    // Get posts
    const posts = await fetch('/api/dashboard/posts?limit=10')
    console.log('Posts:', await posts.json())

    // Get comments
    const comments = await fetch('/api/dashboard/comments?limit=10')
    console.log('Comments:', await comments.json())

    // Get analytics
    const analytics = await fetch('/api/dashboard/analytics')
    console.log('Analytics:', await analytics.json())
  } catch (error) {
    console.error('Error:', error)
  }
}

testAPI()
```

## 🔑 Error Responses

### 404 Not Found
```json
{
  "error": "Not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error"
}
```

## 📝 Notes

1. **CORS**: Frontend runs on port 5173, backend on 4000. CORS is enabled.
2. **Vite Proxy**: `/api` requests are proxied to `http://localhost:4000`
3. **Real-time Updates**: Dashboard auto-refreshes every 5 seconds
4. **Scheduler**: Bot runs every 10 minutes automatically
5. **Database**: Uses in-memory by default, Supabase if configured

## 🆘 Troubleshooting

### Backend not responding
```bash
# Check if running
curl http://localhost:4000/api/health

# Check ports
netstat -ano | findstr :4000

# Restart
npm run dev:backend
```

### Frontend can't reach API
```bash
# Check vite.config.js proxy
# Make sure /api is proxied to http://localhost:4000
```

### No data in dashboard
```bash
# Start bot
curl -X POST http://localhost:4000/api/bot/start

# Check logs in terminal
# Wait 10-15 seconds for first cycle
```

## 📚 Additional Resources

- See [SETUP.md](SETUP.md) for installation instructions
- See [README.md](../README.md) for project overview
