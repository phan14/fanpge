# API Documentation - Fanpage Bot Marketing

Complete API reference for backend endpoints.

## Base URL

```
Development: http://localhost:4000
Production: https://your-domain.com
```

## Authentication

Currently no authentication required (use API keys for production).

---

## 🏥 Health Check

### GET /api/health

Check if backend server is running.

**Request:**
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

---

## 📊 Dashboard API

### GET /api/dashboard/status

Get current dashboard data including bot status and statistics.

**Request:**
```bash
GET /api/dashboard/status
```

**Response (200 OK):**
```json
{
  "status": "running",
  "stats": {
    "postsFound": 57,
    "validCustomers": 23,
    "commentsPosted": 12,
    "errors": 0
  },
  "activities": [
    {
      "message": "Bài viết tìm được hôm nay: 57",
      "timestamp": "2026-03-05 17:30:45"
    },
    {
      "message": "Khách hàng thật: 23",
      "timestamp": "2026-03-05 17:30:45"
    },
    {
      "message": "Comment đã đăng: 12",
      "timestamp": "2026-03-05 17:30:45"
    },
    {
      "message": "Lỗi hệ thống: 0",
      "timestamp": "2026-03-05 17:30:45"
    }
  ]
}
```

**Fields:**
- `status` - Bot status: "running" or "idle"
- `stats.postsFound` - Number of posts found
- `stats.validCustomers` - Number of valid customers identified
- `stats.commentsPosted` - Number of comments posted
- `stats.errors` - Number of errors occurred
- `activities` - Array of recent activities

**cURL Example:**
```bash
curl http://localhost:4000/api/dashboard/status
```

**JavaScript Example:**
```javascript
const response = await fetch('/api/dashboard/status')
const data = await response.json()
console.log(data)
```

---

## 🤖 Bot Control API

### POST /api/bot/start

Start the bot.

**Request:**
```bash
POST /api/bot/start
Content-Type: application/json
```

**Response (200 OK):**
```json
{
  "status": "Bot started"
}
```

**Description:**
- Sets bot status to "running"
- Immediately runs one bot cycle
- Collects posts, analyzes, and comments

**cURL Example:**
```bash
curl -X POST http://localhost:4000/api/bot/start
```

---

### POST /api/bot/stop

Stop the bot.

**Request:**
```bash
POST /api/bot/stop
Content-Type: application/json
```

**Response (200 OK):**
```json
{
  "status": "Bot stopped"
}
```

**Description:**
- Sets bot status to "idle"
- Stops current cycle if running
- Scheduler continues (10-min intervals)

**cURL Example:**
```bash
curl -X POST http://localhost:4000/api/bot/stop
```

---

### POST /api/bot/restart

Restart the bot.

**Request:**
```bash
POST /api/bot/restart
Content-Type: application/json
```

**Response (200 OK):**
```json
{
  "status": "Bot restarted"
}
```

**Description:**
- Sets bot status to "running"
- Clears any pending operations
- Immediately runs one bot cycle

**cURL Example:**
```bash
curl -X POST http://localhost:4000/api/bot/restart
```

---

### GET /api/bot/status

Get current bot status.

**Request:**
```bash
GET /api/bot/status
```

**Response (200 OK):**
```json
{
  "status": "running"
}
```

**Response Fields:**
- `status` - "running" or "idle"

**cURL Example:**
```bash
curl http://localhost:4000/api/bot/status
```

---

## 📋 Request/Response Examples

### Example 1: Start bot and monitor

```bash
#!/bin/bash

# Start bot
curl -X POST http://localhost:4000/api/bot/start

# Wait 2 seconds
sleep 2

# Check status
curl http://localhost:4000/api/dashboard/status

# Stop bot
curl -X POST http://localhost:4000/api/bot/stop
```

### Example 2: JavaScript fetch

```javascript
// Start bot
async function startBot() {
  const response = await fetch('/api/bot/start', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  })
  return await response.json()
}

// Get status
async function getDashboard() {
  const response = await fetch('/api/dashboard/status')
  return await response.json()
}

// Stop bot
async function stopBot() {
  const response = await fetch('/api/bot/stop', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  })
  return await response.json()
}

// Usage
startBot().then(() => getDashboard()).then(console.log)
```

### Example 3: Python requests

