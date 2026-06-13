import { useState, useEffect } from 'react'
import GlassNav from './components/GlassNav'
import Home from './pages/Home'
import Write from './pages/Write'
import History from './pages/History'
import Statistics from './pages/Statistics'
import Favorites from './pages/Favorites'
import Settings from './pages/Settings'
import { subscribeToJournalStore } from './store/journalStore'

export default function App() {
  const [currentPage, setCurrentPage] = useState('home')

  // Setup auto-persist on mount
  useEffect(() => {
    subscribeToJournalStore()
  }, [])

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />
      case 'write':
        return <Write />
      case 'history':
        return <History />
      case 'stats':
        return <Statistics />
      case 'favorites':
        return <Favorites />
      case 'settings':
        return <Settings />
      default:
        return <Home />
    }
  }

  return (
    <div className="min-h-screen pb-24">
      <main className="p-6">
        {renderPage()}
      </main>
      <GlassNav currentPage={currentPage} onNavigate={setCurrentPage} />
    </div>
  )
}
