'use client'

import { useEffect, useState } from 'react'

/**
 * 4.9 Phone-only Register bar, pinned to the bottom of the screen. It slides
 * away while the Register section (#register) is on screen, where it would
 * only repeat what is already there. Rendered only while registration is
 * open. `data-sticky-cta` on <html> reserves room at the foot of the page
 * and lifts the scroll jar clear of it (globals.css).
 */
export default function StickyRegisterBar({ summary }: { summary: string }) {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-sticky-cta', '')
    const target = document.getElementById('register')
    const observer = target
      ? new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting))
      : undefined
    if (target) observer?.observe(target)
    return () => {
      root.removeAttribute('data-sticky-cta')
      observer?.disconnect()
    }
  }, [])

  return (
    <div
      inert={hidden}
      aria-hidden={hidden || undefined}
      className={`sticky-cta md:hidden fixed inset-x-0 bottom-0 z-30 transition-transform duration-300 ${
        hidden ? 'translate-y-full' : 'translate-y-0'
      }`}
      style={{
        background: '#FFFFFF',
        borderTop: '1px solid var(--color-line)',
        boxShadow: '0 -10px 30px -18px rgba(58,13,39,0.45)',
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
      }}
    >
      <div className="flex items-center justify-between gap-4 px-5 py-2.5">
        <p className="text-sm font-bold" style={{ color: 'var(--color-plum)' }}>
          {summary}
        </p>
        <a
          href="#register"
          className="inline-flex items-center justify-center px-7 rounded-full text-sm font-bold"
          style={{ minHeight: 44, background: 'var(--color-gold)', color: '#000000' }}
        >
          Register
        </a>
      </div>
    </div>
  )
}
