import { useEffect, useState } from 'react'
import { KEF_PALETTE } from '../constants/kef'
import {
  KefTilePath,
  type KefTileRotation,
  type KefTileShape,
} from './KefBrandMarks'

interface TileCell {
  column: number
  row: number
  rotation: KefTileRotation
}

interface Formation {
  label: string
  cells: readonly TileCell[]
}

type GridPoint = readonly [column: number, row: number]

const TILE_SHAPES: readonly KefTileShape[] = Array.from({ length: 32 }, (_, index) =>
  index < 2 || index % 7 === 0 ? 'u' : index % 3 === 0 ? 'leaf' : 'square',
)
const TILE_ROTATIONS: readonly KefTileRotation[] = [0, 90, 180, 270]
const TILE_COLORS = [
  KEF_PALETTE.paddyGreen,
  KEF_PALETTE.lateriteRed,
  KEF_PALETTE.turmericYellow,
  KEF_PALETTE.backwaterBlue,
] as const
const GRID_COLUMNS = 8
const GRID_ROWS = 6
const TILE_SIZE = 45
const GRID_STEP = 48
const VIEWBOX_WIDTH = 500
const VIEWBOX_HEIGHT = 330
const ORIGIN_X = (VIEWBOX_WIDTH - (GRID_COLUMNS - 1) * GRID_STEP - TILE_SIZE) / 2
const ORIGIN_Y = (VIEWBOX_HEIGHT - (GRID_ROWS - 1) * GRID_STEP - TILE_SIZE) / 2
const CYCLE_INTERVAL_MS = 3000
const TILE_STAGGER_MS = 18

function createFormation(label: string, points: readonly GridPoint[]): Formation {
  return {
    label,
    cells: points.map(([column, row], index) => ({
      column,
      row,
      rotation: TILE_ROTATIONS[(index + column * 2 + row) % TILE_ROTATIONS.length],
    })),
  }
}

const FORMATIONS: readonly Formation[] = [
  createFormation(
    'Education',
    [
      [1, 0], [2, 0], [0, 1], [3, 1], [0, 2], [3, 2], [1, 3], [2, 3],
      [5, 0], [6, 0], [4, 1], [7, 1], [4, 2], [7, 2], [5, 3], [6, 3],
    ],
  ),
  createFormation('Skills', [
    [3, 0], [4, 0],
    [2, 1], [3, 1], [4, 1], [5, 1],
    [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [6, 2],
    [3, 3], [4, 3], [3, 4], [4, 4], [3, 5], [4, 5],
  ]),
  createFormation('Careers', [
    [3, 0], [4, 0],
    [2, 1], [3, 1], [4, 1], [5, 1],
    [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [6, 2],
    [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3],
    [1, 4], [2, 4], [3, 4], [4, 4], [5, 4], [6, 4],
  ]),
  createFormation('Entrepreneurship', [
    [0, 5], [1, 5], [2, 5], [3, 5], [4, 5], [5, 5], [6, 5], [7, 5],
    [1, 3], [1, 4],
    [2, 4],
    [3, 2], [3, 3], [3, 4],
    [4, 3],
    [5, 1], [5, 2], [5, 3], [5, 4],
    [6, 2],
    [7, 0], [7, 1], [7, 2], [7, 3], [7, 4],
  ]),
  createFormation('Technology & Innovation', [
    [2, 0], [3, 0], [4, 0], [5, 0],
    [2, 1], [3, 1], [4, 1], [5, 1],
    [0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [6, 2], [7, 2],
    [0, 3], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3], [7, 3],
    [2, 4], [3, 4], [4, 4], [5, 4],
    [2, 5], [3, 5], [4, 5], [5, 5],
  ]),
  createFormation('The Future', [
    [3, 0], [4, 0],
    [2, 1], [3, 1], [4, 1], [5, 1],
    [0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [6, 2], [7, 2],
    [0, 3], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3], [7, 3],
    [1, 4], [2, 4], [3, 4], [4, 4], [5, 4], [6, 4],
    [2, 5], [3, 5], [4, 5], [5, 5],
  ]),
]

function getStartingPosition(index: number) {
  return {
    x: ORIGIN_X + ((index * 3) % GRID_COLUMNS) * GRID_STEP,
    y: ORIGIN_Y + (Math.floor(index / GRID_COLUMNS) % GRID_ROWS) * GRID_STEP,
  }
}

export function FutureTakesShape() {
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [formationIndex, setFormationIndex] = useState(() => (reducedMotion ? 0 : -1))

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncPreference = () => {
      setReducedMotion(preference.matches)
      setFormationIndex(preference.matches ? 0 : -1)
    }
    preference.addEventListener('change', syncPreference)
    return () => preference.removeEventListener('change', syncPreference)
  }, [])

  useEffect(() => {
    if (reducedMotion) return

    const startFrame = window.requestAnimationFrame(() => {
      setFormationIndex((current) => (current < 0 ? 0 : current))
    })
    const intervalId = window.setInterval(() => {
      setFormationIndex((current) => (Math.max(current, 0) + 1) % FORMATIONS.length)
    }, CYCLE_INTERVAL_MS)

    return () => {
      window.cancelAnimationFrame(startFrame)
      window.clearInterval(intervalId)
    }
  }, [reducedMotion])

  const formation = FORMATIONS[Math.max(formationIndex, 0)]

  return (
    <figure className="m-0 w-full">
      <svg
        viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
        xmlns="http://www.w3.org/2000/svg"
        className="block h-auto w-full"
        role="img"
        aria-label={`${formation.label} formation made from KEF tiles`}
      >
        {Array.from({ length: 32 }, (_, index) => {
          const cell = formation.cells[index]
          const start = getStartingPosition(index)
          const x = cell ? ORIGIN_X + cell.column * GRID_STEP : start.x
          const y = cell ? ORIGIN_Y + cell.row * GRID_STEP : start.y
          const shape = TILE_SHAPES[index]
          const rotation = cell?.rotation ?? 0
          const color = TILE_COLORS[Math.floor(index / 8) % TILE_COLORS.length]
          const opacity = cell && formationIndex >= 0 ? 1 : 0
          const scale = formationIndex < 0 ? 0.82 : 0.97 + (formationIndex % 2) * 0.03

          return (
            <svg
              key={index}
              x={formationIndex < 0 ? start.x : x}
              y={formationIndex < 0 ? start.y : y}
              width={TILE_SIZE}
              height={TILE_SIZE}
              viewBox="0 0 100 100"
              className="kef-future-tile-position"
              style={{
                opacity,
                transitionDelay: `${index * TILE_STAGGER_MS}ms`,
              }}
            >
              <g
                className="kef-future-tile-shape"
                style={{
                  transform: `rotate(${rotation}deg) scale(${scale})`,
                  transitionDelay: `${index * TILE_STAGGER_MS}ms`,
                }}
              >
                <KefTilePath shape={shape} color={color} />
              </g>
            </svg>
          )
        })}
      </svg>
      <figcaption className="mt-1 min-h-4 text-center font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-[#383838] sm:text-[11px]">
        <span key={formation.label} className="kef-future-label">
          {formation.label}
        </span>
      </figcaption>
    </figure>
  )
}
