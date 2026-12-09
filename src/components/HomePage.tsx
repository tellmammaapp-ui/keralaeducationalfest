import {
  KEF_ABOUT_CONTENT,
  KEF_HERO_CONTENT,
  KEF_HIGHLIGHTS,
  KEF_PALETTE,
  KEF_REGISTER_CONTENT,
  KEF_TICKETS_URL,
  KEF_WHY_CONTENT,
  type KefPage,
} from '../constants/kef'
import { CountdownTimer } from './CountdownTimer'
import { FutureTakesShape } from './FutureTakesShape'
import { KefPillButton } from './KefPillButton'
import {
  KefArrow,
  KefTile,
  KefTileCluster,
  KefTileField,
  KefWaves,
} from './KefBrandMarks'

interface HomePageProps {
  onNavigate: (page: KefPage) => void
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="kef-page-enter">
      {/* 1. HERO — Anek Malayalam headline with the KEF Future Takes Shape composition */}
      <section
        id="home"
        className="relative overflow-hidden border-b border-[#141414]/10 bg-[#FFFFFF] pt-[calc(4.5rem+env(safe-area-inset-top))] pb-9 sm:pt-[calc(4.75rem+env(safe-area-inset-top))] sm:pb-12 lg:pt-24 lg:pb-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-y-0 lg:grid-cols-12 lg:gap-x-10">
            <div className="relative z-10 order-1 lg:col-span-7 lg:col-start-1 lg:row-start-1">
              <h1
                lang="ml"
                className="font-hero-malayalam m-0 whitespace-nowrap text-center text-[clamp(1.8rem,8.9vw,3.4rem)] font-extrabold leading-none tracking-[-0.035em] text-[#141414] lg:text-left lg:text-[clamp(3.25rem,6.2vw,5.375rem)]"
              >
                പഠിച്ചിട്ടെന്തിനാ?
              </h1>
            </div>

            <div className="order-2 mx-auto mt-1 w-full max-w-[500px] lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:mt-0">
              <FutureTakesShape />
            </div>

            <div className="relative z-10 order-3 mt-2 flex flex-col items-center text-center lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:mt-3 lg:items-start lg:text-left">
              <h2 className="text-[19px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#141414] sm:text-[24px]">
                {KEF_HERO_CONTENT.leadHeading}
              </h2>

              <div className="order-3 mt-3 flex w-full justify-center lg:order-4 lg:mt-5 lg:justify-start">
                <KefPillButton
                  href={KEF_TICKETS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  hoverColor="red"
                >
                  <span>Register</span>
                </KefPillButton>
              </div>

              <div className="order-4 mt-3 flex w-full justify-center sm:mt-5 lg:order-3 lg:justify-start">
                <CountdownTimer />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INK ENTRY NOTICE BAND — 25% Ink balance */}
      <section className="bg-[#141414] py-11 sm:py-14 text-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl space-y-2">
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#FEB447]">
                Ticket Holders Entry
              </p>
              <h2 className="text-[22px] sm:text-[26px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#FFFFFF]">
                {KEF_REGISTER_CONTENT.headline}
              </h2>
              <p className="text-[15px] sm:text-[16px] font-light text-[#FFFFFF]/80">
                {KEF_REGISTER_CONTENT.subheadline}
              </p>
            </div>

