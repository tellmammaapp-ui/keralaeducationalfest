import { useEffect, useId, useState, type SVGProps } from 'react'
import { KEF_PALETTE } from '../constants/kef'

export type KefLogoVariant = 'colour' | 'reverse' | 'black' | 'white'
export type KefTileShape = 'leaf' | 'square' | 'u'
export type KefTileRotation = 0 | 90 | 180 | 270

/**
 * Official 4-tile KEF Icon (Brand Kit 02.1–02.5),
 * built on a square grid with exact 1/20 tile-width gap (tile = 40, gap = 2).
 * Mono variants ('white' and 'black') use SVG masking so cutouts stay transparent
 * on any approved brand background.
 */
export function KefIconMark({
  variant = 'colour',
  className = 'h-10 w-10',
  ...props
}: SVGProps<SVGSVGElement> & { variant?: KefLogoVariant }) {
  const maskId = useId()
  const isMono = variant === 'white' || variant === 'black'
  const isReverse = variant === 'reverse'

  if (isMono) {
    const fill = variant === 'white' ? '#FFFFFF' : '#141414'
    return (
      <svg
        viewBox="0 0 82 82"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
        {...props}
      >
        <defs>
          <mask id={maskId}>
            <rect x="0" y="0" width="82" height="82" fill="white" />
            {/* Cutout symbols */}
            <g stroke="black" strokeWidth="2.8" strokeLinecap="round">
              <line x1="23" y1="21" x2="23" y2="9.5" />
              <line x1="23" y1="21" x2="33" y2="13" />
              <line x1="23" y1="21" x2="35.5" y2="22.5" />
              <line x1="23" y1="21" x2="30" y2="32.5" />
              <line x1="23" y1="21" x2="13" y2="28.5" />
              <line x1="23" y1="21" x2="13.5" y2="13.5" />
            </g>
            <circle cx="59.5" cy="17.5" r="9.5" stroke="black" strokeWidth="3" />
            <line
              x1="66.5"
              y1="24.5"
              x2="75.5"
              y2="33.5"
              stroke="black"
              strokeWidth="3.3"
              strokeLinecap="round"
            />
            <circle
              cx="20"
              cy="62"
              r="10"
              stroke="black"
              strokeWidth="2.1"
              strokeDasharray="8.5 6.8"
            />
            <circle cx="20" cy="51.6" r="2.2" fill="black" />
            <circle cx="30.4" cy="62" r="2.2" fill="black" />
            <circle cx="20" cy="72.4" r="2.2" fill="black" />
            <circle cx="9.6" cy="62" r="2.2" fill="black" />
            <path
              d="M55 53.5L62 61L69.5 50M62 61L71 65.5M62 61L53 66.5"
              stroke="black"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <circle cx="55" cy="53.5" r="2.8" fill="black" />
            <circle cx="69.5" cy="50" r="2.8" fill="black" />
            <circle cx="62" cy="61" r="3.1" fill="black" />
            <circle cx="71" cy="65.5" r="2.5" fill="black" />
            <circle cx="53" cy="66.5" r="2.4" fill="black" />
          </mask>
        </defs>

        <g mask={`url(#${maskId})`} fill={fill}>
          <path d="M20 0C31.0457 0 40 8.95431 40 20C40 31.0457 31.0457 40 20 40H0V20C0 8.95431 8.95431 0 20 0Z" />
          <rect x="42" y="0" width="40" height="40" />
          <rect x="0" y="42" width="40" height="40" />
          <path d="M42 42H82V62C82 73.0457 73.0457 82 62 82C50.9543 82 42 73.0457 42 62V42Z" />
        </g>

        <g stroke={fill} strokeWidth="1.8" strokeLinecap="round">
          <path d="M42 70.5C45.3 68.7 48.7 68.7 52 70.5C55.3 72.3 58.7 72.3 62 70.5C65.3 68.7 68.7 68.7 72 70.5C75.3 72.3 78.7 72.3 82 70.5" />
          <path d="M42 74.6C45.3 72.8 48.7 72.8 52 74.6C55.3 76.4 58.7 76.4 62 74.6C65.3 72.8 68.7 72.8 72 74.6C75.3 76.4 78.7 76.4 82 74.6" />
          <path d="M42 78.7C45.3 76.9 48.7 76.9 52 78.7C55.3 80.5 58.7 80.5 62 78.7C65.3 76.9 68.7 76.9 72 78.7C75.3 80.5 78.7 80.5 82 78.7" />
        </g>
      </svg>
    )
  }

  const waveColor = isReverse ? '#FFFFFF' : '#141414'

  return (
    <svg
      viewBox="0 0 82 82"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* 1. Top-left: Paddy Green Leaf (Ideas) */}
      <path
        d="M20 0C31.0457 0 40 8.95431 40 20C40 31.0457 31.0457 40 20 40H0V20C0 8.95431 8.95431 0 20 0Z"
        fill={KEF_PALETTE.paddyGreen}
      />
      <g stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round">
        <line x1="23" y1="21" x2="23" y2="9.5" />
        <line x1="23" y1="21" x2="33" y2="13" />
        <line x1="23" y1="21" x2="35.5" y2="22.5" />
        <line x1="23" y1="21" x2="30" y2="32.5" />
        <line x1="23" y1="21" x2="13" y2="28.5" />
        <line x1="23" y1="21" x2="13.5" y2="13.5" />
      </g>

      {/* 2. Top-right: Laterite Red Square (Discovery) */}
      <rect x="42" y="0" width="40" height="40" fill={KEF_PALETTE.lateriteRed} />
      <circle cx="59.5" cy="17.5" r="9.5" stroke="#FFFFFF" strokeWidth="3" />
      <line
        x1="66.5"
        y1="24.5"
        x2="75.5"
        y2="33.5"
        stroke="#FFFFFF"
        strokeWidth="3.3"
        strokeLinecap="round"
      />
      <path
        d="M64.2 6.5L66.1 10.7L70.3 12.6L66.1 14.5L64.2 18.7L62.3 14.5L58.1 12.6L62.3 10.7Z"
        fill={KEF_PALETTE.turmericYellow}
      />

      {/* 3. Bottom-left: Turmeric Yellow Square (Community) */}
      <rect x="0" y="42" width="40" height="40" fill={KEF_PALETTE.turmericYellow} />
      <circle
        cx="20"
        cy="62"
        r="10"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeDasharray="8.5 6.8"
      />
      <circle cx="20" cy="51.6" r="2.2" fill="#FFFFFF" />
      <circle cx="30.4" cy="62" r="2.2" fill="#FFFFFF" />
      <circle cx="20" cy="72.4" r="2.2" fill="#FFFFFF" />
      <circle cx="9.6" cy="62" r="2.2" fill="#FFFFFF" />

      {/* 4. Bottom-right: Backwater Blue U (Science & Future) */}
      <path
        d="M42 42H82V62C82 73.0457 73.0457 82 62 82C50.9543 82 42 73.0457 42 62V42Z"
        fill={KEF_PALETTE.backwaterBlue}
      />
      <path
        d="M55 53.5L62 61L69.5 50M62 61L71 65.5M62 61L53 66.5"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <circle cx="55" cy="53.5" r="2.8" fill="#FFFFFF" />
      <circle cx="69.5" cy="50" r="2.8" fill="#FFFFFF" />
      <circle cx="62" cy="61" r="3.1" fill="#FFFFFF" />
      <circle cx="71" cy="65.5" r="2.5" fill="#FFFFFF" />
      <circle cx="53" cy="66.5" r="2.4" fill="#FFFFFF" />

      {/* Backwater Waves across base of U tile */}
      <g stroke={waveColor} strokeWidth="1.8" strokeLinecap="round">
        <path d="M42 70.5C45.3 68.7 48.7 68.7 52 70.5C55.3 72.3 58.7 72.3 62 70.5C65.3 68.7 68.7 68.7 72 70.5C75.3 72.3 78.7 72.3 82 70.5" />
        <path d="M42 74.6C45.3 72.8 48.7 72.8 52 74.6C55.3 76.4 58.7 76.4 62 74.6C65.3 72.8 68.7 72.8 72 74.6C75.3 76.4 78.7 76.4 82 74.6" />
        <path d="M42 78.7C45.3 76.9 48.7 76.9 52 78.7C55.3 80.5 58.7 80.5 62 78.7C65.3 76.9 68.7 76.9 72 78.7C75.3 80.5 78.7 80.5 82 78.7" />
      </g>
    </svg>
  )
}

