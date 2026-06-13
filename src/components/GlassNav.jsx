import { Home, BarChart3, Plus, Heart, Settings } from 'lucide-react'

export default function GlassNav({ currentPage, onNavigate }) {
  const navItems = [
    { id: 'home', icon: Home, label: 'Trang chủ' },
    { id: 'stats', icon: BarChart3, label: 'Thống kê' },
    { id: 'write', icon: Plus, label: 'Thêm', isCenter: true },
    { id: 'favorites', icon: Heart, label: 'Yêu thích' },
    { id: 'settings', icon: Settings, label: 'Cài đặt' },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 glass border-t border-white/20 shadow-2xl">
      <div className="flex justify-around items-center py-3 max-w-2xl mx-auto px-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = currentPage === item.id

          if (item.isCenter) {
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className="relative -mt-8 p-4 glass rounded-full shadow-lg hover:shadow-xl hover:scale-110"
              >
                <Icon size={28} className="text-blue-600" />
              </button>
            )
          }

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center py-2 px-3 rounded-lg transition-all ${
                isActive
                  ? 'text-blue-600 bg-white/30'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
              title={item.label}
            >
              <Icon size={24} />
              <span className="text-xs mt-1">{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
