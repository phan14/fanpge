# Troubleshooting Guide - Fanpage Bot Marketing

## Common Issues and Solutions

### 🚨 Installation Issues

#### Problem: "npm: command not found"
**Solution:**
1. Install Node.js from https://nodejs.org
2. Verify: `node --version` (should be 16+)
3. Verify: `npm --version` (should be 8+)

#### Problem: "Port 4000 is already in use"
**Windows:**
```bash
# Find process using port 4000
netstat -ano | findstr :4000

# Kill the process (replace PID with the number shown)
taskkill /PID <PID> /F

# Or change port in backend/.env
PORT=5000
```

**Mac/Linux:**
```bash
# Find process
lsof -i :4000

# Kill the process
kill -9 <PID>

# Or change port
PORT=5000
```

#### Problem: "Port 5173 is already in use"
```bash
# Same solution as above, but for port 5173
netstat -ano | findstr :5173
```

#### Problem: "EACCES: permission denied"
**Mac/Linux:**
```bash
sudo npm install
# Or
npm install --no-save
```

#### Problem: "Module not found" after npm install
```bash
# Clean install
rm -rf node_modules
rm package-lock.json
npm install

# Install workspace packages
npm install --workspace backend
npm install --workspace frontend
```

---

### 🔌 Backend Issues

#### Problem: "Backend server not starting"

**Check 1: Node.js installed?**
```bash
node --version  # Should be 16+
```

**Check 2: Dependencies installed?**
```bash
npm install --workspace backend
```

**Check 3: No syntax errors?**
```bash
npm run dev:backend
# Look for red error messages
```

**Check 4: Port available?**
```bash
netstat -ano | findstr :4000
# If in use, kill it or change PORT in .env
```

#### Problem: "Cannot find module 'express'"
```bash
cd backend
npm install
```

#### Problem: "OPENAI_API_KEY error"
**Solution 1: Remove the key (fallback to heuristic)**
```env
# In backend/.env, remove or comment out:
# OPENAI_API_KEY=...
```

**Solution 2: Get valid key**
1. Go to https://platform.openai.com/api-keys
2. Create new API key
3. Paste into backend/.env

**Solution 3: Check API key format**
```bash
# Should start with "sk-"
echo $OPENAI_API_KEY
# If blank, key not set correctly
```

#### Problem: "Cannot connect to Supabase"
**Solution:**
1. Check SUPABASE_URL in `.env` - should be https://xxxxx.supabase.co
2. Check SUPABASE_SERVICE_ROLE_KEY - should start with eyJ...
3. Verify keys are correct at supabase.com → Settings → API Keys
4. If keys wrong, bot will fallback to in-memory database (OK for testing)

#### Problem: Bot not running cycle
**Check logs:**
```bash
npm run dev:backend
# Look for [Bot Cycle] messages
```

**Common causes:**
- Scheduler disabled
- Bot status not "running"
- Errors in modules (check logs)

---

### 💻 Frontend Issues

#### Problem: "Frontend not loading at localhost:5173"

**Check 1: Vite running?**
```bash
npm run dev:frontend
# Should show "Local: http://localhost:5173"
```

**Check 2: Browser cache**
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Clear browser cache

**Check 3: Port available?**
```bash
netstat -ano | findstr :5173
```

#### Problem: "Cannot GET /"
**Solution:**
1. Ensure `index.html` exists in root
2. Check Vite config
3. Clear node_modules and reinstall

#### Problem: "API connection failed" (dashboard shows no data)
**Check 1: Backend running?**
```bash
curl http://localhost:4000/api/health
# Should return: {"status":"ok"}
```

**Check 2: CORS configured?**
- Check `backend/src/server.js` has `cors()`
- Should be before routes

**Check 3: API URL correct?**
- Frontend should call http://localhost:4000/api
- Or http://YOUR_DOMAIN:4000/api for production

#### Problem: Tailwind CSS not loading
```bash
# Rebuild Tailwind
npm install --workspace frontend

# Check tailwind.config.js exists
ls frontend/tailwind.config.js

# Restart dev server
npm run dev:frontend
```

---

### 🤖 Bot Logic Issues

#### Problem: Bot not crawling posts
**Check:**
1. Crawler is mock data (expected for now)
2. Check logs: `[Facebook Crawler] Found X posts`
3. Posts should be in stats after crawl

**Solution:**
```javascript
// For testing, edit backend/src/modules/bot/facebookCrawler.js
// Add more mock posts or modify logic
```

#### Problem: AI not analyzing correctly
**Option 1: Check OpenAI**
```bash
# Verify API key
echo $OPENAI_API_KEY

# Check OpenAI account has credits
# https://platform.openai.com/usage/overview
```

**Option 2: Use heuristic (removes OpenAI dependency)**
```env
# Remove or comment out OPENAI_API_KEY
# Bot will use keyword matching instead
```

**Option 3: Adjust confidence threshold**
```javascript
// backend/src/modules/ai/postAnalyzer.js
// Change: if (analysis.confidence >= 50)
// To: if (analysis.confidence >= 30)  // More lenient
// Or: if (analysis.confidence >= 70)  // More strict
```

#### Problem: Comments not posting
**Check limits:**
```javascript
// backend/src/modules/bot/facebookCommenter.js
// Verify checkSpamLimits() works
```

**Check comments in logs:**
```bash
npm run dev:backend
# Look for [Auto-Commenter] messages
```

