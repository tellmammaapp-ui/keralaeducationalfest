import { useEffect, useState } from 'react'
import { KEF_EVENT_START_ISO } from '../constants/kef'

interface TimeRemaining {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function getTimeRemaining(targetIso: string): TimeRemaining {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now())
  const totalSeconds = Math.floor(diff / 1000)

  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return { days, hours, minutes, seconds }
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0')
}

export function CountdownTimer() {
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    getTimeRemaining(KEF_EVENT_START_ISO)
  )

  useEffect(() => {
    const id = window.setInterval(() => {
      setRemaining(getTimeRemaining(KEF_EVENT_START_ISO))
    }, 1000)

    return () => window.clearInterval(id)
  }, [])

  const units = [
    { label: 'Days', value: padTwo(remaining.days) },
    { label: 'Hours', value: padTwo(remaining.hours) },
    { label: 'Minutes', value: padTwo(remaining.minutes) },
    { label: 'Seconds', value: padTwo(remaining.seconds) },
  ]

  return (
    <div
      role="timer"
      aria-live="off"
      aria-label="Countdown to Kerala Education Fest"
      className="inline-flex w-full sm:w-auto flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-5 rounded-2xl border border-[#141414]/10 bg-[#FFFFFF] px-4 py-3.5 sm:px-5 sm:py-3.5"
    >
      <div className="flex items-center justify-between sm:block shrink-0">
        <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.12em] leading-[1.45] text-[#03943D]">
          <span className="block">Kerala Education Fest</span>
          <span className="block text-[#141414]">Begins In</span>
        </p>
      </div>

      <span
        className="hidden sm:block h-9 w-px bg-[#141414]/12 shrink-0"
        aria-hidden="true"
      />

      <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="flex min-w-[58px] sm:min-w-[66px] flex-col items-center justify-center rounded-xl bg-[#F5F4F0] px-2.5 py-2.5"
          >
            <span className="text-[22px] sm:text-[26px] font-light leading-none tracking-[-0.02em] tabular-nums text-[#141414]">
              {unit.value}
            </span>
            <span className="mt-1.5 text-[9px] font-medium uppercase tracking-[0.1em] text-[#383838]">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
