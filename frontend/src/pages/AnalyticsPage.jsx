import { useState, useEffect } from 'react'
import axios from 'axios'
import AnalyticsChart from '../components/AnalyticsChart'
import { TrendingUp, Calendar, RefreshCw } from 'lucide-react'

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAnalytics()
  }, [])

  const fetchAnalytics = async () => {
    setLoading(true)
    try {
      const response = await axios.get('/api/dashboard/analytics')
      setAnalytics(response.data)
    } catch (error) {
      console.error('Error fetching analytics:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <p className="text-white">Đang tải...</p>
  }

  if (!analytics) {
    return <p className="text-red-400">Không thể tải dữ liệu</p>
  }

  const stats = analytics.stats || {}
  const chartData = analytics.chartData || []

  const statCards = [
    {
      label: 'Tổng bài viết',
      value: stats.totalPosts || 0,
      icon: TrendingUp,
      color: 'text-blue-400'
    },
    {
      label: 'Tổng comments',
      value: stats.totalComments || 0,
      icon: '💬',
      color: 'text-green-400'
    },
    {
      label: 'Khách hàng thật',
      value: stats.totalCustomers || 0,
      icon: '👥',
      color: 'text-purple-400'
    },
    {
      label: 'Comments/ngày (avg)',
      value: parseFloat(stats.averageCommentsPerDay || 0).toFixed(1),
      icon: Calendar,
      color: 'text-orange-400'
    }
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-white flex items-center gap-2">
          <TrendingUp className="w-8 h-8" />
          Phân tích
        </h1>
        <button
          onClick={fetchAnalytics}
          className="flex items-center gap-2 bg-primary hover:bg-primary/80 text-white px-4 py-2 rounded-lg transition"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Tải lại
        </button>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {statCards.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <div key={idx} className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-2">
                <p className="text-slate-400 text-sm">{stat.label}</p>
                {typeof Icon === 'function' ? (
                  <Icon className={`w-4 h-4 ${stat.color}`} />
                ) : (
                  <span className="text-lg">{Icon}</span>
                )}
              </div>
              <p className={`text-2xl font-bold ${stat.color}`}>
                {loading ? '-' : stat.value}
              </p>
            </div>
          )
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">7 ngày qua (Line Chart)</h2>
          <AnalyticsChart data={chartData} type="line" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">7 ngày qua (Bar Chart)</h2>
          <AnalyticsChart data={chartData} type="bar" />
        </div>
      </div>
    </div>
  )
}
