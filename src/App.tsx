import { useState, useEffect } from 'react'
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AppProvider } from '@/context/AppContext'
import { Header } from '@/components/Header'
import { Navigation } from '@/components/Navigation'
import { HomePage } from '@/pages/HomePage'
import { RunPage } from '@/pages/RunPage'
import { TrainingPage } from '@/pages/TrainingPage'
import { SettingsPage } from '@/pages/SettingsPage'

type PageType = 'home' | 'run' | 'training' | 'settings'

function Layout() {
  const location = useLocation()
  const [currentPage, setCurrentPage] = useState<PageType>('home')

  useEffect(() => {
    const path = location.pathname.replace('/', '') || 'home'
    setCurrentPage(path as PageType)
  }, [location.pathname])

  const hideNav = currentPage === 'run'

  const pageConfig: Record<PageType, { title: string; component: React.ReactNode }> = {
    home: { title: '跑者', component: <HomePage onNavigate={(page) => window.location.hash = `#/${page}`} /> },
    run: { title: '跑步', component: <RunPage /> },
    training: { title: '训练', component: <TrainingPage /> },
    settings: { title: '设置', component: <SettingsPage /> },
  }

  const { title, component } = pageConfig[currentPage]

  if (hideNav) {
    return (
      <div className="min-h-screen bg-gray-900">
        {component}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header title={title} />
      <main className="max-w-md mx-auto px-4 pb-24">
        {component}
      </main>
      <Navigation currentPage={currentPage} onNavigate={(page) => window.location.hash = `#/${page}`} />
    </div>
  )
}

function App() {
  return (
    <AppProvider>
      <HashRouter>
        <Layout />
        <Routes>
          <Route path="/" element={null} />
          <Route path="/home" element={null} />
          <Route path="/run" element={null} />
          <Route path="/training" element={null} />
          <Route path="/settings" element={null} />
        </Routes>
      </HashRouter>
    </AppProvider>
  )
}

export default App
