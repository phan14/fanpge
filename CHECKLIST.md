# Getting Started Checklist

Complete these steps to get your Fanpage Bot Marketing up and running.

## ✅ Pre-Setup

- [ ] Node.js 16+ installed (`node --version`)
- [ ] npm or yarn installed (`npm --version`)
- [ ] Git configured (optional)
- [ ] Text editor or IDE ready (VS Code recommended)

## 📥 Installation

- [ ] Clone/download project
- [ ] Open terminal in project root
- [ ] Run: `npm install`
- [ ] Run: `npm install --workspace frontend`
- [ ] Run: `npm install --workspace backend`

## 🔧 Configuration

### Minimal Setup (Works immediately)

- [ ] No config needed! Bot works with in-memory database
- [ ] Run: `npm run dev`
- [ ] Open: http://localhost:5173
- [ ] Click "Bắt đầu Bot" button

### Full Setup (Recommended)

**Backend Environment**
- [ ] Copy `backend/.env.example` to `backend/.env`
- [ ] Edit `backend/.env`:
  - [ ] Set `COMMENT_ZALO` to your actual Zalo number
  - [ ] (Optional) Add `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`
  - [ ] (Optional) Add `OPENAI_API_KEY` from platform.openai.com
  - [ ] Adjust `MAX_COMMENTS_PER_HOUR` and `MAX_COMMENTS_PER_DAY`

**Database Setup (Optional but Recommended)**
- [ ] Create Supabase account at supabase.com
- [ ] Create new project
- [ ] Create `posts` table with schema:
  ```sql
  id (UUID, Primary Key)
  post_url (Text)
  keyword (Text)
  content (Text)
  found_time (Timestamp, default: now())
  source (Text, default: 'facebook_search')
  created_at (Timestamp, default: now())
  ```
- [ ] Create `comments` table with schema:
  ```sql
  id (UUID, Primary Key)
  post_id (UUID, Foreign Key → posts)
  comment_text (Text)
  comment_time (Timestamp, default: now())
  created_at (Timestamp, default: now())
  ```
- [ ] Copy URL and Service Role Key to `.env`

**AI Setup (Optional)**
- [ ] Create OpenAI account at platform.openai.com
- [ ] Create API key
- [ ] Add to `backend/.env` as `OPENAI_API_KEY`

## 🚀 Running the Project

### Development Mode

```bash
npm run dev
```

This starts:
- Frontend: http://localhost:5173
- Backend: http://localhost:4000
- Auto-reload on file changes

**Or run separately:**
```bash
# Terminal 1
npm run dev:frontend

# Terminal 2
npm run dev:backend
```

### Production Mode

```bash
npm run build
npm run start
```

## 📖 Documentation Review

Read in order:

1. [ ] **PROJECT_SUMMARY.md** - What was built
2. [ ] **QUICKSTART.md** - 5-minute setup
3. [ ] **README.md** - Full project documentation
4. [ ] **CONFIG.md** - Detailed configuration
5. [ ] **API.md** - API reference

## 🧪 Testing the Bot

### Test Flow

1. [ ] Open dashboard at http://localhost:5173
2. [ ] Check bot status (should show "IDLE")
3. [ ] Check statistics (should be 0)
4. [ ] Click "Bắt đầu Bot" button
5. [ ] Watch bot status change to "RUNNING"
6. [ ] Check backend logs for activity
7. [ ] Wait for bot cycle to complete (~5 seconds)
8. [ ] Statistics should update
9. [ ] Status should return to "IDLE"

### Expected Behavior

```
Time 0:00s - Click "Bắt đầu Bot"
Time 0:05s - Bot crawling posts...
Time 0:10s - AI analyzing...
Time 0:15s - Comments posted
Time 0:20s - Dashboard updated
Time 0:25s - Bot idle
```

### Check Logs

Watch backend logs for messages like:
```
[Bot Cycle] Starting bot cycle
[Facebook Crawler] Found X posts
[AI Analyzer] Analyzing post
[Bot Cycle] Comment posted successfully
[Bot Cycle] Cycle completed successfully
```

## 🔌 API Testing

### Quick Test

```bash
# Check server is running
curl http://localhost:4000/api/health

# Get dashboard data
curl http://localhost:4000/api/dashboard/status

# Start bot
curl -X POST http://localhost:4000/api/bot/start

# Stop bot
curl -X POST http://localhost:4000/api/bot/stop
```

### Use Postman (Recommended)

