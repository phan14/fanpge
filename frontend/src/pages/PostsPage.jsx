import { useState, useEffect } from 'react'
import axios from 'axios'
import PostsList from '../components/PostsList'
import { RefreshCw } from 'lucide-react'

export default function PostsPage() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    setLoading(true)
    try {
      const response = await axios.get('/api/dashboard/posts?limit=100')
      setPosts(response.data.posts || [])
    } catch (error) {
      console.error('Error fetching posts:', error)
      setPosts([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-white">Bài viết</h1>
        <button
          onClick={fetchPosts}
          className="flex items-center gap-2 bg-primary hover:bg-primary/80 text-white px-4 py-2 rounded-lg transition"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Tải lại
        </button>
      </div>
      <PostsList posts={posts} loading={loading} />
    </div>
  )
}
