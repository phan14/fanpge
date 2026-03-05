let playwright = null
let browser = null

const KEYWORDS = [
  'cần xưởng may',
  'tìm xưởng may',
  'may áo đồng phục',
  'may áo lớp',
  'gia công áo thun',
  'cần may áo số lượng lớn'
]

async function getBrowser() {
  if (!browser) {
    try {
      if (!playwright) {
        playwright = await import('playwright')
      }
      browser = await playwright.chromium.launch({ headless: false })
    } catch (error) {
      console.log('[Facebook Crawler] Playwright not available, using mock data')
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

export async function crawlFacebookPosts(keywords = KEYWORDS) {
  console.log(`[Facebook Crawler] Starting to crawl with keywords: ${keywords.join(', ')}`)

  try {
    // Try real Playwright crawling if credentials available
    if (process.env.FACEBOOK_EMAIL && process.env.FACEBOOK_PASSWORD) {
      return await crawlWithPlaywright(keywords)
    } else {
      // Fallback to mock data with simulated posts
      return getMockPosts(keywords)
    }
  } catch (error) {
    console.error('[Facebook Crawler] Error during crawling:', error.message)
    return getMockPosts(keywords)
  }
}

async function crawlWithPlaywright(keywords) {
  const browserInstance = await getBrowser()
  const page = await browserInstance.newPage()
  const posts = []

  try {
    // Login to Facebook
    await page.goto('https://www.facebook.com/login/')
    await page.fill('input[name="email"]', process.env.FACEBOOK_EMAIL)
    await page.fill('input[name="pass"]', process.env.FACEBOOK_PASSWORD)
    await page.click('button[type="submit"]')
    await page.waitForNavigation()

    console.log('[Facebook Crawler] Successfully logged in to Facebook')

    // Search for each keyword
    for (const keyword of keywords) {
      console.log(`[Facebook Crawler] Searching for: ${keyword}`)

      // Go to search
      await page.goto(`https://www.facebook.com/search/posts/?q=${encodeURIComponent(keyword)}`)
      await page.waitForTimeout(2000)

      // Extract posts
      const postElements = await page.$$('[data-testid="post_container"]')

      for (const el of postElements.slice(0, 5)) { // Limit to 5 posts per keyword
        try {
          const postUrl = await el.$eval('a[href*="/posts/"]', a => a.href)
          const content = await el.$eval('[data-ad-comet-content="true"]', div => div.innerText)

          if (postUrl && content) {
            posts.push({
              id: 'post_' + Date.now() + Math.random(),
              url: postUrl,
              keyword,
              content,
              found_time: new Date(),
              source: 'facebook_search'
            })
          }
        } catch (postError) {
          console.log('[Facebook Crawler] Could not extract post details:', postError.message)
        }
      }
    }

    console.log(`[Facebook Crawler] Found ${posts.length} posts`)
    return posts
  } finally {
    await page.close()
  }
}

function getMockPosts(keywords) {
  // Return mock data for testing
  const mockPosts = [
    {
      id: 'post_' + Date.now(),
      url: 'https://facebook.com/groups/12345/posts/67890',
      keyword: keywords[0],
      content: 'Ai biết xưởng may áo lớp giá tốt không? Cần may 100 bộ áo thể dục cho trường',
      found_time: new Date(),
      source: 'facebook_group'
    },
    {
      id: 'post_' + (Date.now() + 1),
      url: 'https://facebook.com/groups/12345/posts/67891',
      keyword: keywords[1],
      content: 'Tìm xưởng gia công áo thun có kinh nghiệm, số lượng 500 cái, deadline 2 tuần',
      found_time: new Date(),
      source: 'facebook_search'
    },
    {
      id: 'post_' + (Date.now() + 2),
      url: 'https://facebook.com/groups/12345/posts/67892',
      keyword: keywords[2],
      content: 'Cần may áo đồng phục cho công ty, 200 cái, có mẫu, giá cạnh tranh',
      found_time: new Date(),
      source: 'facebook_group'
    }
  ]

  console.log(`[Facebook Crawler] Returning ${mockPosts.length} mock posts`)
  return mockPosts
}

export async function searchFacebookGroups(keyword, maxResults = 10) {
  console.log(`[Facebook Search] Searching groups for: ${keyword}`)

  if (process.env.FACEBOOK_EMAIL && process.env.FACEBOOK_PASSWORD) {
    const browserInstance = await getBrowser()
    const page = await browserInstance.newPage()
    const groups = []

    try {
      await page.goto(`https://www.facebook.com/search/groups/?q=${encodeURIComponent(keyword)}`)
      await page.waitForTimeout(2000)

      const groupElements = await page.$$('[data-testid="group_search_result"]')

      for (const el of groupElements.slice(0, maxResults)) {
        try {
          const groupName = await el.$eval('[role="heading"]', h => h.innerText)
          const groupUrl = await el.$eval('a', a => a.href)

          groups.push({ name: groupName, url: groupUrl })
        } catch (err) {
          console.log('[Facebook Search] Could not extract group:', err.message)
        }
      }
    } finally {
      await page.close()
    }

    return groups
  }

  return []
}

export async function getPostContent(postUrl) {
  console.log(`[Facebook Crawler] Fetching content from ${postUrl}`)

  if (process.env.FACEBOOK_EMAIL && process.env.FACEBOOK_PASSWORD) {
    const browserInstance = await getBrowser()
    const page = await browserInstance.newPage()

    try {
      await page.goto(postUrl)
      await page.waitForTimeout(2000)

      const content = await page.$eval('[data-ad-comet-content="true"]', div => div.innerText)
      return content
    } catch (error) {
      console.error('[Facebook Crawler] Error fetching content:', error.message)
      return ''
    } finally {
      await page.close()
    }
  }

  return 'Post content would be extracted here'
}
