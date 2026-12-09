import type { SVGProps } from 'react'

/**
 * Official 4-tile KEF Icon (KEF-Icon-Colour), built on a square grid
 * with 1/20 tile spacing and the four Brand Guideline motifs.
 */
export function KefIconMark({ className = 'h-10 w-10', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* 1. Paddy Green Leaf — Ideas */}
      <path
        d="M24.5 2H26.5C38.6503 2 48.5 11.8497 48.5 24V26C48.5 38.1503 38.6503 48 26.5 48H2V24.5C2 12.0736 12.0736 2 24.5 2Z"
        fill="#03943D"
      />
      <path d="M25 48H48.5V24.5C48.5 37.4787 37.9787 48 25 48Z" fill="#037531" opacity="0.45" />
      <g stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round">
        <line x1="25" y1="25" x2="25" y2="11.5" />
        <line x1="25" y1="25" x2="36.5" y2="15.5" />
        <line x1="25" y1="25" x2="39.5" y2="27" />
        <line x1="25" y1="25" x2="33.5" y2="38.5" />
        <line x1="25" y1="25" x2="14" y2="33.5" />
        <line x1="25" y1="25" x2="14" y2="16.5" />
      </g>

      {/* 2. Laterite Red Square — Discovery */}
      <rect x="51.5" y="2" width="46" height="46" fill="#EA3C3D" />
      <polygon points="51.5,48 97.5,48 97.5,33" fill="#CE252E" opacity="0.45" />
      <circle cx="71.5" cy="22" r="11" stroke="#FFFFFF" strokeWidth="3.4" />
      <line
        x1="79.5"
        y1="30"
        x2="90"
        y2="40.5"
        stroke="#FFFFFF"
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      <path
        d="M77 9.5L79.2 14.3L84 16.5L79.2 18.7L77 23.5L74.8 18.7L70 16.5L74.8 14.3Z"
        fill="#FEB447"
      />

      {/* 3. Turmeric Yellow Square — Community */}
      <rect x="2" y="51.5" width="46" height="46" fill="#FEB447" />
      <polygon points="2,97.5 48,97.5 48,79" fill="#E2881B" opacity="0.45" />
      <circle
        cx="25"
        cy="74.5"
        r="11.5"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeDasharray="10 8"
      />
      <circle cx="25" cy="62.5" r="2.6" fill="#FFFFFF" />
      <circle cx="37" cy="74.5" r="2.6" fill="#FFFFFF" />
      <circle cx="25" cy="86.5" r="2.6" fill="#FFFFFF" />
      <circle cx="13" cy="74.5" r="2.6" fill="#FFFFFF" />

      {/* 4. Backwater Blue U — Science & Future */}
      <path
        d="M51.5 51.5H97.5V74.5C97.5 87.2025 87.2025 97.5 74.5 97.5C61.7975 97.5 51.5 87.2025 51.5 74.5V51.5Z"
        fill="#0476BF"
      />
      <path
        d="M74.5 97.5C87.2025 97.5 97.5 87.2025 97.5 74.5V65L63 94.3C66.4 96.3 70.3 97.5 74.5 97.5Z"
        fill="#005482"
        opacity="0.5"
      />
      <path
        d="M66.5 64.5L74.5 73.5L83 60.5M74.5 73.5L85 78.5M74.5 73.5L64.5 79.5"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="66.5" cy="64.5" r="3.3" fill="#FFFFFF" />
      <circle cx="83" cy="60.5" r="3.3" fill="#FFFFFF" />
      <circle cx="74.5" cy="73.5" r="3.6" fill="#FFFFFF" />
      <circle cx="85" cy="78.5" r="2.9" fill="#FFFFFF" />
      <circle cx="64.5" cy="79.5" r="2.8" fill="#FFFFFF" />

      {/* Backwater Waves across base of U tile */}
      <g stroke="#141414" strokeWidth="2.1" strokeLinecap="round">
        <path d="M51.5 84.5C55.3 82.3 59.1 82.3 63 84.5C66.8 86.7 70.6 86.7 74.5 84.5C78.3 82.3 82.1 82.3 86 84.5C89.8 86.7 93.6 86.7 97.5 84.5" />
        <path d="M51.5 89.2C55.3 87 59.1 87 63 89.2C66.8 91.4 70.6 91.4 74.5 89.2C78.3 87 82.1 87 86 89.2C89.8 91.4 93.6 91.4 97.5 89.2" />
        <path d="M51.5 93.9C55.3 91.7 59.1 91.7 63 93.9C66.8 96.1 70.6 96.1 74.5 93.9C78.3 91.7 82.1 91.7 86 93.9C89.8 96.1 93.6 96.1 97.5 93.9" />
      </g>
    </svg>
  )
}

