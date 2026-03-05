import express from 'express'
import { getInMemoryDb, getPosts, getAllComments } from '../modules/database/supabaseClient.js'

const router = express.Router()

router.get('/status', (req, res) => {
  const db = getInMemoryDb()

  res.json({
    status: db.botStatus === 'running' ? 'running' : 'idle',
    stats: db.stats,
    activities: [
      {
        message: `Bài viết tìm được: ${db.stats.postsFound}`,
        timestamp: new Date().toLocaleString('vi-VN')
      },
      {
        message: `Khách hàng thật: ${db.stats.validCustomers}`,
        timestamp: new Date().toLocaleString('vi-VN')
      },
      {
        message: `Comment đã đăng: ${db.stats.commentsPosted}`,
        timestamp: new Date().toLocaleString('vi-VN')
      },
      {
        message: `Lỗi hệ thống: ${db.stats.errors}`,
        timestamp: new Date().toLocaleString('vi-VN')
      }
    ]
  })
})

// GET /api/dashboard/posts - Get all posts
router.get('/posts', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50
    const posts = await getPosts(limit)

    res.json({
      success: true,
      count: posts.length,
      posts: posts
    })
  } catch (error) {
    console.error('[Dashboard] Error fetching posts:', error)
    res.status(500).json({ success: false, error: error.message })
  }
})

// GET /api/dashboard/comments - Get all comments
router.get('/comments', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 100
    const comments = await getAllComments(limit)

    res.json({
      success: true,
      count: comments.length,
      comments: comments
    })
  } catch (error) {
    console.error('[Dashboard] Error fetching comments:', error)
    res.status(500).json({ success: false, error: error.message })
  }
})

// GET /api/dashboard/analytics - Get analytics data
router.get('/analytics', (req, res) => {
  const db = getInMemoryDb()

  // Group comments by day for last 7 days
  const last7Days = []
  for (let i = 6; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    const dateStr = date.toLocaleDateString('vi-VN')

    const dayComments = db.comments.filter(c =>
      new Date(c.comment_time).toLocaleDateString('vi-VN') === dateStr
    ).length

    last7Days.push({
      name: dateStr,
      comments: dayComments,
      posts: 0,
      customers: 0
    })
  }

  res.json({
    success: true,
    chartData: last7Days,
    stats: {
      totalPosts: db.stats.postsFound,
      totalComments: db.stats.commentsPosted,
      totalCustomers: db.stats.validCustomers,
      totalErrors: db.stats.errors,
      averageCommentsPerDay: db.stats.commentsPosted > 0 ? (db.stats.commentsPosted / 7).toFixed(2) : 0
    }
  })
})

// GET /api/dashboard/settings - Get current settings
router.get('/settings', (req, res) => {
  res.json({
    success: true,
    settings: {
      maxCommentsPerHour: parseInt(process.env.MAX_COMMENTS_PER_HOUR || '5'),
      maxCommentsPerDay: parseInt(process.env.MAX_COMMENTS_PER_DAY || '20'),
      delayMinMin: parseInt(process.env.COMMENT_DELAY_MINUTES_MIN || '5'),
      delayMinMax: parseInt(process.env.COMMENT_DELAY_MINUTES_MAX || '15'),
      commentZalo: process.env.COMMENT_ZALO || 'Not set',
      hasOpenAI: !!process.env.OPENAI_API_KEY,
      hasSupabase: !!(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY)
    }
  })
})

export default router
