import { Play, Square, RotateCcw } from 'lucide-react'

export default function BotControlPanel({ onControl }) {
  const controls = [
    { action: 'start', label: 'Bắt đầu Bot', icon: Play, color: 'bg-green-600 hover:bg-green-700' },
    { action: 'stop', label: 'Dừng Bot', icon: Square, color: 'bg-red-600 hover:bg-red-700' },
    { action: 'restart', label: 'Khởi động lại', icon: RotateCcw, color: 'bg-yellow-600 hover:bg-yellow-700' },
  ]

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 backdrop-blur-sm">
      <h2 className="text-xl font-bold text-white mb-4">Điều khiển Bot</h2>
      <div className="grid grid-cols-1 gap-3">
        {controls.map((ctrl) => {
          const Icon = ctrl.icon
          return (
            <button
              key={ctrl.action}
              onClick={() => onControl(ctrl.action)}
              className={`flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-white font-semibold transition ${ctrl.color}`}
            >
              <Icon className="w-5 h-5" />
              {ctrl.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
