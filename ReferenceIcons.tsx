import type { SVGProps } from 'react'

export function IconEducation(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      {/* Mortarboard top */}
      <polygon points="32,6 60,17 30,28 4,17" fill="#383838" stroke="#141414" strokeWidth="1.5" />
      {/* Cap base */}
      <path d="M16 22V33C16 36.5 23.2 40 31 40C38.8 40 45 36.5 45 33V22.5L30 28L16 22Z" fill="#141414" />
      {/* Tassel cord & drop */}
      <path d="M32 17L48 22V34" stroke="#FEB447" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="48" cy="22" r="2.2" fill="#E2881B" />
      <path d="M45.5 34H50.5L51.5 42H44.5L45.5 34Z" fill="#FEB447" />
    </svg>
  )
}

export function IconSkills(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      {/* Radiating idea lines */}
      <g stroke="#FEB447" strokeWidth="2.2" strokeLinecap="round">
        <line x1="27" y1="5" x2="27" y2="10" />
        <line x1="12" y1="11" x2="15.5" y2="14.5" />
        <line x1="42" y1="11" x2="38.5" y2="14.5" />
        <line x1="6" y1="26" x2="11" y2="26" />
        <line x1="48" y1="26" x2="43" y2="26" />
        <line x1="12" y1="41" x2="15.5" y2="37.5" />
      </g>
      {/* Glowing bulb */}
      <circle cx="27" cy="26" r="12" fill="#FEB447" />
      <circle cx="24.5" cy="23.5" r="7" fill="#FFFFFF" opacity="0.35" />
      {/* Hand & blue sleeve gripping bulb base */}
      <path d="M34 33L42 39L38 44L30 37Z" fill="#F5F4F0" />
      <path d="M39 36L48 43L43 49L35 42Z" fill="#0476BF" />
    </svg>
  )
}

export function IconCareer(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 84 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      {/* Rolled scroll body */}
      <rect x="6" y="10" width="72" height="14" rx="7" fill="#F5F4F0" />
      <rect x="6" y="17" width="72" height="7" rx="3.5" fill="#FFFFFF" opacity="0.45" />
      {/* Rolled end details */}
      <ellipse cx="10" cy="17" rx="4" ry="7" fill="#383838" opacity="0.22" />
      <ellipse cx="74" cy="17" rx="4" ry="7" fill="#383838" opacity="0.22" />
      {/* Red ribbon band & hanging tails */}
      <rect x="38" y="9" width="7" height="16" rx="1.5" fill="#EA3C3D" />
      <path d="M39 24L35 33L40.5 30L44.5 33L43 24H39Z" fill="#CE252E" />
    </svg>
  )
}

export function IconFuture(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      <g stroke="#FFFFFF" strokeWidth="2.4">
        <ellipse cx="28" cy="28" rx="20" ry="8.5" transform="rotate(30 28 28)" />
        <ellipse cx="28" cy="28" rx="20" ry="8.5" transform="rotate(-30 28 28)" />
        <ellipse cx="28" cy="28" rx="20" ry="8.5" transform="rotate(90 28 28)" />
      </g>
      <circle cx="28" cy="28" r="3.4" fill="#FFFFFF" />
    </svg>
  )
}

export function IconTechTrends(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 52" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      {/* Tilted dark device frame */}
      <g transform="rotate(-12 24 26)">
        <rect x="9" y="6" width="30" height="40" rx="5" fill="#141414" />
        <rect x="12.5" y="10.5" width="23" height="29" rx="2.5" fill="#0476BF" />
        {/* Rising chart bars & trend line */}
        <rect x="15.5" y="29" width="4" height="7.5" rx="1" fill="#FFFFFF" />
        <rect x="21.5" y="24" width="4" height="12.5" rx="1" fill="#FEB447" />
        <rect x="27.5" y="19" width="4" height="17.5" rx="1" fill="#EA3C3D" />
        <path
          d="M16 25L22 20L26 21.5L32 14.5"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  )
}

export function IconEntrepreneurship(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      {/* Glowing yellow bulb held high */}
      <circle cx="33" cy="14" r="6.5" fill="#FEB447" />
      <g stroke="#FEB447" strokeWidth="1.8" strokeLinecap="round">
        <line x1="33" y1="3" x2="33" y2="5.5" />
        <line x1="42" y1="7" x2="40" y2="9" />
        <line x1="24" y1="7" x2="26" y2="9" />
        <line x1="44" y1="15" x2="41.5" y2="15" />
      </g>
      {/* Person silhouette */}
      <circle cx="17" cy="20" r="4.2" fill="#F5F4F0" />
      <path d="M11 26C11 24.5 13 24 17 24C21 24 23 25 24 26L30 18.5" stroke="#FEB447" strokeWidth="3.2" strokeLinecap="round" />
      <rect x="13" y="25" width="8.5" height="12" rx="2" fill="#0476BF" />
      <path d="M14.5 37L12 50M19.5 37L22 50" stroke="#141414" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  )
}
