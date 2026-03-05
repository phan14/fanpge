import { CircleDot } from 'lucide-react'

export default function BotStatusCard({ status }) {
  const statusConfig = {
    running: { bg: 'bg-green-500/20', border: 'border-green-500', text: 'text-green-400', label: 'ĐANG CHẠY' },
    idle: { bg: 'bg-gray-500/20', border: 'border-gray-500', text: 'text-gray-400', label: 'DỪNG' },
    error: { bg: 'bg-red-500/20', border: 'border-red-500', text: 'text-red-400', label: 'LỖI' }
  }
  
  const config = statusConfig[status] || statusConfig.idle

  return (
    <div className={`${config.bg} border ${config.border} rounded-lg p-6 backdrop-blur-sm`}>
      <div className="flex items-center gap-3 mb-4">
        <CircleDot className={`w-5 h-5 ${config.text}`} />
        <h3 className="text-white font-semibold">Trạng thái Bot</h3>
      </div>
      <p className={`text-3xl font-bold ${config.text}`}>{config.label}</p>
    </div>
  )
}
