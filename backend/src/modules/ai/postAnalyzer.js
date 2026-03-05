let openaiClient = null

const initOpenAI = async () => {
  if (!openaiClient && process.env.OPENAI_API_KEY) {
    try {
      const { OpenAI } = await import('openai')
      openaiClient = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY
      })
    } catch (error) {
      console.log('[AI Analyzer] OpenAI module not available, using heuristic')
    }
  }
}

const HEURISTIC_KEYWORDS = [
  'may áo',
  'may',
  'gia công',
  'xưởng may',
  'áo đồng phục',
  'áo lớp',
  'áo công ty',
  'áo thun',
  'số lượng lớn',
  'giá tốt',
  'deadline'
]

export async function analyzePost(postContent) {
  await initOpenAI()

  console.log(`[AI Analyzer] Analyzing post: ${postContent.substring(0, 50)}...`)

  if (openaiClient && process.env.OPENAI_API_KEY) {
    return await analyzeWithOpenAI(postContent)
  } else {
    return analyzeWithHeuristic(postContent)
  }
}

async function analyzeWithOpenAI(postContent) {
  try {
    const response = await openaiClient.chat.completions.create({
      model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: `You are an expert Vietnamese text analyzer for garment manufacturing businesses. 
Analyze Vietnamese posts to determine if they are looking for garment manufacturing/tailoring services.
Return a JSON response with:
- intent: "looking_for_tailor" or "other"
- confidence: 0-100 (percentage)
- keywords_found: array of relevant keywords found
- reasoning: brief explanation`
        },
        {
          role: 'user',
          content: `Analyze this Vietnamese Facebook post: "${postContent}"`
        }
      ]
    })

    const content = response.choices[0].message.content
    const jsonMatch = content.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }
  } catch (error) {
    console.error('[AI] OpenAI error:', error.message)
  }

  return analyzeWithHeuristic(postContent)
}

function analyzeWithHeuristic(postContent) {
  const lowerContent = postContent.toLowerCase()
  const foundKeywords = HEURISTIC_KEYWORDS.filter(kw => lowerContent.includes(kw))
  
  const confidence = Math.min(100, foundKeywords.length * 15)
  const intent = confidence > 40 ? 'looking_for_tailor' : 'other'

  return {
    intent,
    confidence,
    keywords_found: foundKeywords,
    reasoning: `Found ${foundKeywords.length} relevant keywords in content`
  }
}

export function shouldComment(analysis) {
  return analysis.intent === 'looking_for_tailor' && analysis.confidence >= 50
}
