import { ExternalLink, Calendar, MessageSquare } from 'lucide-react'

export default function PostsList({ posts, loading }) {
  if (loading) {
    return (
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 backdrop-blur-sm">
        <h2 className="text-xl font-bold text-white mb-4">Bài viết gần đây</h2>
        <p className="text-slate-400">Đang tải...</p>
      </div>
    )
  }

  if (!posts || posts.length === 0) {
    return (
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 backdrop-blur-sm">
        <h2 className="text-xl font-bold text-white mb-4">Bài viết gần đây</h2>
        <p className="text-slate-400">Chưa tìm thấy bài viết nào</p>
      </div>
    )
  }

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 backdrop-blur-sm">
      <h2 className="text-xl font-bold text-white mb-4">Bài viết gần đây</h2>
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {posts.map((post, idx) => (
          <div key={idx} className="border border-slate-700 rounded-lg p-4 hover:border-slate-600 transition">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <p className="text-sm text-white font-medium line-clamp-2">{post.content}</p>
                <div className="flex items-center gap-4 mt-2">
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(post.found_time).toLocaleDateString('vi-VN')}
                  </span>
                  <span className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded">
                    {post.keyword}
                  </span>
                </div>
              </div>
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 ml-4"
              >
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
