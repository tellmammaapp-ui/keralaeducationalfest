import type { KefPage } from '../App'
import { KEF_RED_BUTTON_CLASSES } from '../constants/kef'
import { KefArrow } from './KefBrandMarks'

interface MobileBottomNavProps {
  activePage: KefPage
  onNavigate: (page: KefPage) => void
}

export function MobileBottomNav({ activePage, onNavigate }: MobileBottomNavProps) {
  return (
    <nav
      className="md:hidden fixed inset-x-0 bottom-0 z-50 border-t border-[#141414]/12 bg-[#FFFFFF]/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
      aria-label="Mobile navigation"
    >
      <div className="mx-auto flex h-16 max-w-md items-center justify-between gap-3 px-5">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            onNavigate('home')
          }}
          aria-current={activePage === 'home' ? 'page' : undefined}
          className={`inline-flex flex-1 items-center justify-center px-5 py-3 text-[14px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA3C3D] ${KEF_RED_BUTTON_CLASSES}`}
        >
          <span>Home</span>
        </a>

        <a
          href="#register"
          onClick={(e) => {
            e.preventDefault()
            onNavigate('register')
          }}
          aria-current={activePage === 'register' ? 'page' : undefined}
          className={`inline-flex flex-[1.2] items-center justify-center gap-2 px-5 py-3 text-[14px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA3C3D] ${KEF_RED_BUTTON_CLASSES}`}
        >
          <span>Register</span>
          <KefArrow className="h-3.5 w-3.5" />
        </a>
      </div>
    </nav>
  )
}
