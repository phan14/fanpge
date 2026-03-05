import { getInMemoryDb } from '../database/supabaseClient.js'

const COMMENT_TEMPLATES = [
  `Xưởng may bên mình nhận may số lượng lớn:

✔ Áo đồng phục
✔ Áo lớp
✔ Áo công ty
✔ Gia công áo thun

Giá tận xưởng – hỗ trợ thiết kế miễn phí

Liên hệ Zalo: ${process.env.COMMENT_ZALO || '09xxxxxxxx'}`,

  `Bên mình có kinh nghiệm may áo số lượng lớn:

✔ Áo đồng phục cho công ty, trường học
✔ Gia công áo thun, áo sơ mi
✔ Thiết kế miễn phí
✔ Giao hàng nhanh

Liên hệ: ${process.env.COMMENT_ZALO || '09xxxxxxxx'} (Zalo)`,

  `Xưởng may chúng tôi chuyên:
- May áo lớp, áo đồng phục
- Gia công áo thun số lượng lớn
- Hỗ trợ thiết kế
- Giá cạnh tranh

Liên hệ ngay: ${process.env.COMMENT_ZALO || '09xxxxxxxx'}`
]

let browser = null

async function getBrowser() {
  if (!browser) {
    try {
      const playwright = await import('playwright')
      browser = await playwright.chromium.launch({ headless: process.env.PLAYWRIGHT_HEADLESS === 'true' })
    } catch (error) {
      console.log('[Auto-Commenter] Playwright not available, using simulation')
      return null
    }
  }
  return browser
}

export async function closeBrowser() {
  if (browser) {
    await browser.close()
    browser = null
  }
}

export async function getRandomComment() {
  return COMMENT_TEMPLATES[Math.floor(Math.random() * COMMENT_TEMPLATES.length)]
}

export async function postComment(postUrl, commentText) {
  console.log(`[Auto-Commenter] Posting comment to ${postUrl}`)

  // If Facebook credentials available, use real posting with Playwright
  if (process.env.FACEBOOK_EMAIL && process.env.FACEBOOK_PASSWORD) {
    return await postCommentWithPlaywright(postUrl, commentText)
  } else {
    // Fallback: simulate the posting
    return simulateCommentPosting(commentText)
  }
}

async function postCommentWithPlaywright(postUrl, commentText) {
  const browserInstance = await getBrowser()
  const page = await browserInstance.newPage()

  try {
    // Navigate to post
    await page.goto(postUrl)
    await page.waitForTimeout(1000)

    // Click comment button/area
    const commentButton = await page.$('[aria-label="Comment"]') ||
      await page.$('[role="button"]:has-text("Comment")')

    if (!commentButton) {
      throw new Error('Comment button not found')
    }

    await commentButton.click()
    await page.waitForTimeout(500)

    // Find comment input
    const commentInput = await page.$('[data-testid="UFICommentTextInput"]') ||
      await page.$('[contenteditable="true"]')

    if (!commentInput) {
      throw new Error('Comment input not found')
    }

    // Type comment
    await commentInput.fill(commentText)
    await page.waitForTimeout(300)

    // Submit comment
    const submitButton = await page.$('button:has-text("Post")')
    if (submitButton) {
      await submitButton.click()
      await page.waitForTimeout(1000)

      console.log(`[Auto-Commenter] Comment posted successfully to ${postUrl}`)
      return { success: true, commentText }
    } else {
      throw new Error('Submit button not found')
    }
  } catch (error) {
    console.error('[Auto-Commenter] Error posting with Playwright:', error.message)
    // Fall back to simulation
    return simulateCommentPosting(commentText)
  } finally {
    await page.close()
  }
}

function simulateCommentPosting(commentText) {
  // Simulate successful posting (90% success rate)
  const simulateSuccess = Math.random() > 0.1

  if (simulateSuccess) {
    console.log(`[Auto-Commenter] Comment posted successfully (simulated)`)
    return { success: true, commentText, simulated: true }
  } else {
    throw new Error('Failed to post comment (simulated)')
  }
}

export async function checkSpamLimits() {
  const db = getInMemoryDb()
  const now = new Date()
  const oneHourAgo = new Date(now - 60 * 60 * 1000)
  const oneDayAgo = new Date(now - 24 * 60 * 60 * 1000)

  const commentsThisHour = db.comments.filter(
    c => new Date(c.comment_time) > oneHourAgo
  ).length

  const commentsThisDay = db.comments.filter(
    c => new Date(c.comment_time) > oneDayAgo
  ).length

  const maxPerHour = parseInt(process.env.MAX_COMMENTS_PER_HOUR || '5')
  const maxPerDay = parseInt(process.env.MAX_COMMENTS_PER_DAY || '20')

  const canComment = commentsThisHour < maxPerHour && commentsThisDay < maxPerDay

  if (!canComment) {
    if (commentsThisHour >= maxPerHour) {
      console.log(`[Spam Check] Hit hourly limit: ${commentsThisHour}/${maxPerHour}`)
    }
    if (commentsThisDay >= maxPerDay) {
      console.log(`[Spam Check] Hit daily limit: ${commentsThisDay}/${maxPerDay}`)
    }
  }

  return {
    canComment,
    commentsThisHour,
    maxPerHour,
    commentsThisDay,
    maxPerDay
  }
}

export async function getRandomDelay() {
  const minMinutes = parseInt(process.env.COMMENT_DELAY_MINUTES_MIN || '5')
  const maxMinutes = parseInt(process.env.COMMENT_DELAY_MINUTES_MAX || '15')
  const randomMinutes = minMinutes + Math.random() * (maxMinutes - minMinutes)
  const delayMs = randomMinutes * 60 * 1000

  console.log(`[Delay] Waiting ${randomMinutes.toFixed(2)} minutes before next comment`)
  return delayMs
}

export async function hasCommentedOnPost(postId) {
  const db = getInMemoryDb()
  const hasCommented = db.comments.some(c => c.post_id === postId)

  if (hasCommented) {
    console.log(`[Checker] Already commented on post ${postId}`)
  }

  return hasCommented
}
