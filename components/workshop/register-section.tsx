import type { CSSProperties, ReactNode } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import RegistrationQr from '@/components/workshop/registration-qr'
import { REGISTRATION_FORM_URL, REGISTRATION_URL, desk, included, workshop } from '@/lib/workshop'

/**
 * 4.6 Register: one card with the Register button (the external registration
 * site, which takes the form and the payment) and, on desktops, the client's
 * registration QR to scan with a phone. A phone cannot scan a QR code shown
 * on its own screen, so phones (< 768 px) get the button only.
 */
export default function RegisterSection() {
  return (
    <section
      id="register"
      aria-labelledby="register-heading"
      className="art-cream py-12 lg:py-16"
      style={{ '--glow-x': '15%' } as CSSProperties}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <p className="text-xs font-bold tracking-[0.18em] uppercase" style={{ color: 'var(--art-gold-text)' }}>
          Only {workshop.seats}
        </p>
        <h2
          id="register-heading"
          className="mt-2 font-semibold leading-tight"
          style={{ color: 'var(--color-plum)', fontSize: 'clamp(2rem, 4vw, 2.75rem)' }}
        >
          Save your seat by {workshop.registerBy}
        </h2>
        <p
          className="mt-2 italic leading-snug"
          style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-wine)', fontSize: 'clamp(1.2rem, 2vw, 1.4rem)' }}
        >
          Registering a team? Groups of 3 or more pay ₹1,000 each.
        </p>

        <div
          className="art-panel mt-8 max-w-4xl rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center gap-8"
          style={{ color: 'rgba(0,0,0,0.75)' }}
        >
          <div className="flex-1">
            <h3 className="font-sans text-lg font-bold" style={{ color: 'var(--color-plum)' }}>
              Register online
            </h3>
            <p className="mt-3 text-sm leading-relaxed">
              ₹1,100 per person, or ₹1,000 each for 3 or more. Register and pay in one
              go, for yourself or for your whole group.
            </p>
            <p className="mt-4 text-[11px] font-bold tracking-[0.16em] uppercase" style={{ color: 'var(--art-gold-text)' }}>
              Your fee includes
            </p>
            <ul className="mt-2 grid sm:grid-cols-2 gap-x-5 gap-y-1.5 text-sm">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check size={16} strokeWidth={3} aria-hidden="true" className="mt-0.5 shrink-0" style={{ color: 'var(--art-maroon-2)' }} />
                  {item}
                </li>
              ))}
            </ul>
            <a
              href={REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-track="open_form"
              className="art-button mt-5 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-8 text-base font-bold transition-transform duration-200 hover:-translate-y-0.5"
              style={{ minHeight: 52 }}
            >
              Register
              <ArrowUpRight size={17} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <p className="mt-4 text-sm leading-relaxed">
              Questions? Call or WhatsApp{' '}
              <a
                href={desk.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline underline-offset-2"
                style={{ color: 'var(--color-wine)' }}
              >
                {desk.phone}
                <span className="sr-only"> (opens WhatsApp in a new tab)</span>
              </a>
              .
            </p>
          </div>
          <div className="hidden md:flex flex-col items-center shrink-0">
            <QrFrame>
              <RegistrationQr value={REGISTRATION_FORM_URL} label="QR code for the registration form" />
            </QrFrame>
            <p className="mt-2 text-xs" style={{ color: 'rgba(0,0,0,0.65)' }}>
              Or scan with your phone
            </p>
          </div>
        </div>

        <p className="mt-6 text-sm" style={{ color: 'rgba(0,0,0,0.72)' }}>
          {workshop.deadlines}
        </p>
      </div>
    </section>
  )
}

/** Shown in place of the Register section once registrations close. */
export function RegistrationsClosed() {
  return (
    <section
      id="register"
      aria-labelledby="register-heading"
      className="art-cream py-10 lg:py-12"
      style={{ '--glow-x': '15%' } as CSSProperties}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <h2
          id="register-heading"
          className="font-semibold leading-tight"
          style={{ color: 'var(--color-plum)', fontSize: 'clamp(1.75rem, 3.5vw, 2.25rem)' }}
        >
          Registrations closed
        </h2>
        <ClosedNotice className="mt-3 text-base sm:text-lg" />
      </div>
    </section>
  )
}

/** "Registrations closed on 15 January. Questions or cancellations? WhatsApp +91 90712 42400." */
export function ClosedNotice({ className = '' }: { className?: string }) {
  return (
    <p className={`leading-relaxed ${className}`} style={{ color: 'rgba(0,0,0,0.75)' }}>
      {workshop.closedNotice}{' '}
      <a
        href={desk.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold underline underline-offset-2"
        style={{ color: 'var(--color-wine)' }}
      >
        {desk.phone}
        <span className="sr-only"> (opens WhatsApp in a new tab)</span>
      </a>
      .
    </p>
  )
}

function QrFrame({ children }: { children: ReactNode }) {
  return (
    <div
      className="rounded-xl p-2"
      style={{ background: '#FFFFFF', border: '1px solid var(--color-line)' }}
    >
      {children}
    </div>
  )
}
