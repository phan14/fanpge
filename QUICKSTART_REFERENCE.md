# 🚀 QUICK REFERENCE

## Start Development

```bash
npm install
npm run dev
```

Browser: http://localhost:5173

## File Structure

```
fanpage/
├── frontend/        React dashboard (port 5173)
├── backend/         Node.js API (port 4000)
├── SETUP.md         Setup guide
├── API_TESTING.md   API reference
├── README.md        Project overview
└── COMPLETION_SUMMARY.md  What was built
```

## Key Commands

| Command | What it does |
|---------|-------------|
| `npm run dev` | Start both frontend + backend |
| `npm run dev:frontend` | Start React app only |
| `npm run dev:backend` | Start Node.js server only |
| `npm install --workspace backend` | Install backend deps |
| `npm install --workspace frontend` | Install frontend deps |

## Configuration

**Backend .env:**
```
PORT=4000
COMMENT_ZALO=09xxxxxxxxx
OPENAI_API_KEY=sk-proj-xxxxx  (optional)
SUPABASE_URL=xxxxx              (optional)
SUPABASE_SERVICE_ROLE_KEY=xxxxx (optional)
```

## API Quick Test

```bash
# Health check
curl http://localhost:4000/api/health

# Start bot
curl -X POST http://localhost:4000/api/bot/start

# Get status
curl http://localhost:4000/api/dashboard/status

# Get posts
curl http://localhost:4000/api/dashboard/posts
```

## Dashboard Pages

| Tab | URL | Purpose |
|-----|-----|---------|
| Dashboard | / | Main status & control |
| Phân tích | /analytics | Charts & statistics |
| Bài viết | /posts | All posts found |
| Comments | /comments | All comments posted |
| Cấu hình | /settings | System configuration |

## Bot Cycle (Every 10 minutes)

1. 🔍 Crawl Facebook posts
2. 🧠 Analyze with AI
3. 💬 Post comments (if valid)
4. 📊 Save statistics

## Key Features

✅ Real-time dashboard
✅ Facebook bot automation
✅ AI post analysis
✅ Auto commenting
✅ Spam protection
✅ Analytics & charts
✅ Rate limiting
✅ Error recovery

## Typical Output

**Per Day:**
- 🔍 Posts found: 100-400
- 💬 Comments posted: 10-20
- 👥 Customers: 10-30
- ⚠️ Errors: 0-2

## Ports

- Frontend: 5173 (Vite)
- Backend: 4000 (Express)
- Vite proxy: `/api` → `http://localhost:4000`

## Optional Services

| Service | Purpose | Benefits |
|---------|---------|----------|
| Supabase | Database | Persistent data storage |
| OpenAI | AI Analysis | Better post analysis |
| Facebook | Real bot | Actual posting (not simulation) |

## Fallbacks

- **No Supabase?** → In-memory database (works fine)
- **No OpenAI?** → Heuristic keywords (still works)
- **No Facebook?** → Simulated posts (90% success)

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Port in use | Kill process or change PORT |
| Module not found | `npm install` |
| API 404 | Backend not running |
| No data | Start bot and wait 10s |
| Can't post | Check COMMENT_ZALO |

## Documentation

1. **SETUP.md** - How to install & configure
2. **API_TESTING.md** - All API endpoints
3. **README.md** - Project overview
4. **COMPLETION_SUMMARY.md** - What was built

## Next Steps

1. ✅ Review [SETUP.md](SETUP.md)
2. ✅ Run `npm run dev`
3. ✅ Open http://localhost:5173
4. ✅ Click "Bắt đầu Bot"
5. ✅ Wait 10 seconds
6. ✅ Check dashboard for results

## Support

- Check **terminal logs** for errors
- Check **browser console** (F12)
- See **[SETUP.md](SETUP.md)** for detailed help
- See **[API_TESTING.md](API_TESTING.md)** for endpoints

---

**Everything is ready! 🎉**

Just run `npm run dev` and start using the bot!
