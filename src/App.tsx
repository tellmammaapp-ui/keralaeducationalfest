import { useEffect, useState } from 'react'
import { AboutPage } from './components/AboutPage'
import { ContactPage } from './components/ContactPage'
import { Footer } from './components/Footer'
import { HomePage } from './components/HomePage'
import { Navbar } from './components/Navbar'
import { RegisterNotice } from './components/RegisterNotice'
import { WhyPage } from './components/WhyPage'
import type { KefPage } from './constants/kef'

const PAGE_HASH_MAP: Record<KefPage, string> = {
  home: '#home',
  about: '#about',
  why: '#why',
  contact: '#contact',
  register: '#register',
}

const PAGE_TITLE_MAP: Record<KefPage, string> = {
  home: 'Kerala Education Fest 2027 | Education Festival in Kerala',
  about: 'About Us — Kerala Education Fest (KEF)',
  why: 'Why Education Fest? — Kerala Education Fest (KEF)',
  contact: 'Contact Us — Kerala Education Fest (KEF)',
  register: 'Register & Entry — Kerala Education Fest (KEF)',
}

function getPageFromLocation(): KefPage {
  if (typeof window === 'undefined') return 'home'
  const hash = window.location.hash.toLowerCase()
  const path = window.location.pathname.toLowerCase()

  if (hash === '#about' || path === '/about' || path === '/about-us') return 'about'
  if (hash === '#why' || path === '/why' || path === '/why-education-fest') return 'why'
  if (hash === '#contact' || path === '/contact' || path === '/contact-us') return 'contact'
  if (hash === '#register' || path === '/register') return 'register'
  return 'home'
}

export function App() {
  const [activePage, setActivePage] = useState<KefPage>(getPageFromLocation)

  useEffect(() => {
    const syncFromLocation = () => {
      setActivePage(getPageFromLocation())
    }
    window.addEventListener('hashchange', syncFromLocation)
    window.addEventListener('popstate', syncFromLocation)
    return () => {
      window.removeEventListener('hashchange', syncFromLocation)
      window.removeEventListener('popstate', syncFromLocation)
    }
  }, [])

  useEffect(() => {
    document.title = PAGE_TITLE_MAP[activePage]
  }, [activePage])

  const navigateTo = (page: KefPage) => {
    const targetHash = PAGE_HASH_MAP[page]
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash)
    }
    setActivePage(page)
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' })
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F4F0] text-[#141414]">
      <Navbar activePage={activePage} onNavigate={navigateTo} />
      <main className="flex-1">
        {activePage === 'home' && <HomePage onNavigate={navigateTo} />}
        {activePage === 'about' && <AboutPage onNavigate={navigateTo} />}
        {activePage === 'why' && <WhyPage onNavigate={navigateTo} />}
        {activePage === 'contact' && <ContactPage />}
        {activePage === 'register' && <RegisterNotice onNavigateHome={() => navigateTo('home')} />}
      </main>
      <Footer onNavigate={navigateTo} />
    </div>
  )
}

export default App
