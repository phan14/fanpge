import { useState, useEffect } from 'react'
import axios from 'axios'
import CommentsList from '../components/CommentsList'
import { RefreshCw } from 'lucide-react'

export default function CommentsPage() {
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchComments()
  }, [])

  const fetchComments = async () => {
    setLoading(true)
    try {
      const response = await axios.get('/api/dashboard/comments?limit=200')
      setComments(response.data.comments || [])
    } catch (error) {
      console.error('Error fetching comments:', error)
      setComments([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-white">Comments</h1>
        <button
          onClick={fetchComments}
          className="flex items-center gap-2 bg-primary hover:bg-primary/80 text-white px-4 py-2 rounded-lg transition"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Tải lại
        </button>
      </div>
      <CommentsList comments={comments} loading={loading} />
    </div>
  )
}
