import { useEffect, useState } from 'react'
import { HeroSection } from './components/HeroSection'
import { MobileBottomNav } from './components/MobileBottomNav'
import { Navbar } from './components/Navbar'
import { RegisterNotice } from './components/RegisterNotice'

export type KefPage = 'home' | 'register'

function getPageFromLocation(): KefPage {
  if (typeof window === 'undefined') return 'home'
  const hash = window.location.hash.toLowerCase()
  const path = window.location.pathname.toLowerCase()
  if (hash === '#register' || path === '/register') return 'register'
  return 'home'
}

export function App() {
  const [activePage, setActivePage] = useState<KefPage>(getPageFromLocation)

  useEffect(() => {
    const syncFromHash = () => {
      setActivePage(getPageFromLocation())
    }
    window.addEventListener('hashchange', syncFromHash)
    window.addEventListener('popstate', syncFromHash)
    return () => {
      window.removeEventListener('hashchange', syncFromHash)
      window.removeEventListener('popstate', syncFromHash)
    }
  }, [])

  const navigateTo = (page: KefPage) => {
    const targetHash = page === 'register' ? '#register' : '#home'
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash)
    }
    setActivePage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-[#F5F4F0] text-[#141414]">
      <Navbar activePage={activePage} onNavigate={navigateTo} />
      <main>
        {activePage === 'home' ? (
          <HeroSection onNavigateRegister={() => navigateTo('register')} />
        ) : (
          <RegisterNotice onNavigateHome={() => navigateTo('home')} />
        )}
      </main>
      <MobileBottomNav activePage={activePage} onNavigate={navigateTo} />
    </div>
  )
}

export default App
