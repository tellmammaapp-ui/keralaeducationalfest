import {
  KEF_CONTACT_CONTENT,
  KEF_NAV_ITEMS,
  type KefPage,
} from '../constants/kef'
import { KefLogo } from './KefBrandMarks'

interface FooterProps {
  onNavigate: (page: KefPage) => void
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#141414] text-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('home')
              }}
              aria-label="Kerala Education Fest Home"
              className="inline-flex w-fit focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF]"
            >
              <KefLogo variant="reverse" />
            </a>
            <p className="mt-5 max-w-sm text-[15px] font-light leading-[1.65] text-[#FFFFFF]/75">
              Where Education Meets Opportunity.
            </p>
          </div>

          <nav className="md:col-span-3" aria-label="Footer navigation">
            <h2 className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#FFFFFF]/55">
              Quick Links
            </h2>
            <ul className="mt-5 space-y-3">
              {KEF_NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  {item.id === 'register' ? (
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault()
                        onNavigate(item.id)
                      }}
                      className="text-[14px] font-normal text-[#FFFFFF]/85 transition-colors hover:text-[#FFFFFF]"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault()
                        onNavigate(item.id)
                      }}
                      className="text-[14px] font-normal text-[#FFFFFF]/85 transition-colors hover:text-[#FFFFFF]"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#FFFFFF]/55">
              Contact
            </h2>
            <div className="mt-5 space-y-3 text-[14px] font-normal text-[#FFFFFF]/85">
              <a
                href={`mailto:${KEF_CONTACT_CONTENT.email}`}
                className="block transition-colors hover:text-[#FFFFFF]"
              >
                {KEF_CONTACT_CONTENT.email}
              </a>
              <a
                href="https://keralastartupfest.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block transition-colors hover:text-[#FFFFFF]"
              >
                keralastartupfest.com
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[#FFFFFF]/10 pt-9 sm:mt-16 sm:pt-12">
          <div className="grid grid-cols-2 items-end gap-5 sm:grid-cols-12 sm:gap-8">
            <div className="col-span-1 sm:col-span-4">
              <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.12em] text-[#FFFFFF]/55">
                Organised by
              </p>
              <div className="flex h-20 items-center rounded-sm bg-[#FFFFFF] px-4 sm:h-24 sm:px-5">
                <img
                  src="/kerala-economic-forum-logo.png"
                  alt="Kerala Economic Forum"
                  className="h-auto max-h-16 w-full max-w-[230px] object-contain object-left"
                />
              </div>
            </div>

            <div className="col-span-1 sm:col-span-4">
              <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.12em] text-[#FFFFFF]/55">
                In association with
              </p>
              <div className="flex h-20 items-center rounded-sm bg-[#FFFFFF] px-4 sm:h-24 sm:px-5">
                <img
                  src="/caliph-life-school-logo.png"
                  alt="Caliph Life School"
                  className="h-auto max-h-16 w-full max-w-[230px] object-contain object-left"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid h-1 grid-cols-4" aria-hidden="true">
        <div className="bg-[#03943D]" />
        <div className="bg-[#EA3C3D]" />
        <div className="bg-[#FEB447]" />
        <div className="bg-[#0476BF]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 py-5 sm:px-8 lg:px-12">
        <p className="text-[12px] font-light text-[#FFFFFF]/55">
          © 2026 Kerala Education Fest. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