/**
 * Primary Horizontal KEF Logo (Brand Kit 02.1, 02.2, 02.4).
 */
export function KefLogo({
  variant = 'colour',
  compact = false,
}: {
  variant?: KefLogoVariant
  compact?: boolean
}) {
  const wordmarkColor =
    variant === 'reverse' || variant === 'white' ? 'text-[#FFFFFF]' : 'text-[#141414]'

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <KefIconMark
        variant={variant}
        className={compact ? 'h-8 w-8 shrink-0' : 'h-10 w-10 sm:h-11 sm:w-11 shrink-0'}
      />
      <span
        className={`flex flex-col leading-[0.94] tracking-[-0.02em] font-semibold uppercase ${wordmarkColor}`}
      >
        <span className={compact ? 'text-[10px]' : 'text-[12px] sm:text-[13px]'}>Kerala</span>
        <span className={compact ? 'text-[10px]' : 'text-[12px] sm:text-[13px]'}>Education</span>
        <span className={compact ? 'text-[10px]' : 'text-[12px] sm:text-[13px]'}>Fest</span>
      </span>
    </span>
  )
}

export function KefTilePath({ shape, color }: { shape: KefTileShape; color: string }) {
  if (shape === 'leaf') {
    return (
      <path
        d="M50 0C77.6142 0 100 22.3858 100 50C100 77.6142 77.6142 100 50 100H0V50C0 22.3858 22.3858 0 50 0Z"
        fill={color}
      />
    )
  }
  if (shape === 'square') {
    return <rect width="100" height="100" fill={color} />
  }
  return (
    <path
      d="M0 0H100V50C100 77.6142 77.6142 100 50 100C22.3858 100 0 77.6142 0 50V0Z"
      fill={color}
    />
  )
}

