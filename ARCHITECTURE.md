# Architecture Diagrams - Fanpage Bot Marketing

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    USER'S BROWSER                            │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │             REACT DASHBOARD (Frontend)                 │ │
│  │                                                        │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐            │ │
│  │  │  Header  │  │  Status  │  │  Control │            │ │
│  │  │          │  │  Card    │  │  Panel   │            │ │
│  │  └──────────┘  └──────────┘  └──────────┘            │ │
│  │                                                        │ │
│  │  ┌──────────┐  ┌──────────────┐                       │ │
│  │  │  Stats   │  │  Recent      │                       │ │
│  │  │  Grid    │  │  Activity    │                       │ │
│  │  └──────────┘  └──────────────┘                       │ │
│  │                                                        │ │
│  │  Port: 5173                                           │ │
│  └────────────────────────────────────────────────────────┘ │
│                           │                                  │
│                    HTTP Requests                             │
│                           ▼                                  │
└─────────────────────────────────────────────────────────────┘
                             │
                             │ REST API
                             │
         ┌───────────────────┴────────────────────┐
         │                                        │
         ▼                                        ▼
┌──────────────────────┐           ┌──────────────────────┐
│   Dashboard Routes   │           │   Bot Routes         │
│  /api/dashboard/*    │           │  /api/bot/*          │
└──────────────────────┘           └──────────────────────┘
         │                                │
         └────────┬─────────────────────┬─┘
                  │                     │
                  ▼                     ▼
         ┌────────────────────────────────────────┐
         │    EXPRESS API SERVER (Backend)        │
         │      Port: 4000                        │
         │                                        │
         │  ┌──────────────────────────────────┐ │
         │  │    Middleware                    │ │
         │  │ - CORS                           │ │
         │  │ - JSON Parser                    │ │
         │  │ - Error Handling                 │ │
         │  └──────────────────────────────────┘ │
         └────────────────────────────────────────┘
                  │
        ┌─────────┼─────────┬──────────────┐
        │         │         │              │
        ▼         ▼         ▼              ▼
   ┌────────┐┌────────┐┌────────┐┌──────────────┐
   │Crawler ││ AI     ││Comment ││  Scheduler   │
   │Module  ││Analyzer││Module  ││  (Cron Job)  │
   └────────┘└────────┘└────────┘└──────────────┘
        │         │         │              │
        └─────────┴─────────┴──────────────┘
                  │
                  ▼
         ┌────────────────────┐
         │    DATABASE        │
         │                    │
         │ ┌────────────────┐ │
         │ │  Supabase      │ │
         │ │  (Production)  │ │
         │ └────────────────┘ │
         │         OR         │
         │ ┌────────────────┐ │
         │ │  In-Memory     │ │
         │ │  (Development) │ │
         │ └────────────────┘ │
         │                    │
         │  Tables:           │
         │  - posts           │
         │  - comments        │
         └────────────────────┘
```

## 🔄 Request/Response Flow

```
User Action (Click "Start Bot")
         │
         ▼
┌─────────────────────┐
│ Frontend Sends POST │
│ /api/bot/start      │
└─────────────────────┘
         │
         ▼
┌─────────────────────────────┐
│ Express Router (bot.js)      │
│ Receives request            │
└─────────────────────────────┘
         │
         ▼
┌─────────────────────────────┐
│ Bot Controller              │
│ - Set status = "running"    │
│ - Call runBotCycle()        │
└─────────────────────────────┘
         │
         ▼
┌──────────────────────────────────────┐
│ Bot Cycle (cronJob.js)               │
│                                      │
│ Step 1: Crawl Facebook               │
│ → facebookCrawler.js                 │
│                                      │
│ Step 2: Save Posts                   │
│ → supabaseClient.js                  │
│                                      │
│ Step 3: Analyze Each Post            │
│ → postAnalyzer.js                    │
│ → OpenAI API (if available)          │
│                                      │
│ Step 4: Check Spam Limits            │
│ → facebookCommenter.js               │
│                                      │
│ Step 5: Post Comments                │
│ → facebookCommenter.js               │
│                                      │
│ Step 6: Save Comments                │
│ → supabaseClient.js                  │
│                                      │
│ Step 7: Update Stats                 │
│ → Update in-memory DB                │
└──────────────────────────────────────┘
         │
         ▼
┌─────────────────────┐
│ Return Response:    │
│ { status: "Bot     │
│   started" }        │
└─────────────────────┘
         │
         ▼
┌─────────────────────┐
│ Frontend Receives   │
│ Starts Auto-Polling │
│ /api/dashboard/     │
│ status every 5s     │
└─────────────────────┘
         │
         ▼
┌─────────────────────┐
│ Dashboard Updates   │
│ - Status Card       │
│ - Stats Grid        │
│ - Activity Feed     │
└─────────────────────┘
```

## 🧠 AI Decision Flow

```
Post Content from Facebook
         │
         ▼
┌─────────────────────────────┐
│ Check OpenAI API Key        │
└─────────────────────────────┘
         │
    ┌────┴────┐
    │          │
   YES        NO
    │          │
    ▼          ▼
┌───────┐  ┌──────────┐
│OpenAI │  │Heuristic │
│ GPT   │  │Keywords  │
│       │  │Matching  │
└───────┘  └──────────┘
    │          │
    │          ├─ Search for keywords
    │          │  in post content
    │          │
    │          ├─ Count matches
    │          │
    │          └─ Confidence =
    │             matches × 15%
    │
    └────┬─────┘
         │
         ▼
┌──────────────────────────┐
│ Analysis Result          │
│ {                        │
│   intent: string,        │
│   confidence: number,    │
│   keywords: [],          │
│   reasoning: string      │
│ }                        │
└──────────────────────────┘
         │
         ▼
┌──────────────────────────┐
│ Should Comment?          │
│ confidence >= 50% ?      │
└──────────────────────────┘
         │
    ┌────┴────┐
    │          │
   YES        NO
    │          │
    ▼          ▼
┌────────┐  ┌──────────┐
│Comment │  │Skip Post │
│Post    │  │          │
└────────┘  └──────────┘
```

## 📦 Module Dependencies

```
Frontend (React)
  ├── App.jsx (Main component)
  ├── components/
  │   ├── DashboardHeader
  │   ├── BotStatusCard
  │   ├── StatsGrid
  │   ├── BotControlPanel
  │   └── RecentActivity
  └── axios (HTTP client)

Backend (Node.js)
  ├── server.js (Express entry)
  ├── routes/
  │   ├── dashboard.js
  │   └── bot.js
  ├── modules/
  │   ├── bot/
  │   │   ├── facebookCrawler.js
  │   │   │   └── playwright
  │   │   └── facebookCommenter.js
  │   ├── ai/
  │   │   └── postAnalyzer.js
  │   │       └── openai (optional)
  │   └── database/
  │       └── supabaseClient.js
  │           └── @supabase/supabase-js
  └── scheduler/
      └── cronJob.js
          ├── node-cron
          └── (calls all modules above)
```

## 🔌 Data Model

```
┌────────────────────────────────┐
│         POST                    │
├────────────────────────────────┤
│ id (uuid)                      │
│ post_url (text)                │
│ keyword (text)                 │
│ content (text)                 │
│ found_time (timestamp)         │
│ source (text)                  │
│ created_at (timestamp)         │
└────────────────────────────────┘
           │
           │ 1:N
           │
           ▼
┌────────────────────────────────┐
│       COMMENT                   │
├────────────────────────────────┤
│ id (uuid)                      │
│ post_id (uuid, FK)             │
│ comment_text (text)            │
│ comment_time (timestamp)       │
│ created_at (timestamp)         │
└────────────────────────────────┘

In-Memory Structure:
{
  posts: [
    {
      id, post_url, keyword,
      content, found_time, source
    }
  ],
  comments: [
    {
      id, post_id, comment_text,
      comment_time
    }
  ],
  keywords: [
    'cần xưởng may',
    'tìm xưởng may',
    ...
  ],
  botStatus: 'running' | 'idle',
  stats: {
    postsFound,
    validCustomers,
    commentsPosted,
    errors
  }
}
```

## ⏱️ Timing Diagram

```
Timeline:
─────────────────────────────────────────────────────→ Time

T=0:00   User clicks "Start Bot"
         │
         ▼
         API: POST /api/bot/start
         │
         ├─ Set status = "running"
         ├─ Start bot cycle
         │

T=0:10   Facebook Crawler
         │
         ├─ Search posts
         ├─ Extract content
         │

T=0:20   AI Analyzer
         │
         ├─ Analyze each post
         ├─ Check confidence
         │

T=0:30   Comment Posting
         │
         ├─ Check spam limits
         ├─ Post comment
         ├─ Random delay (5-15 min)
         │

T=0:40   Database Save
         │
         ├─ Save post
         ├─ Save comment
         ├─ Update stats
         │

T=0:50   Cycle Complete
         │
         └─ Set status = "idle"
         
         Wait until next interval...

T=10:00  Scheduler runs (every 10 min)
         │
         └─ Repeat bot cycle if allowed

OR       User clicks "Restart Bot"
         │
         └─ Start new cycle immediately
```

## 🌍 Deployment Architecture

```
┌─────────────────────────────────────────────────────┐
│         Development                                 │
├─────────────────────────────────────────────────────┤
│  Vite Dev Server (Frontend)  ← npm run dev:frontend│
│  Express Server (Backend)     ← npm run dev:backend │
│  In-Memory Database                                │
│  Mock Facebook Data                                │
└─────────────────────────────────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────────┐
│         Production (Vercel / Heroku)               │
├─────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────┐  │
│  │  Frontend (Static)                          │  │
│  │  - Build: npm run build                     │  │
│  │  - Deploy to Vercel/Netlify                 │  │
│  │  - CDN: Edge cache                          │  │
│  └─────────────────────────────────────────────┘  │
│                      │                             │
│                      │ API calls                   │
│                      ▼                             │
│  ┌─────────────────────────────────────────────┐  │
│  │  Backend (Serverless / Container)           │  │
│  │  - Deploy to Vercel / Heroku                │  │
│  │  - Environment: production                  │  │
│  │  - Cron: Vercel Cron / External             │  │
│  └─────────────────────────────────────────────┘  │
│                      │                             │
│                      │ Database queries            │
│                      ▼                             │
│  ┌─────────────────────────────────────────────┐  │
│  │  Supabase (Database)                        │  │
│  │  - PostgreSQL backend                       │  │
│  │  - Realtime subscriptions                   │  │
│  │  - Automated backups                        │  │
│  └─────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
```

---

**Diagram Version**: 1.0  
**Last Updated**: March 5, 2026
