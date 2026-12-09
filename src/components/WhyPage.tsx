import { KEF_PALETTE, KEF_TICKETS_URL, KEF_WHY_CONTENT, type KefPage } from '../constants/kef'
import { KefPillButton } from './KefPillButton'
import { KefTileCluster } from './KefBrandMarks'

interface WhyPageProps {
  onNavigate: (page: KefPage) => void
}

const PURPOSE_INDEX = [
  {
    num: '01',
    color: KEF_PALETTE.paddyGreen,
    title: 'Entrepreneurial thinking & innovation',
    summary:
      'Integrating entrepreneurial thinking, innovation, a startup mindset and industry exposure into education and skill development.',
  },
  {
    num: '02',
    color: KEF_PALETTE.lateriteRed,
    title: 'Skills into meaningful careers',
    summary:
      'Giving every individual the opportunity to discover their potential and transform their skills into meaningful careers.',
  },
  {
    num: '03',
    color: KEF_PALETTE.turmericYellow,
    title: 'Identify opportunities & solve problems',
    summary:
      'Developing the ability to identify opportunities, solve problems and create value across any career path.',
  },
  {
    num: '04',
    color: KEF_PALETTE.backwaterBlue,
    title: 'Informed career choices',
    summary:
      'Nurturing creative thinkers, skilled professionals, innovators and opportunity creators prepared for a rapidly evolving world.',
  },
] as const

export function WhyPage({ onNavigate }: WhyPageProps) {
  return (
    <div className="kef-page-enter">
      {/* Colour-Blocked Header: Ink on Turmeric Yellow */}
      <section className="relative overflow-hidden bg-[#FEB447] pt-28 pb-14 sm:pt-34 sm:pb-20 text-[#141414]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#141414]">
                02 · Purpose &amp; Vision
              </p>
              <h1 className="mt-3.5 text-[34px] sm:text-[46px] lg:text-[54px] font-semibold leading-[1.06] tracking-[-0.02em] text-[#141414]">
                {KEF_WHY_CONTENT.heading}
              </h1>
              <p className="mt-5 max-w-2xl text-[17px] sm:text-[19px] font-light leading-[1.5] text-[#141414]">
                Building a progressive economy and a strong entrepreneurial ecosystem begins with
                education.
              </p>
            </div>

            <div className="lg:col-span-4 flex justify-end">
              <div className="w-36 sm:w-44 translate-x-4 sm:translate-x-8 translate-y-4">
                <KefTileCluster className="w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Narrative + Hairline-Ruled Outcomes Matrix */}
      <section className="bg-[#FFFFFF] py-16 sm:py-22 border-b border-[#141414]/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Exact 3 Paragraphs */}
            <div className="lg:col-span-7 space-y-6">
              {KEF_WHY_CONTENT.paragraphs.map((paragraph, index) => (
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

            {/* Clean Typographic Index with Delicate Zone Colour Stripes */}
            <div className="lg:col-span-5 divide-y divide-[#141414]/10 border-t border-b border-[#141414]/10">
              {PURPOSE_INDEX.map((item) => (
                <div
                  key={item.num}
                  className="py-5 pl-5"
                  style={{ borderLeft: `3px solid ${item.color}` }}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="text-[17px] font-semibold text-[#141414]">{item.title}</h2>
                    <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#383838]">
                      {item.num}
                    </span>
                  </div>
                  <p className="mt-2 text-[14px] font-normal leading-[1.6] text-[#383838]">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Ink Band */}
      <section className="bg-[#141414] py-12 sm:py-14 text-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-[20px] sm:text-[24px] font-semibold leading-[1.2]">
              FREE ENTRY FOR KERALA STARTUP FEST TICKET HOLDERS!
            </p>
            <p className="mt-1.5 text-[15px] font-light text-[#FFFFFF]/75">
              No separate registration is required for the Education Fest.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <KefPillButton
              href={KEF_TICKETS_URL}
              target="_blank"
              rel="noopener noreferrer"
              hoverColor="red"
            >
              <span>Register</span>
            </KefPillButton>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('contact')
              }}
              className="text-[14px] font-medium text-[#FFFFFF] underline decoration-[#FFFFFF]/40 underline-offset-4 hover:decoration-[#FFFFFF]"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
