import {
  KEF_ABOUT_CONTENT,
  KEF_CONTACT_CONTENT,
  KEF_PALETTE,
  KEF_TICKETS_URL,
  type KefPage,
} from '../constants/kef'
import { KefPillButton } from './KefPillButton'
import { KefArrow, KefTileField, KefWaves } from './KefBrandMarks'

interface AboutPageProps {
  onNavigate: (page: KefPage) => void
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="kef-page-enter">
      {/* Editorial Title Spread */}
      <section className="bg-[#FFFFFF] pt-28 pb-14 sm:pt-34 sm:pb-18 border-b border-[#141414]/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#383838]">
                01 · About Us
              </p>
              <h1 className="mt-3.5 text-[34px] sm:text-[44px] lg:text-[50px] font-semibold leading-[1.06] tracking-[-0.02em] text-[#141414]">
                {KEF_ABOUT_CONTENT.heading}
              </h1>
              <p className="mt-5 max-w-2xl text-[17px] sm:text-[19px] font-light leading-[1.55] text-[#383838]">
                {KEF_ABOUT_CONTENT.paragraphs[0]}
              </p>
            </div>

            <div className="lg:col-span-5 flex justify-start lg:justify-end">
              <div className="w-full max-w-[270px] sm:max-w-[310px]">
                <KefTileField animated className="w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetrical Editorial Reading Spread */}
      <section className="bg-[#F5F4F0] py-16 sm:py-22 border-b border-[#141414]/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12">
            <aside className="lg:col-span-4 space-y-7">
              {/* Brand Kit 03.2: White text on Paddy Green at Large scale */}
              <div
                className="p-6 text-[#FFFFFF]"
                style={{ backgroundColor: KEF_PALETTE.paddyGreen }}
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.1em]">
                  Organised by
                </p>
                <h2 className="mt-2.5 text-[22px] font-semibold leading-[1.2]">
                  {KEF_CONTACT_CONTENT.organiser} (KEF)
                </h2>
                <p className="mt-3 text-[19px] font-semibold leading-[1.35]">
                  Registered non-profit, Ministry of Corporate Affairs, Govt. of India
                </p>
              </div>

              <div className="border-t border-b border-[#141414]/12 py-5">
                <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#383838]">
                  In association with
                </p>
                <h3 className="mt-2 text-[19px] font-semibold text-[#141414]">
                  {KEF_CONTACT_CONTENT.association}
                </h3>
                <p className="mt-2 text-[15px] font-normal leading-[1.6] text-[#383838]">
                  India&apos;s first Life School, partnering on the dedicated student arena at
                  Kerala Startup Fest.
                </p>
              </div>

              <KefWaves className="h-5 w-40 text-[#141414]/35" />
            </aside>

            {/* Right Reading Column: Exact 4 Paragraphs */}
            <div className="lg:col-span-8 lg:pl-8">
              <div className="max-w-2xl space-y-6">
                {KEF_ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className={
                      index === 0
                        ? 'text-[17px] sm:text-[19px] font-light leading-[1.58] text-[#141414]'
                        : 'text-[15px] sm:text-[16px] font-normal leading-[1.72] text-[#383838]'
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-10 pt-7 border-t border-[#141414]/12 flex flex-wrap items-center gap-6">
                <KefPillButton
                  href={KEF_TICKETS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  hoverColor="red"
                >
                  <span>Register</span>
                </KefPillButton>

                <a
                  href="#why"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate('why')
                  }}
                  className="kef-link inline-flex items-center gap-2 text-[14px]"
                >
                  <span>Why Education Fest?</span>
                  <KefArrow className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
