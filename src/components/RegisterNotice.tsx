import { KEF_REGISTER_CONTENT, KEF_TICKETS_URL } from '../constants/kef'
import { KefPillButton } from './KefPillButton'
import { KefTileCluster, KefWaves } from './KefBrandMarks'

interface RegisterNoticeProps {
  onNavigateHome: () => void
}

export function RegisterNotice({ onNavigateHome }: RegisterNoticeProps) {
  return (
    <section
      id="register"
      aria-labelledby="register-notice-heading"
      className="kef-page-enter relative overflow-hidden bg-[#FFFFFF] pt-28 pb-18 sm:pt-34 sm:pb-24 border-b border-[#141414]/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Official 4-colour linear bar in logo order */}
        <div className="grid grid-cols-4 gap-2 max-w-[200px] mb-9" aria-hidden="true">
          <span className="h-1 bg-[#03943D]" />
          <span className="h-1 bg-[#EA3C3D]" />
          <span className="h-1 bg-[#FEB447]" />
          <span className="h-1 bg-[#0476BF]" />
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#383838]">
              Entry &amp; Tickets
            </p>

            <h1
              id="register-notice-heading"
              className="mt-3.5 text-[32px] sm:text-[42px] lg:text-[48px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#141414]"
            >
              {KEF_REGISTER_CONTENT.headline}
            </h1>

            <p className="mt-5 text-[19px] sm:text-[22px] font-medium leading-[1.35] text-[#141414]">
              {KEF_REGISTER_CONTENT.subheadline}
            </p>

            <p className="mt-3.5 max-w-2xl text-[16px] font-light leading-[1.65] text-[#383838]">
              {KEF_REGISTER_CONTENT.note}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <KefPillButton href={KEF_TICKETS_URL} target="_blank" rel="noopener noreferrer" hoverColor="red">
                <span>Register</span>
              </KefPillButton>

              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault()
                  onNavigateHome()
                }}
                className="kef-link text-[14px]"
              >
                Back to Home
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-end">
            <div className="w-40 sm:w-52 translate-x-4 sm:translate-x-8">
              <KefTileCluster className="w-full" />
            </div>
          </div>
        </div>

        <div className="mt-12 pt-7 border-t border-[#141414]/10 flex items-center justify-between gap-4">
          <p className="text-[13px] font-light text-[#383838]">
            Official ticketing handled via Kerala Startup Fest.
          </p>
          <KefWaves className="hidden sm:block h-5 w-36 text-[#141414]/35" />
        </div>
      </div>
    </section>
  )
}
