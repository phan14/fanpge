import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function AnalyticsChart({ data, type = 'line' }) {
  if (!data || data.length === 0) {
    return (
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 backdrop-blur-sm h-80 flex items-center justify-center">
        <p className="text-slate-400">Không có dữ liệu để hiển thị</p>
      </div>
    )
  }

  const chartConfig = {
    margin: { top: 5, right: 30, left: 0, bottom: 5 },
    height: 320
  }

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 backdrop-blur-sm">
      <ResponsiveContainer width="100%" height={chartConfig.height}>
        {type === 'bar' ? (
          <BarChart data={data} margin={chartConfig.margin}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1e293b', 
                border: '1px solid #475569',
                borderRadius: '8px'
              }}
              labelStyle={{ color: '#e2e8f0' }}
            />
            <Legend />
            <Bar dataKey="posts" fill="#3b82f6" name="Bài viết" />
            <Bar dataKey="comments" fill="#10b981" name="Comments" />
            <Bar dataKey="customers" fill="#f59e0b" name="Khách hàng" />
          </BarChart>
        ) : (
          <LineChart data={data} margin={chartConfig.margin}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1e293b', 
                border: '1px solid #475569',
                borderRadius: '8px'
              }}
              labelStyle={{ color: '#e2e8f0' }}
            />
            <Legend />
            <Line type="monotone" dataKey="posts" stroke="#3b82f6" name="Bài viết" strokeWidth={2} />
            <Line type="monotone" dataKey="comments" stroke="#10b981" name="Comments" strokeWidth={2} />
            <Line type="monotone" dataKey="customers" stroke="#f59e0b" name="Khách hàng" strokeWidth={2} />
          </LineChart>
        )}
      </ResponsiveContainer>
    </div>
  )
}