#### Problem: "Max comments exceeded"
**Solution:**
```env
# Adjust limits in backend/.env
MAX_COMMENTS_PER_HOUR=5      # Currently 5
MAX_COMMENTS_PER_DAY=20      # Currently 20

# Or increase them:
MAX_COMMENTS_PER_HOUR=10
MAX_COMMENTS_PER_DAY=40
```

---

### 📊 Database Issues

#### Problem: "Cannot save posts to Supabase"

**Check:**
1. SUPABASE_URL correct?
2. SUPABASE_SERVICE_ROLE_KEY correct?
3. Tables exist? (posts, comments)
4. Internet connection?

**Solution:**
```bash
# Check connection
curl https://your-supabase-url/rest/v1/posts

# If fails, remove keys from .env
# Bot will use in-memory database (OK for development)
```

#### Problem: "In-memory data lost after restart"
**Expected behavior** - in-memory DB clears on restart.

**Solution for persistence:**
1. Set up Supabase
2. Add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY
3. Restart backend
4. Data now persists

#### Problem: "Database getting too large"
**Solution:**
```sql
-- Archive old posts (monthly)
DELETE FROM posts WHERE found_time < NOW() - INTERVAL '3 months';

-- Or update Supabase storage plan
```

---

### 🔧 Configuration Issues

#### Problem: ".env not working"

**Check 1: File exists?**
```bash
ls backend/.env
```

**Check 2: Correct location?**
```bash
# Should be in backend/ folder
backend/.env  # ✅ Correct
.env           # ❌ Wrong
```

**Check 3: Format correct?**
```env
# Each line: KEY=VALUE (no spaces)
OPENAI_API_KEY=sk-xxxxx  # ✅ Correct
OPENAI_API_KEY = sk-xxxxx # ❌ Wrong (spaces)
# OPENAI_API_KEY=sk-xxxxx # ❌ Wrong (commented)
```

**Check 4: Restart server**
```bash
# Stop: Ctrl+C
# Changes to .env need server restart
npm run dev:backend
```

#### Problem: "undefined" in environment variables"
**Solution:**
```javascript
// Access variables correctly:
process.env.OPENAI_API_KEY  // ✅ Correct

// Check if value set:
if (!process.env.OPENAI_API_KEY) {
  console.log('OpenAI key not set, using heuristic')
}
```

---

### 📱 Dashboard Issues

#### Problem: "Stats show 0 but bot ran"

**Check:**
1. Bot finished cycle?
2. Wait 5 seconds for dashboard refresh
3. Stats update automatically every 5 seconds

**Refresh:**
```bash
# Manual refresh
Ctrl+R or Cmd+R
```

#### Problem: "Status stuck at RUNNING"

**Solution:**
```bash
# Stop bot via API
curl -X POST http://localhost:4000/api/bot/stop

# Or edit database directly (in-memory)
# Restart backend
npm run dev:backend
```

#### Problem: "Activity feed not updating"
**Solution:**
1. Wait 5 seconds
2. Check backend logs for new activities
3. Manual refresh (Ctrl+R)

---

### 🔐 Security Issues

#### Problem: ".env committed to git"
**Solution:**
```bash
# Remove from git history
git rm --cached backend/.env
git commit -m "Remove .env from tracking"

# Verify .gitignore has it
echo "backend/.env" >> .gitignore
```

#### Problem: "API keys exposed in logs"
**Solution:**
```javascript
// Don't log sensitive data
console.log(`Key: ${process.env.OPENAI_API_KEY}`)  // ❌ Bad
console.log(`Key: ${process.env.OPENAI_API_KEY.slice(0,5)}...`)  // ✅ Better
console.log('Using OpenAI')  // ✅ Best
```

---

### ⚡ Performance Issues

#### Problem: "Dashboard very slow"
**Check:**
1. Backend running: `curl http://localhost:4000/api/health`
2. Network tab in DevTools (F12)
3. Too many activities in feed? (paginate)

**Solution:**
```javascript
// Limit activities shown
const MAX_ACTIVITIES = 10
activities.slice(0, MAX_ACTIVITIES)
```

#### Problem: "High memory usage"
**Check:**
```bash
# Monitor memory (Mac/Linux)
top -p $(pgrep -f "node.*server.js")

# Monitor memory (Windows)
tasklist | findstr node
```

**Solution:**
```javascript
// Limit in-memory posts
const MAX_POSTS = 1000
if (posts.length > MAX_POSTS) {
  posts = posts.slice(-500)
}
```

---

### 🐛 Debugging Tips

#### Enable Verbose Logging
```javascript
// Add to backend/src/server.js
if (process.env.DEBUG === 'true') {
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`)
    next()
  })
}
```

```bash
DEBUG=true npm run dev:backend
```

#### Check Network Requests
1. Open DevTools: F12
2. Go to Network tab
3. Perform action (click bot button)
4. See requests and responses

#### Check Browser Console
1. Open DevTools: F12
2. Go to Console tab
3. Look for errors (red messages)
4. Click to see details

#### Check Backend Logs
```bash
npm run dev:backend
# Watch for [timestamp] [Module] message
```

---

### 📞 Getting Help

**Before asking for help:**
1. ✅ Check this guide
2. ✅ Check README.md
3. ✅ Check QUICKSTART.md
4. ✅ Check your .env file
5. ✅ Check logs (both frontend and backend)
6. ✅ Try restarting (npm run dev)

**When reporting issues:**
1. Include error message (exact text)
2. Include logs output
3. Include steps to reproduce
4. Include OS and Node version

---

**Last Updated**: March 5, 2026  
**Version**: 1.0