/**
 * Primary Horizontal KEF Logo (Icon + Stacked Wordmark),
 * matching Brand Guidelines 02.1 & 02.2.
 */
export function KefLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <KefIconMark className={compact ? 'h-8 w-8 shrink-0' : 'h-10 w-10 shrink-0'} />
      <span className="flex flex-col leading-[0.94] tracking-[-0.02em] font-semibold text-[#141414] uppercase">
        <span className={compact ? 'text-[11px]' : 'text-[13px]'}>Kerala</span>
        <span className={compact ? 'text-[11px]' : 'text-[13px]'}>Education</span>
        <span className={compact ? 'text-[11px]' : 'text-[13px]'}>Fest</span>
      </span>
    </span>
  )
}

/**
 * Official KEF Four-Tile Sequence in exact logo order:
 * Green Leaf, Red Square, Yellow Square, Blue U.
 */
export function KefTileSequence({ size = 'sm' }: { size?: 'sm' | 'md' }) {
  const dim = size === 'sm' ? 'h-3 w-3' : 'h-4 w-4'
  return (
    <span className="inline-flex items-center gap-1" aria-hidden="true">
      <span className={`${dim} rounded-tl-full rounded-tr-full rounded-br-full bg-[#03943D]`} />
      <span className={`${dim} bg-[#EA3C3D]`} />
      <span className={`${dim} bg-[#FEB447]`} />
      <span className={`${dim} rounded-b-full bg-[#0476BF]`} />
    </span>
  )
}

/**
 * Official KEF Solid Wayfinding Arrow (Brand Guidelines 05.2).
 * Drawn on a square grid, solid fill, pointing right or down.
 */
export function KefArrow({
  direction = 'right',
  className = 'h-4 w-4',
}: {
  direction?: 'right' | 'down'
  className?: string
}) {
  const rotation = direction === 'down' ? 'rotate-90' : ''
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${rotation} shrink-0`}
      aria-hidden="true"
    >
      <path d="M3 10.25H14.6L10.35 6L12.8 3.55L21.25 12L12.8 20.45L10.35 18L14.6 13.75H3V10.25Z" />
    </svg>
  )
}

/**
 * Official KEF Four-Line Horizontal Waves (Brand Guidelines 05.2).
 * Single-colour quiet divider motif derived from the Backwater Blue tile.
 */
export function KefWaves({ className = 'w-44 h-6 text-[#141414]' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {[5, 13, 21, 29].map((y) => (
        <path
          key={y}
          d={`M2 ${y} C 18 ${y - 4}, 26 ${y + 4}, 42 ${y} C 58 ${y - 4}, 66 ${y + 4}, 82 ${y} C 98 ${y - 4}, 106 ${y + 4}, 122 ${y} C 138 ${y - 4}, 146 ${y + 4}, 162 ${y} C 178 ${y - 4}, 186 ${y + 4}, 202 ${y} C 218 ${y - 4}, 226 ${y + 4}, 238 ${y}`}
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      ))}
    </svg>
  )
}
