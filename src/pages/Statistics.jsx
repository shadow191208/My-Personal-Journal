import { useJournal } from '../hooks/useJournal'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay } from 'date-fns'
import { vi } from 'date-fns/locale'

export default function Statistics() {
  const { entries } = useJournal()

  // Stats
  const totalEntries = entries.length
  const entriesWithMood = entries.filter((e) => e.mood_image).length
  const totalTags = [...new Set(entries.flatMap((e) => e.tags?.split(',') || []))].length

  // Entries per day (last 7 days)
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - (6 - i))
    return date
  })

  const entriesPerDay = last7Days.map((date) => {
    const count = entries.filter((e) =>
      isSameDay(new Date(e.date), date)
    ).length
    return {
      date: format(date, 'EEE', { locale: vi }),
      entries: count,
    }
  })

  // Mood distribution
  const moodCounts = {}
  entries.forEach((e) => {
    if (e.mood_image) {
      const moodName = e.mood_image.split('/').pop().replace('.jpg', '')
      moodCounts[moodName] = (moodCounts[moodName] || 0) + 1
    }
  })

  const moodData = Object.entries(moodCounts).map(([name, count]) => ({
    name,
    value: count,
  }))

  const COLORS = ['#3b82f6', '#ef4444', '#fbbf24', '#10b981', '#8b5cf6', '#ec4899']

  // Monthly heatmap
  const currentMonth = new Date()
  const monthDays = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  })

  const daysInMonth = monthDays.map((date) => {
    const entryCount = entries.filter((e) => isSameDay(new Date(e.date), date)).length
    return {
      date,
      count: entryCount,
    }
  })

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Thống kê</h1>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass rounded-xl p-6 text-center">
          <p className="text-4xl font-bold text-blue-600">{totalEntries}</p>
          <p className="text-gray-600 mt-2">Tổng ghi chép</p>
        </div>
        <div className="glass rounded-xl p-6 text-center">
          <p className="text-4xl font-bold text-purple-600">{entriesWithMood}</p>
          <p className="text-gray-600 mt-2">Có tâm trạng</p>
        </div>
        <div className="glass rounded-xl p-6 text-center">
          <p className="text-4xl font-bold text-green-600">{totalTags}</p>
          <p className="text-gray-600 mt-2">Thẻ khác nhau</p>
        </div>
      </div>

      {/* Chart - Entries per day */}
      {entriesPerDay.some((d) => d.entries > 0) && (
        <div className="glass rounded-xl p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Ghi chép 7 ngày gần đây
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={entriesPerDay}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
              <XAxis dataKey="date" stroke="#999" />
              <YAxis stroke="#999" />
              <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.9)' }} />
              <Bar dataKey="entries" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Mood distribution */}
      {moodData.length > 0 && (
        <div className="glass rounded-xl p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Phân bố tâm trạng
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={moodData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.name}: ${entry.value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {moodData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Monthly heatmap */}
      <div className="glass rounded-xl p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Lịch {format(currentMonth, 'MMMM yyyy', { locale: vi })}
        </h2>
        <div className="grid grid-cols-7 gap-2">
          {['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'].map((day) => (
            <div
              key={day}
              className="h-10 flex items-center justify-center font-semibold text-gray-600"
            >
              {day}
            </div>
          ))}
          {daysInMonth.map((day, idx) => {
            const intensity =
              day.count === 0
                ? 'bg-gray-100'
                : day.count === 1
                ? 'bg-blue-300'
                : day.count === 2
                ? 'bg-blue-500'
                : 'bg-blue-700'

            return (
              <div
                key={idx}
                className={`h-10 flex items-center justify-center rounded text-sm font-medium ${intensity} ${
                  day.count > 0 ? 'text-white' : 'text-gray-700'
                }`}
                title={`${day.count} ghi chép`}
              >
                {day.date.getDate()}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
