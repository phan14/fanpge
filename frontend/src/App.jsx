import { useState, useEffect } from 'react'
import { BarChart3, FileText, MessageSquare, Settings, Home } from 'lucide-react'
import DashboardHeader from './components/DashboardHeader'
import BotStatusCard from './components/BotStatusCard'
import StatsGrid from './components/StatsGrid'
import BotControlPanel from './components/BotControlPanel'
import RecentActivity from './components/RecentActivity'
import PostsPage from './pages/PostsPage'
import CommentsPage from './pages/CommentsPage'
import SettingsPage from './pages/SettingsPage'
import AnalyticsPage from './pages/AnalyticsPage'
import axios from 'axios'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [botStatus, setBotStatus] = useState('idle')
  const [stats, setStats] = useState({
    postsFound: 0,
    validCustomers: 0,
    commentsPosted: 0,
    errors: 0
  })
  const [activities, setActivities] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
    const interval = setInterval(fetchDashboardData, 5000)
    return () => clearInterval(interval)
  }, [])

  const fetchDashboardData = async () => {
    try {
      const response = await axios.get('/api/dashboard/status')
      setBotStatus(response.data.status)
      setStats(response.data.stats)
      setActivities(response.data.activities || [])
      setLoading(false)
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error)
      setLoading(false)
    }
  }

  const handleBotControl = async (action) => {
    try {
      await axios.post(`/api/bot/${action}`)
      setTimeout(fetchDashboardData, 1000)
    } catch (error) {
      console.error(`Failed to ${action} bot:`, error)
    }
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'analytics', label: 'Phân tích', icon: BarChart3 },
    { id: 'posts', label: 'Bài viết', icon: FileText },
    { id: 'comments', label: 'Comments', icon: MessageSquare },
    { id: 'settings', label: 'Cấu hình', icon: Settings }
  ]

  const renderPage = () => {
    switch (currentPage) {
      case 'analytics':
        return <AnalyticsPage />
      case 'posts':
        return <PostsPage />
      case 'comments':
        return <CommentsPage />
      case 'settings':
        return <SettingsPage />
      default:
        return (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <BotStatusCard status={botStatus} />
              <StatsGrid stats={stats} loading={loading} />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <BotControlPanel onControl={handleBotControl} />
              <RecentActivity activities={activities} />
            </div>
          </>
        )
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <DashboardHeader />
      
      {/* Navigation */}
      <nav className="bg-slate-900 border-b border-slate-700 sticky top-0 z-40">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex gap-1 overflow-x-auto">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`flex items-center gap-2 px-4 py-3 border-b-2 transition ${
                    currentPage === item.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {renderPage()}
      </div>
    </div>
  )
}

export default App