            <div className="shrink-0">
              <KefPillButton
                href={KEF_TICKETS_URL}
                target="_blank"
                rel="noopener noreferrer"
                hoverColor="yellow"
              >
                <span>Register</span>
              </KefPillButton>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT PREVIEW — Paper surface, Paddy Green accent, lightweight editorial spacing */}
      <section className="relative overflow-hidden bg-[#F5F4F0] py-16 sm:py-22 border-b border-[#141414]/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4 space-y-5">
              <span className="inline-block text-[11px] font-medium uppercase tracking-[0.1em] text-[#383838]">
                01 · About Us
              </span>
              <h2 className="text-[28px] sm:text-[34px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#141414]">
                {KEF_ABOUT_CONTENT.heading}
              </h2>
              <div className="w-24 sm:w-28 pt-1">
                <KefTile shape="leaf" color={KEF_PALETTE.paddyGreen} rotation={0} />
              </div>
            </div>

            <div className="lg:col-span-8 lg:pl-8 space-y-5">
              <p className="text-[17px] sm:text-[19px] font-light leading-[1.58] text-[#141414]">
                {KEF_ABOUT_CONTENT.paragraphs[0]}
              </p>
              <p className="text-[15px] sm:text-[16px] font-normal leading-[1.68] text-[#383838]">
                {KEF_ABOUT_CONTENT.paragraphs[1]}
              </p>
              <div className="pt-4 border-t border-[#141414]/10 flex flex-wrap items-center justify-between gap-4">
                <span className="text-[13px] font-normal text-[#383838]">
                  Kerala Economic Forum × Caliph Life School
                </span>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate('about')
                  }}
                  className="kef-link inline-flex items-center gap-2 text-[14px]"
                >
                  <span>Read About Us</span>
                  <KefArrow className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY EDUCATION FEST PREVIEW — White surface + Animated 2D Official Tile Field */}
      <section className="bg-[#FFFFFF] py-16 sm:py-22 border-b border-[#141414]/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block text-[11px] font-medium uppercase tracking-[0.1em] text-[#383838]">
                02 · Why Education Fest?
              </span>
              <h2 className="text-[28px] sm:text-[34px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#141414]">
                {KEF_WHY_CONTENT.heading}
              </h2>
              <p className="text-[17px] sm:text-[18px] font-light leading-[1.58] text-[#141414]">
                {KEF_WHY_CONTENT.paragraphs[0]}
              </p>
              <p className="text-[15px] sm:text-[16px] font-normal leading-[1.68] text-[#383838]">
                {KEF_WHY_CONTENT.paragraphs[1]}
              </p>
              <div className="pt-2">
                <a
                  href="#why"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate('why')
                  }}
                  className="kef-link inline-flex items-center gap-2 text-[14px]"
                >
                  <span>Explore Why Education Fest?</span>
                  <KefArrow className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-start lg:justify-end">
              <div className="w-full max-w-[300px] sm:max-w-[340px]">
                <KefTileField animated className="w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HIGHLIGHTS — Lightweight Editorial Zone Index */}
      <section className="bg-[#F5F4F0] py-16 sm:py-22 border-b border-[#141414]/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between pb-8 border-b border-[#141414]/12">
            <div>
              <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#383838]">
                03 · Arena Highlights
              </span>
              <h2 className="mt-2 text-[28px] sm:text-[36px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#141414]">
                Four ways to explore
              </h2>
            </div>
            <KefWaves className="h-5 w-40 text-[#141414]/40 shrink-0" />
          </div>

          <div className="grid gap-y-9 gap-x-10 pt-9 md:grid-cols-2">
            {KEF_HIGHLIGHTS.map((item) => (
              <article
                key={item.id}
                className="pl-5 py-0.5"
                style={{ borderLeft: `3px solid ${item.color}` }}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#383838]">
                    {item.zone}
                  </span>
                  <span className="text-[12px] font-normal text-[#383838]">{item.index}</span>
                </div>
                <h3 className="mt-2.5 text-[19px] sm:text-[21px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#141414]">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-md text-[15px] font-normal leading-[1.62] text-[#383838]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FINAL EDITORIAL CTA — Paper surface + edge-cropped Cluster before Ink Footer */}
      <section className="relative overflow-hidden bg-[#F5F4F0] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-block text-[11px] font-medium uppercase tracking-[0.1em] text-[#383838]">
                Registration &amp; Entry
              </span>
              <h2 className="text-[28px] sm:text-[38px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#141414]">
                {KEF_REGISTER_CONTENT.headline}
              </h2>
              <p className="max-w-2xl text-[16px] sm:text-[17px] font-light leading-[1.58] text-[#383838]">
                {KEF_REGISTER_CONTENT.subheadline} {KEF_REGISTER_CONTENT.note}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-6">
                <KefPillButton
                  href={KEF_TICKETS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  hoverColor="blue"
                >
                  <span>Register</span>
                </KefPillButton>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate('contact')
                  }}
                  className="kef-link text-[14px]"
                >
                  Contact our team
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-end">
              <div className="w-40 sm:w-48 translate-x-4 sm:translate-x-8">
                <KefTileCluster className="w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
