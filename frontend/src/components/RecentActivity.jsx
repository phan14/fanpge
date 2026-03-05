import { Clock } from 'lucide-react'

export default function RecentActivity({ activities }) {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 backdrop-blur-sm">
      <h2 className="text-xl font-bold text-white mb-4">Hoạt động gần đây</h2>
      <div className="space-y-3 max-h-64 overflow-y-auto">
        {activities.length === 0 ? (
          <p className="text-slate-400 text-sm">Chưa có hoạt động</p>
        ) : (
          activities.map((activity, idx) => (
            <div key={idx} className="flex items-start gap-3 pb-3 border-b border-slate-700 last:border-b-0">
              <Clock className="w-4 h-4 text-slate-400 mt-1 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white truncate">{activity.message}</p>
                <p className="text-xs text-slate-400">{activity.timestamp}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
