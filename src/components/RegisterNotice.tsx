import { KEF_RED_BUTTON_CLASSES, KEF_TICKETS_URL } from '../constants/kef'
import { KefArrow, KefTileSequence, KefWaves } from './KefBrandMarks'

interface RegisterNoticeProps {
  onNavigateHome: () => void
}

export function RegisterNotice({ onNavigateHome }: RegisterNoticeProps) {
  return (
    <section
      id="register"
      aria-labelledby="register-notice-heading"
      className="min-h-[100svh] flex items-center bg-[#F5F4F0] pt-24 pb-28 sm:pt-28 sm:pb-20"
    >
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden rounded-3xl bg-[#FFFFFF] border border-[#141414]/10 p-7 sm:p-12 lg:p-16 shadow-[0_20px_50px_rgba(20,20,20,0.05)]">
          {/* Brand 4-colour structural accent bar in logo order (Green, Red, Yellow, Blue) */}
          <div
            className="grid grid-cols-4 gap-2 sm:gap-3 mb-8 max-w-xs"
            aria-hidden="true"
          >
            <span className="h-2 rounded-full bg-[#03943D]" />
            <span className="h-2 rounded-full bg-[#EA3C3D]" />
            <span className="h-2 rounded-full bg-[#FEB447]" />
            <span className="h-2 rounded-full bg-[#0476BF]" />
          </div>

          <div className="mb-5 inline-flex items-center gap-2.5">
            <KefTileSequence size="sm" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#383838]">
              Entry &amp; Tickets
            </span>
          </div>

          <h1
            id="register-notice-heading"
            className="text-[30px] sm:text-[42px] lg:text-[50px] font-bold leading-[1.06] tracking-[-0.02em] text-[#141414]"
          >
            FREE ENTRY FOR KERALA STARTUP FEST TICKET HOLDERS!
          </h1>

          <p className="mt-5 text-[19px] sm:text-[24px] font-semibold leading-[1.3] text-[#141414]">
            No separate registration is required for the Education Fest.
          </p>

          <p className="mt-4 max-w-2xl text-[16px] font-normal leading-[1.6] text-[#383838]">
            Present your valid Kerala Startup Fest ticket at the venue for direct entry to Kerala
            Education Fest. Need a ticket? Continue to the official Kerala Startup Fest tickets
            page.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-between gap-6 pt-6 border-t border-[#141414]/10">
            <div className="flex flex-wrap items-center gap-5">
              <a
                href={KEF_TICKETS_URL}
                className={`inline-flex w-full sm:w-auto items-center justify-center gap-2.5 px-7 py-4 text-[15px] font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA3C3D] ${KEF_RED_BUTTON_CLASSES}`}
              >
                <span>Get KSF Tickets</span>
                <KefArrow className="h-4 w-4" />
              </a>

              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault()
                  onNavigateHome()
                }}
                className="inline-flex items-center text-[15px] font-medium text-[#141414] underline decoration-[#141414]/45 underline-offset-6 transition-colors duration-200 hover:decoration-[#141414] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141414]"
              >
                Back to Home
              </a>
            </div>

            <KefWaves className="hidden sm:block w-44 h-6 text-[#141414]/25" />
          </div>
        </div>
      </div>
    </section>
  )
}
