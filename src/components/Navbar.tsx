import type { KefPage } from '../App'
import { KEF_RED_BUTTON_CLASSES } from '../constants/kef'
import { KefArrow, KefLogo } from './KefBrandMarks'

interface NavbarProps {
  activePage: KefPage
  onNavigate: (page: KefPage) => void
}

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#141414]/10 bg-[#F5F4F0]/92 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            onNavigate('home')
          }}
          className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141414]"
          aria-label="Kerala Education Fest Home"
        >
          <KefLogo />
        </a>

        <nav className="flex items-center gap-3 sm:gap-4" aria-label="Primary navigation">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('home')
            }}
            aria-current={activePage === 'home' ? 'page' : undefined}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[14px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA3C3D] ${KEF_RED_BUTTON_CLASSES}`}
          >
            Home
          </a>

          <a
            href="#register"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('register')
            }}
            aria-current={activePage === 'register' ? 'page' : undefined}
            className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[14px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA3C3D] ${KEF_RED_BUTTON_CLASSES}`}
          >
            <span>Register</span>
            <KefArrow className="h-3.5 w-3.5" />
          </a>
        </nav>
      </div>
    </header>
  )
}
