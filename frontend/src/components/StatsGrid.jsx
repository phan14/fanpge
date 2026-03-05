import { TrendingUp, MessageSquare, AlertCircle, Users } from 'lucide-react'

export default function StatsGrid({ stats, loading }) {
  const statItems = [
    { label: 'Bài viết tìm được', value: stats.postsFound, icon: TrendingUp, color: 'text-blue-400' },
    { label: 'Khách hàng thật', value: stats.validCustomers, icon: Users, color: 'text-purple-400' },
    { label: 'Comment đã đăng', value: stats.commentsPosted, icon: MessageSquare, color: 'text-green-400' },
    { label: 'Lỗi hệ thống', value: stats.errors, icon: AlertCircle, color: 'text-red-400' },
  ]

  return (
    <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-4">
      {statItems.map((item, idx) => {
        const Icon = item.icon
        return (
          <div key={idx} className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-2">
              <p className="text-slate-400 text-sm">{item.label}</p>
              <Icon className={`w-4 h-4 ${item.color}`} />
            </div>
            <p className="text-2xl font-bold text-white">
              {loading ? '-' : item.value}
            </p>
          </div>
        )
      })}
    </div>
  )
}