1. [ ] Install Postman
2. [ ] Create new collection "Fanpage Bot"
3. [ ] Add requests:
   - [ ] GET http://localhost:4000/api/health
   - [ ] GET http://localhost:4000/api/dashboard/status
   - [ ] POST http://localhost:4000/api/bot/start
   - [ ] POST http://localhost:4000/api/bot/stop
4. [ ] Test each endpoint

## 🎯 Customization

### Modify Comment Templates

Edit `backend/src/modules/bot/facebookCommenter.js`:

```javascript
const COMMENT_TEMPLATES = [
  `Your custom comment 1...`,
  `Your custom comment 2...`,
  `Your custom comment 3...`
]
```

- [ ] Updated at least 3 templates
- [ ] Each template has Zalo number
- [ ] Templates are unique

### Add Custom Keywords

Edit `backend/src/modules/bot/facebookCrawler.js`:

```javascript
const KEYWORDS = [
  'cần xưởng may',
  'YOUR_KEYWORD_1',
  'YOUR_KEYWORD_2'
]
```

- [ ] Added keywords relevant to your business
- [ ] Keywords are in Vietnamese
- [ ] Keywords are specific enough

### Adjust Spam Settings

Edit `backend/.env`:

```env
MAX_COMMENTS_PER_HOUR=5    # Adjust as needed
MAX_COMMENTS_PER_DAY=20    # Adjust as needed
COMMENT_DELAY_MINUTES_MIN=5
COMMENT_DELAY_MINUTES_MAX=15
```

- [ ] Set limits appropriate for your risk tolerance
- [ ] Conservative: 3-10 per day
- [ ] Balanced: 15-25 per day
- [ ] Aggressive: 30+ per day (high risk!)

## 🐛 Troubleshooting

### Issue: Port already in use

```bash
# On Windows
netstat -ano | findstr :4000
taskkill /PID <PID> /F

# On Mac/Linux
lsof -i :4000
kill -9 <PID>
```

- [ ] Resolved port conflict

### Issue: Module not found

```bash
npm install
npm install --workspace backend
npm install --workspace frontend
```

- [ ] Reinstalled dependencies

### Issue: OPENAI_API_KEY error

```bash
# Option 1: Remove the key (fallback to heuristic)
# Edit .env and comment out OPENAI_API_KEY

# Option 2: Get valid key
# 1. Go to platform.openai.com
# 2. Create/copy API key
# 3. Add to .env
```

- [ ] Fixed API key issue

### Issue: Bot not posting comments

Check:
- [ ] Backend running: `npm run dev:backend`
- [ ] Check logs for errors
- [ ] Verify database connection
- [ ] Check spam limits not exceeded

## ✨ Final Checks

### Code Quality

- [ ] No console errors in browser
- [ ] No errors in terminal
- [ ] All API endpoints responding
- [ ] Dashboard displaying correctly

### Functionality

- [ ] Dashboard loads
- [ ] Bot status shows correctly
- [ ] Statistics display
- [ ] Start/Stop buttons work
- [ ] Recent activity updates

### Performance

- [ ] Dashboard loads in < 2 seconds
- [ ] API responses fast
- [ ] No memory leaks (check in DevTools)
- [ ] No console errors

### Security

- [ ] `.env` not committed to git
- [ ] No API keys in code
- [ ] No passwords in repository
- [ ] `.gitignore` configured

## 📝 Next Steps

- [ ] Set up Supabase for production database
- [ ] Add OpenAI API for better AI
- [ ] Customize for your business
- [ ] Test spam protection settings
- [ ] Monitor first runs carefully
- [ ] Read CONFIG.md for advanced options

## 🚀 Going Live

When ready for production:

- [ ] Use real Supabase project
- [ ] Add OpenAI API key
- [ ] Set conservative spam limits (5/hour, 20/day)
- [ ] Monitor logs regularly
- [ ] Have a kill switch ready
- [ ] Test on small audience first

## 📞 Need Help?

1. [ ] Check README.md
2. [ ] Check QUICKSTART.md
3. [ ] Check CONFIG.md
4. [ ] Check API.md
5. [ ] Review error messages in logs
6. [ ] Check browser console (F12)

## ✅ All Done!

- [ ] All checks passed
- [ ] System running smoothly
- [ ] Ready to monitor and optimize

Congratulations! Your Fanpage Bot Marketing system is ready to go! 🎉

---

**Last Checklist Update**: March 5, 2026  
**Status**: Ready for Production
