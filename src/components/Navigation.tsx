import { Home, Activity, Calendar, Settings } from 'lucide-react'

type PageType = 'home' | 'run' | 'training' | 'settings'

interface NavigationProps {
  currentPage: PageType
  onNavigate: (page: PageType) => void
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const navItems: { id: PageType; icon: typeof Home; label: string }[] = [
    { id: 'home', icon: Home, label: '首页' },
    { id: 'run', icon: Activity, label: '跑步' },
    { id: 'training', icon: Calendar, label: '训练' },
    { id: 'settings', icon: Settings, label: '设置' },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 z-50" style={{ height: '80px', padding: '0 16px' }}>
      <div className="max-w-md mx-auto h-full flex justify-around items-center">
        {navItems.map(item => {
          const Icon = item.icon
          const isActive = currentPage === item.id
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center w-16 h-full transition-all duration-200 ${
                isActive ? 'scale-105' : ''
              }`}
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-br from-cyan-500 to-blue-500 shadow-lg shadow-cyan-500/30'
                  : 'bg-gray-100 dark:bg-gray-800'
              }`}>
                <Icon className={`w-6 h-6 transition-colors ${
                  isActive ? 'text-white' : 'text-gray-500 dark:text-gray-400'
                }`} />
              </div>
              <span className={`text-xs mt-1 font-semibold transition-colors ${
                isActive ? 'text-cyan-500 dark:text-cyan-400' : 'text-gray-500 dark:text-gray-400'
              }`}>
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
