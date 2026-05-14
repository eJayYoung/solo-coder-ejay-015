import { Moon, Sun, User } from 'lucide-react'
import { useApp } from '@/context/AppContext'

interface HeaderProps {
  title: string
}

export function Header({ title }: HeaderProps) {
  const { theme, toggleTheme } = useApp()

  return (
    <header className="sticky top-0 bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg border-b border-gray-100 dark:border-gray-800 z-40">
      <div className="max-w-md mx-auto px-4 h-14 flex items-center justify-between">
        <h1 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 ${
              theme === 'light' 
                ? 'bg-gray-100 hover:bg-gray-200 text-gray-600' 
                : 'bg-gray-800 hover:bg-gray-700 text-yellow-400'
            }`}
            aria-label="切换主题"
          >
            {theme === 'light' ? (
              <Moon className="w-5 h-5" />
            ) : (
              <Sun className="w-5 h-5" />
            )}
          </button>
          <button className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <User className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </header>
  )
}
