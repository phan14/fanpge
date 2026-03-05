import express from 'express'
import { getInMemoryDb } from '../modules/database/supabaseClient.js'
import { runBotCycle, getBotStatus } from '../scheduler/cronJob.js'

const router = express.Router()

router.post('/start', async (req, res) => {
  const db = getInMemoryDb()
  db.botStatus = 'running'
  
  // Start the bot cycle immediately
  runBotCycle().catch(error => {
    console.error('Error running bot cycle:', error)
    db.stats.errors++
  })

  res.json({ status: 'Bot started' })
})

router.post('/stop', (req, res) => {
  const db = getInMemoryDb()
  db.botStatus = 'idle'
  res.json({ status: 'Bot stopped' })
})

router.post('/restart', async (req, res) => {
  const db = getInMemoryDb()
  db.botStatus = 'running'
  
  // Restart the bot cycle
  runBotCycle().catch(error => {
    console.error('Error running bot cycle:', error)
    db.stats.errors++
  })

  res.json({ status: 'Bot restarted' })
})

router.get('/status', (req, res) => {
  const status = getBotStatus()
  res.json({ status })
})

export default router
