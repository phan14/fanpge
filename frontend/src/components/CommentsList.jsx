import { Copy, ExternalLink, CheckCircle } from 'lucide-react'
import { useState } from 'react'

export default function CommentsList({ comments, loading }) {
  const [copied, setCopied] = useState(null)

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text)
    setCopied(id)
    setTimeout(() => setCopied(null), 2000)
  }

  if (loading) {
    return (
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 backdrop-blur-sm">
        <h2 className="text-xl font-bold text-white mb-4">Comments đã đăng</h2>
        <p className="text-slate-400">Đang tải...</p>
      </div>
    )
  }

  if (!comments || comments.length === 0) {
    return (
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 backdrop-blur-sm">
        <h2 className="text-xl font-bold text-white mb-4">Comments đã đăng</h2>
        <p className="text-slate-400">Chưa có comment nào</p>
      </div>
    )
  }

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 backdrop-blur-sm">
      <h2 className="text-xl font-bold text-white mb-4">Comments đã đăng ({comments.length})</h2>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {comments.map((comment, idx) => (
          <div key={idx} className="border border-slate-700 rounded-lg p-3 hover:border-slate-600 transition">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <p className="text-sm text-white whitespace-pre-wrap line-clamp-3">
                  {comment.comment_text}
                </p>
                {comment.posts && (
                  <p className="text-xs text-slate-400 mt-2">
                    Bài viết: {comment.posts.content?.substring(0, 40)}...
                  </p>
                )}
                <p className="text-xs text-slate-500 mt-1">
                  {new Date(comment.comment_time).toLocaleString('vi-VN')}
                </p>
              </div>
              <div className="flex gap-2 ml-2">
                <button
                  onClick={() => copyToClipboard(comment.comment_text, idx)}
                  className="text-slate-400 hover:text-primary transition"
                  title="Copy"
                >
                  {copied === idx ? <CheckCircle className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
