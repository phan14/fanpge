import { Activity } from 'lucide-react'

export default function DashboardHeader() {
  return (
    <header className="bg-slate-900 border-b border-slate-700">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="flex items-center gap-3">
          <Activity className="w-8 h-8 text-primary" />
          <div>
            <h1 className="text-2xl font-bold text-white">Fanpage Bot Marketing</h1>
            <p className="text-slate-400 text-sm">Quản lý bot tìm khách may mặc</p>
          </div>
        </div>
      </div>
    </header>
  )
}