/**
 * Single Official 2D Tile (Brand Kit 05.1):
 * Strictly Leaf, Square, or U on a square viewBox, rotated in 90-degree steps only.
 */
export function KefTile({
  shape,
  color,
  rotation = 0,
  className = 'w-full aspect-square',
}: {
  shape: KefTileShape
  color: string
  rotation?: KefTileRotation
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g transform={`rotate(${rotation} 50 50)`}>
        <KefTilePath shape={shape} color={color} />
      </g>
    </svg>
  )
}

/**
 * Approved Cluster Supergraphic (Brand Kit 05.1):
 * Exact 2x2 logo arrangement without internal symbols, 1/20 tile-width gap (tile=100, gap=5).
 * Never rearranged or rotated; meant for crisp 2D edge-cropped supergraphics.
 */
export function KefTileCluster({ className = 'w-full' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 205 205"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Top-left: Paddy Green Leaf */}
      <g transform="translate(0, 0)">
        <KefTilePath shape="leaf" color={KEF_PALETTE.paddyGreen} />
      </g>
      {/* Top-right: Laterite Red Square */}
      <g transform="translate(105, 0)">
        <KefTilePath shape="square" color={KEF_PALETTE.lateriteRed} />
      </g>
      {/* Bottom-left: Turmeric Yellow Square */}
      <g transform="translate(0, 105)">
        <KefTilePath shape="square" color={KEF_PALETTE.turmericYellow} />
      </g>
      {/* Bottom-right: Backwater Blue U */}
      <g transform="translate(105, 105)">
        <KefTilePath shape="u" color={KEF_PALETTE.backwaterBlue} />
      </g>
    </svg>
  )
}

interface FieldCell {
  col: number
  row: number
  shape: KefTileShape
  color: string
  rotation: KefTileRotation
  rotates?: boolean
}

/**
 * Official 4x4 Tile Field matching Brand Kit 01 / 05.1 (~1/3 empty cells, 1/20 gap).
 */
