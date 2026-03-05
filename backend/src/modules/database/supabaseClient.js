import { createClient } from '@supabase/supabase-js'

let supabase = null
let inMemoryDb = {
  posts: [],
  comments: [],
  keywords: [
    'cần xưởng may',
    'tìm xưởng may',
    'may áo đồng phục',
    'may áo lớp',
    'gia công áo thun',
    'cần may áo số lượng lớn'
  ],
  botStatus: 'idle',
  stats: {
    postsFound: 0,
    validCustomers: 0,
    commentsPosted: 0,
    errors: 0
  }
}

export async function initDatabase() {
  const SUPABASE_URL = process.env.SUPABASE_URL
  const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY) {
    supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)
    console.log('Connected to Supabase')
  } else {
    console.log('Using in-memory database (configure SUPABASE for production)')
  }
}

export function getDb() {
  return supabase || inMemoryDb
}

export async function getAllComments(limit = 100) {
  if (supabase) {
    const { data, error } = await supabase
      .from('comments')
      .select('*, posts(id, content, keyword)')
      .order('comment_time', { ascending: false })
      .limit(limit)
    if (error) console.error('Error fetching comments:', error)
    return data || []
  } else {
    return inMemoryDb.comments
      .map(c => ({
        ...c,
        posts: inMemoryDb.posts.find(p => p.id === c.post_id)
      }))
      .sort((a, b) => new Date(b.comment_time) - new Date(a.comment_time))
      .slice(0, limit)
  }
}

export async function savePosts(posts) {
  if (supabase) {
    const { data, error } = await supabase
      .from('posts')
      .insert(posts)
      .select()
    if (error) console.error('Error saving posts:', error)
    return data
  } else {
    inMemoryDb.posts = [...inMemoryDb.posts, ...posts]
    return posts
  }
}

export async function saveComment(postId, commentText) {
  if (supabase) {
    const { data, error } = await supabase
      .from('comments')
      .insert({ post_id: postId, comment_text: commentText, comment_time: new Date() })
      .select()
    if (error) console.error('Error saving comment:', error)
    return data
  } else {
    const comment = { id: Date.now(), post_id: postId, comment_text: commentText, comment_time: new Date() }
    inMemoryDb.comments.push(comment)
    return comment
  }
}

export function getInMemoryDb() {
  return inMemoryDb
}

export async function saveBotStats(stats) {
  if (supabase) {
    const { data, error } = await supabase
      .from('bot_stats')
      .insert({
        posts_found: stats.postsFound,
        valid_customers: stats.validCustomers,
        comments_posted: stats.commentsPosted,
        errors: stats.errors
      })
      .select()
    if (error) console.error('Error saving bot stats:', error)
    return data
  } else {
    // Just log to in-memory for now
    console.log('[Stats]', stats)
    return stats
  }
}

export async function getPosts(limit = 50) {
  if (supabase) {
    const { data, error } = await supabase
      .from('posts')
      .select()
      .order('found_time', { ascending: false })
      .limit(limit)
    return data || []
  } else {
    return inMemoryDb.posts.slice(0, limit)
  }
}

export async function getComments(postId) {
  if (supabase) {
    const { data, error } = await supabase
      .from('comments')
      .select()
      .eq('post_id', postId)
    return data || []
  } else {
    return inMemoryDb.comments.filter(c => c.post_id === postId)
  }
}
