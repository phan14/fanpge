import cron from 'node-cron'
import { crawlFacebookPosts } from '../modules/bot/facebookCrawler.js'
import { analyzePost, shouldComment } from '../modules/ai/postAnalyzer.js'
import {
  getRandomComment,
  postComment,
  checkSpamLimits,
  getRandomDelay,
  hasCommentedOnPost
} from '../modules/bot/facebookCommenter.js'
import { savePosts, saveComment, getInMemoryDb, saveBotStats } from '../modules/database/supabaseClient.js'

let isRunning = false

export function initScheduler() {
  // Run every 10 minutes
  cron.schedule('*/10 * * * *', async () => {
    if (isRunning) {
      console.log('[Scheduler] Bot is already running, skipping this cycle')
      return
    }

    try {
      await runBotCycle()
    } catch (error) {
      console.error('[Scheduler] Critical error in bot cycle:', error)
      const db = getInMemoryDb()
      db.stats.errors++
    }
  })

  console.log('[Scheduler] Bot scheduler initialized (runs every 10 minutes)')
}

export async function runBotCycle() {
  isRunning = true
  console.log('\n[Bot Cycle] Starting bot cycle at', new Date().toISOString())

  try {
    const db = getInMemoryDb()

    // Step 1: Crawl Facebook posts
    console.log('[Bot Cycle] Step 1: Crawling Facebook posts')
    const newPosts = await crawlFacebookPosts()
    if (newPosts.length > 0) {
      await savePosts(newPosts)
      db.stats.postsFound += newPosts.length
    }

    // Step 2: Check spam limits
    console.log('[Bot Cycle] Step 2: Checking spam limits')
    const spamCheck = await checkSpamLimits()
    if (!spamCheck.canComment) {
      console.log('[Bot Cycle] Spam limits reached, skipping comment posting')
      isRunning = false
      return
    }

    // Step 3: Analyze posts and post comments
    console.log('[Bot Cycle] Step 3: Analyzing posts and posting comments')
    for (const post of newPosts) {
      // Check if already commented
      const hasCommented = await hasCommentedOnPost(post.id)
      if (hasCommented) {
        console.log(`[Bot Cycle] Already commented on post ${post.id}, skipping`)
        continue
      }

      // Analyze post
      const analysis = await analyzePost(post.content)
      console.log(`[Bot Cycle] Analysis for post: ${JSON.stringify(analysis)}`)

      if (shouldComment(analysis)) {
        db.stats.validCustomers++

        // Check spam limits again
        const currentLimits = await checkSpamLimits()
        if (!currentLimits.canComment) {
          console.log('[Bot Cycle] Reached spam limits, stopping comment posting')
          break
        }

        // Post comment with random delay
        try {
          const comment = await getRandomComment()
          await postComment(post.url, comment)
          await saveComment(post.id, comment)
          db.stats.commentsPosted++

          // Random delay before next comment
          const delay = await getRandomDelay()
          console.log(`[Bot Cycle] Waiting ${delay / 60000} minutes before next comment`)
          await new Promise(resolve => setTimeout(resolve, delay))
        } catch (error) {
          console.error('[Bot Cycle] Error posting comment:', error)
          db.stats.errors++
        }
      }
    }

    console.log('[Bot Cycle] Cycle completed successfully')
    db.botStatus = 'idle'
  } finally {
    isRunning = false
  }
}

export function setManualBotStatus(status) {
  const db = getInMemoryDb()
  db.botStatus = status
}

export function getBotStatus() {
  const db = getInMemoryDb()
  return db.botStatus
}

export function getIsRunning() {
  return isRunning
}