const BRAND_FIELD_CELLS: readonly FieldCell[] = [
  { col: 1, row: 0, shape: 'leaf', color: KEF_PALETTE.backwaterBlue, rotation: 0, rotates: true },
  { col: 2, row: 0, shape: 'leaf', color: KEF_PALETTE.turmericYellow, rotation: 0 },
  { col: 3, row: 0, shape: 'square', color: KEF_PALETTE.paddyGreen, rotation: 0 },
  { col: 3, row: 1, shape: 'leaf', color: KEF_PALETTE.turmericYellow, rotation: 90, rotates: true },
  { col: 0, row: 2, shape: 'leaf', color: KEF_PALETTE.lateriteRed, rotation: 180 },
  { col: 1, row: 2, shape: 'leaf', color: KEF_PALETTE.lateriteRed, rotation: 180, rotates: true },
  { col: 2, row: 2, shape: 'u', color: KEF_PALETTE.turmericYellow, rotation: 0 },
  { col: 1, row: 3, shape: 'u', color: KEF_PALETTE.turmericYellow, rotation: 0, rotates: true },
  { col: 2, row: 3, shape: 'square', color: KEF_PALETTE.backwaterBlue, rotation: 0 },
  { col: 3, row: 3, shape: 'leaf', color: KEF_PALETTE.turmericYellow, rotation: 90 },
]

/**
 * Animated 2D Official Tile Field (Brand Kit 05.1):
 * Keeps square grid + 1/20 tile-width gap (tile=100, gap=5, step=105).
 * Only loose tiles gently rotate in 90-degree increments; respects prefers-reduced-motion.
 */
export function KefTileField({
  animated = false,
  className = 'w-full',
}: {
  animated?: boolean
  className?: string
}) {
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (!animated) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const id = window.setInterval(() => {
      setStep((prev) => (prev + 1) % 4)
    }, 2800)

    return () => window.clearInterval(id)
  }, [animated])

  return (
    <svg
      viewBox="0 0 415 415"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {BRAND_FIELD_CELLS.map((cell, idx) => {
        const extraDeg = animated && cell.rotates ? step * 90 : 0
        const finalDeg = cell.rotation + extraDeg
        return (
          <g key={idx} transform={`translate(${cell.col * 105}, ${cell.row * 105})`}>
            <g
              className="kef-tile-motion"
              style={{
                transform: `rotate(${finalDeg}deg)`,
                transformOrigin: '50px 50px',
              }}
            >
              <KefTilePath shape={cell.shape} color={cell.color} />
            </g>
          </g>
        )
      })}
    </svg>
  )
}

/**
 * Official KEF Four-Tile Sequence in exact logo order (Green, Red, Yellow, Blue)
 * with exact 1/20 tile-width spacing.
 */
export function KefTileSequence({ size = 'sm' }: { size?: 'sm' | 'md' }) {
  const dim = size === 'sm' ? 'h-3.5 w-3.5' : 'h-5 w-5'
  const gap = size === 'sm' ? 'gap-[1px]' : 'gap-[1.5px]'
  return (
    <span className={`inline-flex items-center ${gap}`} aria-hidden="true">
      <KefTile shape="leaf" color={KEF_PALETTE.paddyGreen} className={dim} />
      <KefTile shape="square" color={KEF_PALETTE.lateriteRed} className={dim} />
      <KefTile shape="square" color={KEF_PALETTE.turmericYellow} className={dim} />
      <KefTile shape="u" color={KEF_PALETTE.backwaterBlue} className={dim} />
    </span>
  )
}

/**
 * Official KEF Solid Wayfinding Arrow (Brand Kit 05.2).
 */
export function KefArrow({
  direction = 'right',
  className = 'h-4 w-4',
}: {
  direction?: 'right' | 'down' | 'left' | 'up'
  className?: string
}) {
  const rotationMap = {
    right: '',
    down: 'rotate-90',
    left: 'rotate-180',
    up: '-rotate-90',
  } as const

  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${rotationMap[direction]} shrink-0`}
      aria-hidden="true"
    >
      <path d="M3 10.25H14.6L10.35 6L12.8 3.55L21.25 12L12.8 20.45L10.35 18L14.6 13.75H3V10.25Z" />
    </svg>
  )
}

/**
 * Official KEF Four-Line Horizontal Waves (Brand Kit 05.2).
 * Single-colour quiet divider; line weight ~1/4 of line spacing.
 */
export function KefWaves({ className = 'w-44 h-7 text-[#141414]' }: { className?: string }) {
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
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      ))}
    </svg>
  )
}
