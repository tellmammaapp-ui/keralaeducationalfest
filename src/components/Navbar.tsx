import { useState } from 'react'
import { KEF_NAV_ITEMS, KEF_TICKETS_URL, type KefPage } from '../constants/kef'
import { KefArrow, KefLogo } from './KefBrandMarks'
import { KefPillButton } from './KefPillButton'

interface NavbarProps {
  activePage: KefPage
  onNavigate: (page: KefPage) => void
}

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleInternalNav = (page: KefPage) => {
    setMobileOpen(false)
    onNavigate(page)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#141414]/10 bg-[#FFFFFF]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 sm:h-19 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        {/* Brand Kit 08.3: Official logo top left */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            handleInternalNav('home')
          }}
          className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141414]"
          aria-label="Kerala Education Fest Home"
        >
          <KefLogo />
        </a>

        {/* Desktop 5-tab navigation: Medium (500) */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
          {KEF_NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id
            if (item.id === 'register') {
              return (
                <KefPillButton
                  key={item.id}
                  href={KEF_TICKETS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  hoverColor="green"
                >
                  <span>{item.label}</span>
                </KefPillButton>
              )
            }

            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleInternalNav(item.id)
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`py-1 text-[14px] font-medium text-[#141414] transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141414] ${
                  isActive
                    ? 'underline decoration-[#141414] decoration-[1.5px] underline-offset-6'
                    : 'opacity-72 hover:opacity-100 hover:underline hover:decoration-[#141414]/40 hover:underline-offset-6'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        {/* Tablet & Mobile actions: Register pill + Menu toggle */}
        <div className="flex lg:hidden items-center gap-2.5">
          <KefPillButton
            href={KEF_TICKETS_URL}
            target="_blank"
            rel="noopener noreferrer"
            hoverColor="green"
          >
            <span>Register</span>
          </KefPillButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="kef-mobile-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#141414]/15 bg-[#FFFFFF] text-[#141414] transition-colors hover:bg-[#141414] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414]"
          >
            {mobileOpen ? (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile/Tablet expandable 5-tab navigation drawer */}
      {mobileOpen && (
        <nav
          id="kef-mobile-menu"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#141414]/10 bg-[#FFFFFF] px-5 py-4 sm:px-8"
        >
          <ul className="divide-y divide-[#141414]/10">
            {KEF_NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id
              if (item.id === 'register') {
                return (
                  <li key={item.id} className="pt-4 mt-2">
                    <KefPillButton
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full"
                      hoverColor="green"
                    >
                      <span>{item.label}</span>
                    </KefPillButton>
                  </li>
                )
              }

              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault()
                      handleInternalNav(item.id)
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between py-3 text-[15px] font-medium text-[#141414] ${
                      isActive ? 'underline underline-offset-4' : 'opacity-80'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <KefArrow className="h-3.5 w-3.5" />}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </header>
  )
}
