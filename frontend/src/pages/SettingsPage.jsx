import { useState, useEffect } from 'react'
import axios from 'axios'
import { Settings, Check, AlertCircle } from 'lucide-react'

export default function SettingsPage() {
  const [settings, setSettings] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    setLoading(true)
    try {
      const response = await axios.get('/api/dashboard/settings')
      setSettings(response.data.settings)
    } catch (error) {
      console.error('Error fetching settings:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <p className="text-white">Đang tải...</p>
  }

  if (!settings) {
    return <p className="text-red-400">Không thể tải cấu hình</p>
  }

  const settingItems = [
    {
      label: 'Max Comments Per Hour',
      value: settings.maxCommentsPerHour,
      icon: '⏱️'
    },
    {
      label: 'Max Comments Per Day',
      value: settings.maxCommentsPerDay,
      icon: '📅'
    },
    {
      label: 'Delay Min (phút)',
      value: settings.delayMinMin,
      icon: '⏳'
    },
    {
      label: 'Delay Max (phút)',
      value: settings.delayMinMax,
      icon: '⏳'
    },
    {
      label: 'Zalo Comment',
      value: settings.commentZalo,
      icon: '📞'
    }
  ]

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">
        <Settings className="w-8 h-8" />
        Cấu hình hệ thống
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Settings values */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-white mb-4">Thông số</h2>
          {settingItems.map((item, idx) => (
            <div key={idx} className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <p className="text-slate-400 text-sm">{item.icon} {item.label}</p>
                <p className="text-2xl font-bold text-primary">{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Status */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-white mb-4">Trạng thái kết nối</h2>
          
          <div className={`rounded-lg p-4 border flex items-center gap-3 ${
            settings.hasOpenAI 
              ? 'bg-green-500/10 border-green-500' 
              : 'bg-yellow-500/10 border-yellow-500'
          }`}>
            {settings.hasOpenAI ? (
              <Check className="w-5 h-5 text-green-400" />
            ) : (
              <AlertCircle className="w-5 h-5 text-yellow-400" />
            )}
            <div>
              <p className="font-semibold text-white">OpenAI</p>
              <p className="text-sm text-slate-400">
                {settings.hasOpenAI ? 'Kết nối thành công' : 'Chưa cấu hình (sẽ dùng heuristic)'}
              </p>
            </div>
          </div>

          <div className={`rounded-lg p-4 border flex items-center gap-3 ${
            settings.hasSupabase 
              ? 'bg-green-500/10 border-green-500' 
              : 'bg-yellow-500/10 border-yellow-500'
          }`}>
            {settings.hasSupabase ? (
              <Check className="w-5 h-5 text-green-400" />
            ) : (
              <AlertCircle className="w-5 h-5 text-yellow-400" />
            )}
            <div>
              <p className="font-semibold text-white">Supabase</p>
              <p className="text-sm text-slate-400">
                {settings.hasSupabase ? 'Kết nối thành công' : 'Chưa cấu hình (sẽ dùng in-memory)'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Info box */}
      <div className="bg-blue-500/10 border border-blue-500 rounded-lg p-4 mt-6">
        <p className="text-blue-400 text-sm">
          <strong>💡 Lưu ý:</strong> Để thay đổi cấu hình, hãy chỉnh sửa file <code>.env</code> trong thư mục <code>backend/</code>
        </p>
      </div>
    </div>
  )
}
