import { KEF_RED_BUTTON_CLASSES } from '../constants/kef'
import { HeroScene3D } from './HeroScene3D'
import { KefArrow } from './KefBrandMarks'
import {
  IconCareer,
  IconEducation,
  IconEntrepreneurship,
  IconFuture,
  IconSkills,
  IconTechTrends,
} from './ReferenceIcons'

interface HeroSectionProps {
  onNavigateRegister: () => void
}

export function HeroSection({ onNavigateRegister }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] pt-24 pb-24 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20 flex items-center overflow-hidden bg-[#03943D]"
      style={{
        backgroundImage:
          'radial-gradient(circle at 50% 42%, #03943D 0%, #03943D 56%, #037531 100%)',
      }}
    >
      {/* Seamless Continuously Looping 3D Scene (Starburst + KEF Education Sculptures) */}
      <HeroScene3D />

      {/* Foreground Strict-Reference Composition */}
      <div className="relative z-10 mx-auto w-full max-w-4xl px-5 sm:px-8">
        <div className="mx-auto max-w-[740px]">
          {/* Exact Two-Line Malayalam Headline — Anek Malayalam 800 */}
          <h1
            lang="ml"
            className="font-malayalam kef-3d-extrude select-none text-left text-[58px] sm:text-[94px] md:text-[116px] lg:text-[128px] leading-[1.02] tracking-[-0.01em] text-[#FFFFFF]"
          >
            <span className="block">പഠിച്ചി</span>
            <span className="block">ട്ടെന്തിനാ?</span>
          </h1>

          {/* 2-Column × 3-Row English Pillar Grid — Sora 500 */}
          <div
            className="mt-8 sm:mt-10 grid grid-cols-2 gap-x-4 sm:gap-x-10 text-[#FFFFFF]"
            style={{ fontWeight: 500 }}
          >
            {/* Row 1 */}
            <div className="flex items-center gap-2 sm:gap-3.5 border-b border-[#FEB447]/85 pb-2.5 sm:pb-3">
              <IconEducation className="h-7 w-9 sm:h-10 sm:w-13 shrink-0" />
              <span className="text-[17px] sm:text-[26px] md:text-[30px] leading-none tracking-[-0.01em]">
                education
              </span>
            </div>

            <div className="flex items-center gap-2 sm:gap-3.5 border-b border-[#FEB447]/85 pb-2.5 sm:pb-3">
              <IconSkills className="h-7 w-7 sm:h-11 sm:w-11 shrink-0" />
              <span className="text-[17px] sm:text-[26px] md:text-[30px] leading-none tracking-[-0.01em]">
                skills
              </span>
            </div>

            {/* Row 2 */}
            <div className="flex items-center gap-2 sm:gap-4 border-b border-[#FEB447]/85 py-2.5 sm:py-3">
              <span className="text-[17px] sm:text-[26px] md:text-[30px] leading-none tracking-[-0.01em]">
                career
              </span>
              <IconCareer className="h-6 w-14 sm:h-8 sm:w-20 shrink-0" />
            </div>

            <div className="flex items-center gap-2 sm:gap-4 border-b border-[#FEB447]/85 py-2.5 sm:py-3">
              <span className="text-[17px] sm:text-[26px] md:text-[30px] leading-none tracking-[-0.01em]">
                future
              </span>
              <IconFuture className="h-7 w-7 sm:h-11 sm:w-11 shrink-0" />
            </div>

            {/* Row 3 */}
            <div className="flex items-center gap-1.5 sm:gap-3 pt-2.5 sm:pt-3">
              <IconTechTrends className="h-7 w-6 sm:h-10 sm:w-9 shrink-0" />
              <span className="text-[15px] sm:text-[25px] md:text-[29px] leading-none tracking-[-0.02em]">
                tech&amp;trends
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-3 pt-2.5 sm:pt-3">
              <IconEntrepreneurship className="h-8 w-6 sm:h-11 sm:w-9 shrink-0" />
              <span className="text-[14px] sm:text-[25px] md:text-[29px] leading-none tracking-[-0.02em]">
                entrepreneurship
              </span>
            </div>
          </div>

          {/* Minimal Hero CTA Row */}
          <div className="mt-9 sm:mt-11 flex flex-wrap items-center gap-5">
            <a
              href="#register"
              onClick={(e) => {
                e.preventDefault()
                onNavigateRegister()
              }}
              className={`inline-flex items-center gap-2.5 px-7 py-3.5 text-[15px] font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF] ${KEF_RED_BUTTON_CLASSES}`}
            >
              <span>Register</span>
              <KefArrow className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
