import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import dashboardRoutes from './routes/dashboard.js'
import botRoutes from './routes/bot.js'
import { initScheduler } from './scheduler/cronJob.js'
import { initDatabase } from './modules/database/supabaseClient.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 4000

// Middleware
app.use(cors())
app.use(express.json())

// Initialize database
await initDatabase()

// Initialize scheduler
initScheduler()

// Routes
app.use('/api/dashboard', dashboardRoutes)
app.use('/api/bot', botRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Error handling
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ error: 'Internal server error' })
})

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`)
})
