import type { CSSProperties, ReactNode } from 'react'
import { ArrowUpRight, Download, Smartphone } from 'lucide-react'
import CopyUpiButton from '@/components/workshop/copy-upi-button'
import RegistrationQr from '@/components/workshop/registration-qr'
import {
  REGISTRATION_FORM_URL,
  WHATSAPP_CONFIRM_URL,
  desk,
  upi,
  workshop,
} from '@/lib/workshop'

/** WhatsApp button colour: the poster's #1F8F4E darkened to clear 4.5:1 with white text. */
const WHATSAPP_GREEN = '#1A7A43'

const primaryButton =
  'inline-flex w-full items-center justify-center gap-2 rounded-full px-5 text-sm font-bold text-center transition-transform duration-200 hover:-translate-y-0.5'

/**
 * 4.6 Register and pay — three numbered steps. A phone cannot scan a QR code
 * shown on its own screen, so phones (< 768 px) get buttons and desktops get
 * QR codes. The site never collects personal or payment details: every step
 * links out to the form, a UPI app or WhatsApp.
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

        <ol className="mt-8 grid md:grid-cols-3 gap-5">
          <Step number={1} title="Fill in the form">
            <p>One form per person. For a group, each person fills in their own form.</p>
            <a
              href={REGISTRATION_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-track="open_form"
              className={`${primaryButton} mt-5`}
              style={{ minHeight: 48, background: 'var(--color-plum)', color: 'var(--color-ivory)' }}
            >
              Open registration form
              <ArrowUpRight size={16} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <div className="hidden md:flex flex-col items-center mt-5">
              <QrFrame>
                <RegistrationQr value={REGISTRATION_FORM_URL} label="QR code for the registration form" />
              </QrFrame>
              <p className="mt-2 text-xs" style={{ color: 'rgba(0,0,0,0.65)' }}>
                Or scan with your phone
              </p>
            </div>
          </Step>

          <Step number={2} title="Pay by UPI">
            <p>
              ₹1,100 per person, or ₹1,000 each for 3 or more. One payment for a group is fine.
              Your app will show <strong style={{ color: 'var(--color-plum)' }}>{upi.payee}</strong>.
            </p>

            {/* Phones: open the UPI app directly, or save the QR to scan from the gallery. */}
            <div className="md:hidden mt-5 space-y-3">
              <a
                href={upi.link}
                data-track="pay_upi"
                className={primaryButton}
                style={{ minHeight: 48, background: 'var(--color-plum)', color: 'var(--color-ivory)' }}
              >
                <Smartphone size={16} aria-hidden="true" />
                Pay with a UPI app
              </a>
              <a
                href={upi.qrPng}
                download="SixJars_UPI_Payment_QR.png"
                data-track="save_qr"
                className={primaryButton}
                style={{ minHeight: 48, border: '1.5px solid var(--color-plum)', color: 'var(--color-plum)' }}
              >
                <Download size={16} aria-hidden="true" />
                Save QR code
              </a>
              <p className="text-xs leading-relaxed" style={{ color: 'rgba(0,0,0,0.65)' }}>
                Or save the QR, open GPay, PhonePe or Paytm, and scan it from your gallery.
              </p>
            </div>

            {/* Desktops: the merchant QR, to scan with a phone. */}
            <div className="hidden md:flex flex-col items-center mt-5">
              <QrFrame>
                {/* eslint-disable-next-line @next/next/no-img-element -- static SVG, no optimisation needed */}
                <img
                  src={upi.qrSvg}
                  width={220}
                  height={220}
                  loading="lazy"
                  alt="UPI payment QR code for Six Jars Global"
                />
              </QrFrame>
              <p className="mt-2 text-xs" style={{ color: 'rgba(0,0,0,0.65)' }}>
                Scan with any UPI app
              </p>
            </div>

            <div
              className="mt-4 flex items-center gap-2 rounded-lg p-2 pl-3"
              style={{ background: '#F9F4E8', border: '1px solid var(--color-line)' }}
            >
              <span className="sr-only">UPI ID: </span>
              <code id="upi-id" className="flex-1 min-w-0 text-xs leading-snug break-all" style={{ color: '#000000' }}>
                {upi.id}
              </code>
              <CopyUpiButton value={upi.id} targetId="upi-id" />
            </div>
          </Step>

          <Step number={3} title="Send the screenshot">
            <p>
              Send a screenshot of your payment on WhatsApp to{' '}
              <strong style={{ color: 'var(--color-plum)' }}>{desk.phone}</strong>. Your seat is
              confirmed when we reply. Your GST invoice follows.
            </p>
            <a
              href={WHATSAPP_CONFIRM_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-track="whatsapp_confirm"
              className={`${primaryButton} mt-5`}
              style={{ minHeight: 48, background: WHATSAPP_GREEN, color: '#FFFFFF' }}
            >
              Send screenshot on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Step>
        </ol>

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

function Step({ number, title, children }: { number: number; title: string; children: ReactNode }) {
  return (
    <li className="art-panel flex flex-col rounded-2xl p-6" style={{ color: 'rgba(0,0,0,0.75)' }}>
      <h3 className="flex items-center gap-3 font-sans text-lg font-bold" style={{ color: 'var(--color-plum)' }}>
        <span
          aria-hidden="true"
          className="art-button inline-flex w-8 h-8 shrink-0 items-center justify-center rounded-full text-sm font-bold"
        >
          {number}
        </span>
        <span>
          <span className="sr-only">Step {number}: </span>
          {title}
        </span>
      </h3>
      <div className="mt-3 text-sm leading-relaxed flex-1 flex flex-col">{children}</div>
    </li>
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
