import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { WORKSHOP_PATH, workshop, workshopState } from '@/lib/workshop'

/**
 * B. Homepage event card (between the hero and "CARE in every step") and
 * C. "Upcoming workshop" card on the AI Academy page (above "Choose your
 * learning pathway"). The whole card is one link. From 16 Jan 2027 it says
 * registrations are closed; from 14 Feb 2027 it is gone.
 */
export default function WorkshopPromoCard({ placement }: { placement: 'home' | 'academy' }) {
  const state = workshopState()
  if (state === 'over') return null
  const open = state === 'open'

  const kicker = !open
    ? 'Registrations closed'
    : placement === 'home'
      ? 'AI Academy · Upcoming workshop'
      : 'Upcoming workshop · Register by 15 Jan'

  return (
    <section
      aria-label="Upcoming workshop"
      className={placement === 'home' ? 'py-6 lg:py-8' : 'pb-8 lg:pb-10'}
      style={{ background: placement === 'home' ? 'var(--color-parchment)' : 'var(--color-ivory)' }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <Link
          href={WORKSHOP_PATH}
          className="workshop-card group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 rounded-2xl p-4 sm:p-5 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5"
          style={{
            background: 'var(--art-paper)',
            border: '1px solid var(--art-line)',
            borderLeft: '5px solid var(--art-gold)',
            boxShadow: '0 14px 40px -28px rgba(58,13,39,0.45)',
          }}
        >
          <span
            className="relative block shrink-0 w-full h-44 sm:w-44 sm:h-28 rounded-xl overflow-hidden"
            style={{ background: 'var(--art-cream)' }}
          >
            <Image
              src={workshop.heroImage.src}
              alt=""
              fill
              sizes="(max-width: 640px) 90vw, 176px"
              className="object-cover object-center"
            />
          </span>

          <span className="flex-1 min-w-0">
            <span
              className="block text-[11px] font-bold tracking-[0.16em] uppercase"
              style={{ color: 'var(--art-gold-text)' }}
            >
              {kicker}
            </span>
            <span
              className="block mt-1 font-semibold leading-tight"
              style={{
                color: 'var(--color-plum)',
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.4rem, 2.6vw, 1.75rem)',
              }}
            >
              {workshop.title}
            </span>
            <span className="block mt-1.5 text-sm leading-relaxed" style={{ color: 'rgba(0,0,0,0.68)' }}>
              {placement === 'home' ? (
                <>
                  <span className="sm:hidden">
                    {workshop.dateShort} · Bengaluru · {workshop.feeShort}
                  </span>
                  <span className="hidden sm:inline">
                    {workshop.dateShort} · {workshop.time} · {workshop.venue} · {workshop.fee}
                  </span>
                </>
              ) : (
                <>
                  One-day hands-on workshop · {workshop.dateShort} · {workshop.venue} ·{' '}
                  {workshop.feeShort}
                </>
              )}
            </span>
          </span>

          <span
            className="art-button shrink-0 inline-flex items-center justify-center gap-2 rounded-full px-6 text-sm font-bold w-full sm:w-auto"
            style={{ minHeight: 48 }}
          >
            {open ? 'See details and register' : 'See workshop details'}
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </span>
        </Link>
      </div>
    </section>
  )
}
