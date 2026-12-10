import Link from 'next/link'
import { Minus, Plus } from 'lucide-react'
import { faq } from '@/lib/workshop'

/**
 * 4.7 Frequently asked questions as native accordions. A shared `name`
 * makes them exclusive (one open at a time) in current browsers, with no
 * JavaScript; older browsers simply allow several open. The first is open.
 */
export default function WorkshopFaq() {
  return (
    <section aria-labelledby="faq-heading" className="py-10 lg:py-12" style={{ background: 'var(--art-paper)' }}>
      <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
        <p className="text-xs font-bold tracking-[0.18em] uppercase" style={{ color: 'var(--art-gold-text)' }}>
          Questions
        </p>
        <h2
          id="faq-heading"
          className="mt-2 font-semibold leading-tight"
          style={{ color: 'var(--color-plum)', fontSize: 'clamp(2rem, 4vw, 2.75rem)' }}
        >
          Frequently asked questions
        </h2>

        <div className="workshop-faq mt-6" style={{ borderTop: '1px solid var(--color-line)' }}>
          {faq.map((item, i) => (
            <details
              key={item.q}
              name="workshop-faq"
              open={i === 0}
              style={{ borderBottom: '1px solid var(--color-line)' }}
            >
              <summary
                className="flex items-center justify-between gap-4 py-4 text-base font-bold cursor-pointer"
                style={{ color: 'var(--color-plum)' }}
              >
                {item.q}
                <Plus size={18} aria-hidden="true" className="faq-icon-closed shrink-0" />
                <Minus size={18} aria-hidden="true" className="faq-icon-open shrink-0" />
              </summary>
              <p className="pb-5 pr-8 text-base leading-relaxed" style={{ color: 'rgba(0,0,0,0.75)' }}>
                {item.a}
              </p>
            </details>
          ))}
        </div>

        <p className="mt-5 text-sm" style={{ color: 'rgba(0,0,0,0.7)' }}>
          Read our{' '}
          <Link href="/legal/refunds" className="font-semibold underline underline-offset-2" style={{ color: 'var(--color-wine)' }}>
            Return, Refund and Cancellation Policy
          </Link>{' '}
          and{' '}
          <Link href="/legal/privacy" className="font-semibold underline underline-offset-2" style={{ color: 'var(--color-wine)' }}>
            Privacy Notice
          </Link>
          .
        </p>
      </div>
    </section>
  )
}
