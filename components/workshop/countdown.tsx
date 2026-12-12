'use client'

import { useEffect, useState } from 'react'

type Parts = { days: number; hours: number; minutes: number }

function partsUntil(target: number, now: number): Parts | null {
  const ms = target - now
  if (ms <= 0) return null
  const minutes = Math.floor(ms / 60000)
  return { days: Math.floor(minutes / 1440), hours: Math.floor((minutes % 1440) / 60), minutes: minutes % 60 }
}

/**
 * Live countdown to the registration deadline. The server renders nothing
 * time-dependent (the deadline is already in the copy beside it), so there is
 * no hydration mismatch; the numbers appear once the page is interactive and
 * update every minute. Screen readers get one stable sentence, not ticks.
 */
export default function Countdown({ until, tone = 'light' }: { until: string; tone?: 'light' | 'dark' }) {
  const target = Date.parse(until)
  const [parts, setParts] = useState<Parts | null | undefined>(undefined)

  useEffect(() => {
    const tick = () => setParts(partsUntil(target, Date.now()))
    tick()
    const id = window.setInterval(tick, 30_000)
    return () => window.clearInterval(id)
  }, [target])

  if (!parts) return null

  const dark = tone === 'dark'
  const units: [number, string][] = [
    [parts.days, parts.days === 1 ? 'day' : 'days'],
    [parts.hours, parts.hours === 1 ? 'hour' : 'hours'],
    [parts.minutes, 'min'],
  ]

  return (
    <div className="countdown-in">
      <p className="sr-only">
        Registration closes in {parts.days} days and {parts.hours} hours.
      </p>
      <div aria-hidden="true" className="flex items-end gap-2">
        {units.map(([n, label]) => (
          <span
            key={label}
            className="flex flex-col items-center justify-center rounded-xl px-2.5 py-1.5 min-w-[3.75rem]"
            style={{
              background: dark ? 'rgba(255,255,255,0.1)' : '#FFFFFF',
              border: `1px solid ${dark ? 'rgba(239,184,60,0.45)' : 'var(--art-line)'}`,
            }}
          >
            <span
              className="text-2xl font-extrabold tabular-nums leading-none"
              style={{ color: dark ? 'var(--color-gold)' : 'var(--color-plum)' }}
            >
              {String(n).padStart(2, '0')}
            </span>
            <span
              className="mt-1 text-[10px] font-bold tracking-[0.12em] uppercase"
              style={{ color: dark ? 'rgba(255,255,255,0.78)' : 'var(--art-gold-text)' }}
            >
              {label}
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}