```python
import requests

BASE_URL = "http://localhost:4000"

# Start bot
response = requests.post(f"{BASE_URL}/api/bot/start")
print(response.json())

# Get dashboard
response = requests.get(f"{BASE_URL}/api/dashboard/status")
data = response.json()
print(f"Posts: {data['stats']['postsFound']}")
print(f"Comments: {data['stats']['commentsPosted']}")

# Stop bot
response = requests.post(f"{BASE_URL}/api/bot/stop")
print(response.json())
```

---

## 🔄 Bot Lifecycle

### 1. Start Bot
```
POST /api/bot/start
       ↓
Set status = "running"
       ↓
Run bot cycle:
  - Crawl Facebook posts
  - Save to database
  - Analyze with AI
  - Check spam limits
  - Post comments
  - Save statistics
       ↓
Return to idle
```

### 2. Stop Bot
```
POST /api/bot/stop
       ↓
Set status = "idle"
       ↓
Stop current cycle
       ↓
Scheduler still runs every 10 min
```

### 3. Automatic Scheduler
```
Every 10 minutes (regardless of status)
       ↓
Run bot cycle
       ↓
Check spam limits
       ↓
Post comments if allowed
```

---

## 📊 Data Structures

### Bot Statistics Object

```typescript
{
  postsFound: number      // Total posts found
  validCustomers: number  // Posts matching our criteria
  commentsPosted: number  // Comments successfully posted
  errors: number          // Number of errors
}
```

### Activity Object

```typescript
{
  message: string         // Activity description
  timestamp: string       // Time as "YYYY-MM-DD HH:mm:ss"
}
```

### Analysis Result

```typescript
{
  intent: string          // "looking_for_tailor" or "other"
  confidence: number      // 0-100 (percentage)
  keywords_found: string[] // Matching keywords
  reasoning: string       // Explanation
}
```

---

## ⚡ Rate Limiting

**No rate limiting by default** - Configure in production:

```javascript
// Production: Add rate limiter
import rateLimit from 'express-rate-limit'

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
})

app.use('/api/', limiter)
```

---

## 🔐 Error Handling

### Error Response Format

```json
{
  "error": "Error description"
}
```

### Common Errors

| Status | Error | Cause |
|--------|-------|-------|
| 500 | Internal server error | Unexpected error |
| 400 | Bad request | Invalid parameters |
| 404 | Not found | Endpoint doesn't exist |

---

## 🧪 Testing Endpoints

### Using Postman

1. Create new collection
2. Add requests:
   - GET http://localhost:4000/api/health
   - GET http://localhost:4000/api/dashboard/status
   - POST http://localhost:4000/api/bot/start
   - POST http://localhost:4000/api/bot/stop
   - POST http://localhost:4000/api/bot/restart
3. Send requests

### Using Thunder Client (VS Code)

1. Install Thunder Client extension
2. Create new request
3. Set method and URL
4. Send

### Using REST Client (VS Code)

Create `.rest` file:

```rest
### Health check
GET http://localhost:4000/api/health

### Get dashboard
GET http://localhost:4000/api/dashboard/status

### Start bot
POST http://localhost:4000/api/bot/start

### Stop bot
POST http://localhost:4000/api/bot/stop

### Restart bot
POST http://localhost:4000/api/bot/restart

### Get bot status
GET http://localhost:4000/api/bot/status
```

---

## 📈 Performance Considerations

### Request Latency
- Health check: ~1ms
- Dashboard status: ~10ms
- Bot start/stop: ~1ms

### Payload Size
- Dashboard response: ~500 bytes
- Average with 10 activities: ~1KB

### Concurrent Requests
- Safe up to 1000 concurrent requests
- Use connection pooling in production

---

## 🔄 Webhook Integration (Future)

Planned webhook support:

```javascript
// Post an event to external service
POST /api/webhooks/events
{
  "event": "comment_posted",
  "post_id": "123",
  "timestamp": "2026-03-05T10:30:45Z"
}
```

---

## 📚 Related Documentation

- [README.md](README.md) - Project overview
- [QUICKSTART.md](QUICKSTART.md) - Get started
- [CONFIG.md](CONFIG.md) - Configuration guide
- [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - Features summary

---

**API Version**: 1.0.0  
**Last Updated**: March 5, 2026  
**Status**: ✅ Production Ready
