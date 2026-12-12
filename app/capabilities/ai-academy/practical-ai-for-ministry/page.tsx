import type { CSSProperties, ReactNode } from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowDown,
  ArrowRight,
  Award,
  CalendarDays,
  Check,
  Clock,
  Hand,
  IndianRupee,
  Laptop,
  MapPin,
  Users,
  type LucideIcon,
} from 'lucide-react'
import JsonLd from '@/components/json-ld'
import { Breadcrumbs } from '@/components/page-header'
import Countdown from '@/components/workshop/countdown'
import RegisterSection, { ClosedNotice, RegistrationsClosed } from '@/components/workshop/register-section'
import StickyRegisterBar from '@/components/workshop/sticky-register-bar'
import WorkshopFaq from '@/components/workshop/workshop-faq'
import WorkshopTracking from '@/components/workshop/workshop-tracking'
import { pageMetadata } from '@/lib/seo'
import {
  WORKSHOP_PATH,
  audience,
  bringNote,
  eventSchema,
  faculty,
  REGISTRATION_CLOSES_AT,
  REGISTRATION_URL,
  dayStats,
  doubts,
  outcomes,
  outcomesHeading,
  painPoints,
  scheduleByPart,
  workshop,
  workshopState,
  type ScheduleItem,
} from '@/lib/workshop'

/*
 * Practical AI for Ministry and Institutional Work — the event page
 * (developer brief v1.0, 8 Dec 2026). A static folder under /capabilities, so
 * /capabilities/ai-academy itself is still served by [slug].
 *
 * The page has three states by date (lib/workshop.ts): open, then
 * registrations closed from 16 Jan 2027, then event over from 14 Feb 2027.
 * It is regenerated hourly (revalidate in app/layout.tsx), so the state flips
 * without a redeploy.
 *
 * The look follows the v30 social artwork: cream sections with a gold glow,
 * maroon bands with a gold edge, gold-ringed icons and the artwork's own
 * photographs and illustrations (the .art-* classes in app/globals.css).
 */

const socialTitle = 'Practical AI for Ministry and Institutional Work · 13 Feb 2027, Bengaluru'
const base = pageMetadata({
  title: 'Practical AI for Ministry and Institutional Work, 13 Feb 2027, Bengaluru',
  description:
    'One-day hands-on AI workshop for priests, religious sisters and brothers, and lay ministry leaders. Sat 13 Feb 2027, Bengaluru. ₹1,100. Register by 15 Jan.',
  path: WORKSHOP_PATH,
  image: workshop.ogImage,
})

export const metadata: Metadata = {
  ...base,
  openGraph: { ...base.openGraph, title: socialTitle },
  twitter: { ...base.twitter, title: socialTitle },
}

const kicker = 'text-xs font-bold tracking-[0.18em] uppercase'
const goldText = { color: 'var(--art-gold-text)' }
const sectionHeading = 'mt-2 font-semibold leading-tight'
const sectionHeadingStyle = { color: 'var(--color-plum)', fontSize: 'clamp(2rem, 4vw, 2.75rem)' }
const cardStyle = {
  background: '#FFFFFF',
  border: '1px solid var(--art-line)',
  boxShadow: '0 16px 34px -30px rgba(78,13,35,0.5)',
}

const heroChips: { icon: LucideIcon; text: string }[] = [
  { icon: Laptop, text: 'No technical background needed' },
  { icon: Award, text: 'Certificate included' },
  { icon: Users, text: 'Group rate for 3 or more' },
]

export default function PracticalAiWorkshopPage() {
  const state = workshopState()

  return (
    <>
      <JsonLd data={eventSchema(state)} />
      <WorkshopTracking />

      {/* ── 4.1 Hero ─────────────────────────────────────────────────── */}
      <header className="art-cream overflow-hidden pt-6 pb-12 lg:pt-7 lg:pb-16">
        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Breadcrumbs
            tone="light"
            items={[
              { label: 'Services', href: '/capabilities' },
              { label: 'AI & Future Skills Academy', href: '/capabilities/ai-academy' },
              { label: 'Practical AI for Ministry', href: WORKSHOP_PATH },
            ]}
          />

          <div className="grid lg:grid-cols-2 gap-x-12 xl:gap-x-16 gap-y-8 items-center">
            <div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span
                  className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-bold tracking-[0.16em] uppercase"
                  style={{ background: 'var(--art-maroon)', color: '#FFFFFF' }}
                >
                  <Hand size={14} aria-hidden="true" style={{ color: 'var(--color-gold)' }} />
                  One-day hands-on workshop
                </span>
                <span className={kicker} style={goldText}>
                  AI Academy
                </span>
              </div>
              <h1 className="mt-5 font-semibold leading-[1.02]" style={{ color: 'var(--color-plum)' }}>
                <span className="block" style={{ fontSize: 'clamp(3rem, 6.5vw, 4.75rem)' }}>
                  Practical AI
                </span>
                <span
                  className="block mt-1 font-medium leading-tight"
                  style={{ color: 'var(--color-wine)', fontSize: 'clamp(1.6rem, 3.2vw, 2.25rem)' }}
                >
                  for Ministry and Institutional Work
                </span>
              </h1>
              <p className="mt-4 text-base sm:text-lg" style={{ color: 'rgba(0,0,0,0.75)' }}>
                {workshop.audienceLine}
              </p>
              <p
                className="mt-2 italic leading-snug text-pretty"
                style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-wine)', fontSize: 'clamp(1.2rem, 2vw, 1.4rem)' }}
              >
                {workshop.tagline}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {heroChips.map(({ icon: Icon, text }) => (
                  <li
                    key={text}
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs sm:text-sm font-semibold"
                    style={{ background: '#FFFFFF', border: '1px solid var(--art-line)', color: 'var(--color-plum)' }}
                  >
                    <Icon size={15} aria-hidden="true" style={{ color: 'var(--art-gold-text)' }} />
                    {text}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2">
              <Image
                src={workshop.heroImage.src}
                alt={workshop.heroImage.alt}
                width={workshop.heroImage.width}
                height={workshop.heroImage.height}
                priority
                sizes="(max-width: 1024px) 100vw, 600px"
                className="w-full h-auto rounded-2xl shadow-[0_24px_48px_-28px_rgba(78,13,35,0.55)] ring-1 ring-[rgba(217,164,58,0.35)]"
              />
            </div>

            <div>
              {state === 'over' ? (
                <p className="text-lg font-semibold" style={{ color: 'var(--color-wine)' }}>
                  {workshop.heldLine}
                </p>
              ) : (
                <>
                  <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
                    <Fact icon={CalendarDays} label="Date">
                      {workshop.date}
                    </Fact>
                    <Fact icon={Clock} label="Time" note={workshop.doorsOpen}>
                      {workshop.time}
                    </Fact>
                    <Fact icon={MapPin} label="Venue">
                      {workshop.venue}
                    </Fact>
                    <Fact icon={IndianRupee} label="Fee" note={workshop.groupFee}>
                      {workshop.fee}
                    </Fact>
                  </dl>

                  {state === 'open' ? (
                    <div className="art-panel mt-7 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                      <div>
                        <p className="text-[11px] font-bold tracking-[0.16em] uppercase" style={goldText}>
                          Register by
                        </p>
                        <p
                          className="mt-1 font-extrabold uppercase leading-none tracking-tight"
                          style={{ color: 'var(--color-plum)', fontSize: 'clamp(1.9rem, 3.6vw, 2.4rem)' }}
                        >
                          {workshop.registerBy}
                        </p>
                        <p className="mt-1.5 text-sm font-semibold" style={{ color: 'rgba(0,0,0,0.72)' }}>
                          {workshop.seats}
                        </p>
                        <div className="mt-3">
                          <Countdown until={REGISTRATION_CLOSES_AT} />
                        </div>
                      </div>
                      <a
                        href={REGISTRATION_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-track="open_form"
                        className="art-button group shrink-0 inline-flex items-center justify-center gap-2 px-7 rounded-full text-base font-bold transition-transform duration-200 hover:-translate-y-0.5"
                        style={{ minHeight: 52 }}
                      >
                        Register now
                        <span className="sr-only"> (opens in a new tab)</span>
                        <ArrowRight
                          size={17}
                          aria-hidden="true"
                          className="transition-transform duration-200 group-hover:translate-x-1"
                        />
                      </a>
                    </div>
                  ) : (
                    <ClosedNotice className="mt-7 text-base" />
                  )}
                  <a
                    href="#day"
                    className="group mt-5 inline-flex items-center gap-2 text-sm font-bold underline-offset-4 hover:underline"
                    style={{ color: 'var(--color-wine)' }}
                  >
                    See the day, hour by hour
                    <ArrowDown size={15} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-y-0.5" />
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ── The day in numbers ───────────────────────────────────────── */}
      <section aria-label="The day in numbers" className="stats-band on-dark">
        <ul className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-8 lg:py-10 grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6">
          {dayStats().map((s) => (
            <li key={s.label} className="reveal text-center lg:border-l lg:first:border-l-0" style={{ borderColor: 'rgba(239,184,60,0.3)' }}>
              <span
                className="block font-semibold leading-none"
                style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.75rem, 5vw, 3.75rem)', color: 'var(--color-gold)' }}
              >
                {s.value}
              </span>
              <span className="mt-2 block text-sm font-semibold" style={{ color: 'rgba(255,255,255,0.86)' }}>
                {s.label}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Sound familiar? ──────────────────────────────────────────── */}
      <section
        aria-labelledby="familiar-heading"
        className="art-cream py-12 lg:py-16"
        style={{ '--glow-x': '85%' } as CSSProperties}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <p className={kicker} style={goldText}>
            Sound familiar?
          </p>
          <h2 id="familiar-heading" className={`${sectionHeading} text-balance`} style={sectionHeadingStyle}>
            The week fills up. Ministry waits.
          </h2>
          <p className="mt-3 max-w-2xl text-base sm:text-lg leading-relaxed" style={{ color: 'rgba(0,0,0,0.72)' }}>
            Each of these has its own session on 13 February. You practise it on your own laptop and
            take the method home.
          </p>

          <ul className="mt-8 grid md:grid-cols-2 gap-5">
            {painPoints.map((p) => (
              <li key={p.at} className="reveal familiar-card flex flex-col rounded-2xl overflow-hidden" style={cardStyle}>
                <p
                  className="px-6 pt-5 pb-4 italic leading-snug"
                  style={{ fontFamily: 'var(--font-heading)', color: 'rgba(78,13,35,0.78)', fontSize: '1.3rem' }}
                >
                  {p.pain}
                </p>
                <div className="flex-1 flex gap-3 px-6 py-4" style={{ background: 'var(--art-callout)', borderTop: '1px solid var(--art-line)' }}>
                  <span aria-hidden="true" className="art-button mt-0.5 inline-flex w-7 h-7 shrink-0 items-center justify-center rounded-full">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  <p className="text-sm sm:text-base font-semibold leading-snug" style={{ color: 'var(--color-plum)' }}>
                    {p.gain}
                    <span className="mt-1 block text-xs font-bold tracking-[0.12em] uppercase" style={goldText}>
                      Session at {p.at}
                    </span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 4.2 What you'll take back ─────────────────────────────────── */}
      <section aria-labelledby="outcomes-heading" className="py-12 lg:py-16" style={{ background: 'var(--art-paper)' }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-[minmax(0,1fr)_auto] gap-6 md:gap-10 items-center">
            <div>
              <p className={kicker} style={goldText}>
                What you&rsquo;ll take back
              </p>
              <h2 id="outcomes-heading" className={sectionHeading} style={sectionHeadingStyle}>
                {outcomesHeading.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>
            </div>
            <Image
              src={workshop.teamImage.src}
              alt=""
              width={workshop.teamImage.width}
              height={workshop.teamImage.height}
              sizes="352px"
              className="w-full max-w-[22rem] md:w-[22rem] mx-auto h-auto rounded-2xl shadow-[0_24px_48px_-28px_rgba(78,13,35,0.55)] ring-1 ring-[rgba(217,164,58,0.35)]"
            />
          </div>

          <ul className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {outcomes.map((o) => (
              <li key={o.title} className="reveal flex gap-3 rounded-2xl p-5" style={cardStyle}>
                <span
                  aria-hidden="true"
                  className="art-button inline-flex w-8 h-8 shrink-0 items-center justify-center rounded-full"
                >
                  <Check size={16} strokeWidth={3} />
                </span>
                <div>
                  <h3 className="font-sans text-base font-bold leading-snug" style={{ color: 'var(--color-plum)' }}>
                    {o.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed" style={{ color: 'rgba(0,0,0,0.7)' }}>
                    {o.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 4.3 The day ──────────────────────────────────────────────── */}
      <section
        id="day"
        aria-labelledby="day-heading"
        className="art-cream py-12 lg:py-16 scroll-mt-4"
        style={{ '--glow-x': '8%' } as CSSProperties}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <p className={kicker} style={goldText}>
            The day
          </p>
          <h2 id="day-heading" className={sectionHeading} style={sectionHeadingStyle}>
            Saturday 13 February, hour by hour
          </h2>

          <div className="mt-10 space-y-14 lg:space-y-16">
            {scheduleByPart().map((part) => (
              <div
                key={part.label}
                className="reveal grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-x-12 gap-y-5 items-start"
              >
                <div>
                  <p className={kicker} style={goldText}>
                    {part.label}
                  </p>
                  <h3
                    className="mt-1 font-semibold leading-tight"
                    style={{ color: 'var(--color-plum)', fontSize: 'clamp(1.75rem, 3.2vw, 2.25rem)' }}
                  >
                    {part.title}
                  </h3>
                  <Image
                    src={part.image}
                    alt=""
                    width={part.width}
                    height={part.height}
                    sizes="(max-width: 1024px) 320px, 360px"
                    className="mt-4 w-full max-w-[20rem] lg:max-w-[22.5rem] h-auto rounded-xl shadow-[0_24px_48px_-28px_rgba(78,13,35,0.55)] ring-1 ring-[rgba(217,164,58,0.35)]"
                  />
                </div>

                <ol className="space-y-2.5 lg:col-start-2 lg:row-start-1 lg:row-span-2">
                  {part.items.map((item) => (
                    <ScheduleRow key={item.time} item={item} />
                  ))}
                </ol>

                <p
                  className="art-callout rounded-r-xl px-5 py-3 italic leading-snug lg:col-start-1"
                  style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-wine)', fontSize: '1.2rem' }}
                >
                  {part.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mid-page call to action ──────────────────────────────────── */}
      {state === 'open' && (
        <section aria-labelledby="cta-heading" className="stats-band on-dark">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-10 lg:py-12 flex flex-col lg:flex-row lg:items-center gap-7 lg:gap-12">
            <div className="flex-1">
              <h2
                id="cta-heading"
                className="font-semibold leading-tight text-balance"
                style={{ color: '#FFFFFF', fontSize: 'clamp(1.75rem, 3.4vw, 2.4rem)' }}
              >
                One Saturday now. <span style={{ color: 'var(--color-gold)' }}>Hours back every week after.</span>
              </h2>
              <p className="mt-2 text-sm sm:text-base" style={{ color: 'rgba(255,255,255,0.82)' }}>
                {workshop.fee}, or ₹1,000 each for 3 or more. Only 100 seats. Registration closes{' '}
                {workshop.registerBy}.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <Countdown until={REGISTRATION_CLOSES_AT} tone="dark" />
              <a
                href={REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-track="open_form"
                className="group inline-flex items-center justify-center gap-2 px-8 rounded-full text-base font-bold transition-transform duration-200 hover:-translate-y-0.5"
                style={{ minHeight: 54, background: 'var(--color-gold)', color: '#000000', boxShadow: '0 10px 30px -8px rgba(239,184,60,0.6)' }}
              >
                Save my seat
                <span className="sr-only"> (opens the registration site in a new tab)</span>
                <ArrowRight size={17} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </section>
      )}

      {/* ── Still wondering? ─────────────────────────────────────────── */}
      <section aria-labelledby="doubts-heading" className="art-cream py-12 lg:py-16" style={{ '--glow-x': '50%' } as CSSProperties}>
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <p className={kicker} style={goldText}>
            Still wondering?
          </p>
          <h2 id="doubts-heading" className={sectionHeading} style={sectionHeadingStyle}>
            Three questions we hear most
          </h2>
          <ul className="mt-8 grid md:grid-cols-3 gap-5">
            {doubts.map((d) => (
              <li key={d.q} className="reveal art-panel rounded-2xl p-6">
                <p
                  className="italic leading-snug"
                  style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-wine)', fontSize: '1.45rem' }}
                >
                  {d.q}
                </p>
                <p className="mt-3 text-sm sm:text-base leading-relaxed" style={{ color: 'rgba(0,0,0,0.74)' }}>
                  {d.a}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 4.4 Who it's for + 4.5 Who you'll learn with ─────────────── */}
      <section className="py-12 lg:py-16" style={{ background: 'var(--art-paper)' }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <p className={kicker} style={goldText}>
              Who it&rsquo;s for
            </p>
            <h2
              id="audience-heading"
              className={`${sectionHeading} text-balance`}
              style={{ color: 'var(--color-plum)', fontSize: 'clamp(1.75rem, 3.2vw, 2.4rem)' }}
            >
              {workshop.hook}
            </h2>
            <p
              className="mt-2 italic leading-snug"
              style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-wine)', fontSize: 'clamp(1.2rem, 2vw, 1.4rem)' }}
            >
              {workshop.hookPayoff}
            </p>

            <p id="audience-list-label" className="mt-6 text-[11px] font-bold tracking-[0.16em] uppercase" style={goldText}>
              This is for you if you are a&hellip;
            </p>
            <ul aria-labelledby="audience-list-label" className="mt-3 flex flex-wrap gap-2.5">
              {audience.map((a) => (
                <li
                  key={a}
                  className="rounded-full px-5 py-2 text-sm sm:text-base font-semibold"
                  style={{ background: '#FFFFFF', border: '1px solid var(--art-gold)', color: 'var(--color-plum)' }}
                >
                  {a}
                </li>
              ))}
            </ul>
            {state !== 'over' && (
              <p className="mt-5 text-sm leading-relaxed" style={{ color: 'rgba(0,0,0,0.7)' }}>
                {bringNote}
              </p>
            )}
            <Image
              src={workshop.groupImage.src}
              alt={workshop.groupImage.alt}
              width={workshop.groupImage.width}
              height={workshop.groupImage.height}
              sizes="320px"
              className="mt-6 w-full max-w-[20rem] h-auto mx-auto lg:mx-0 rounded-2xl shadow-[0_24px_48px_-28px_rgba(78,13,35,0.55)] ring-1 ring-[rgba(217,164,58,0.35)]"
            />
          </div>

          <div>
            <p className={kicker} style={goldText}>
              Your resource team
            </p>
            <h2 className={sectionHeading} style={{ color: 'var(--color-plum)', fontSize: 'clamp(1.75rem, 3.2vw, 2.4rem)' }}>
              Who you&rsquo;ll learn with
            </h2>

            <div className="art-band mt-6 rounded-2xl p-6">
              <p className="text-[11px] font-bold tracking-[0.16em] uppercase" style={{ color: 'var(--color-gold)' }}>
                Workshop lead
              </p>
              <p className="mt-1 font-semibold" style={{ color: '#FFFFFF', fontFamily: 'var(--font-heading)', fontSize: '2.25rem' }}>
                {faculty.lead.name}
              </p>
              <p className="text-sm" style={{ color: 'rgba(255,255,255,0.82)' }}>
                {faculty.lead.role}
              </p>
            </div>

            <div className="mt-7 flex items-center gap-5">
              <Portrait src={faculty.guest.photo} size={84} />
              <div>
                <p className="text-[11px] font-bold tracking-[0.16em] uppercase" style={goldText}>
                  Distinguished guest speaker
                </p>
                <p className="mt-0.5 text-lg font-bold" style={{ color: 'var(--color-plum)' }}>
                  {faculty.guest.name}
                </p>
                <p className="text-sm" style={{ color: 'rgba(0,0,0,0.7)' }}>
                  {faculty.guest.role}
                </p>
              </div>
            </div>

            <p
              className="mt-8 pt-6 text-[11px] font-bold tracking-[0.16em] uppercase"
              style={{ ...goldText, borderTop: '1px solid var(--art-line)' }}
            >
              Hands-on support throughout the day
            </p>
            <ul className="mt-4 flex flex-wrap gap-6">
              {faculty.support.map((p) => (
                <li key={p.name} className="flex flex-col items-center gap-2 w-24 text-center">
                  <Portrait src={p.photo} size={64} />
                  <span className="text-sm font-semibold leading-tight" style={{ color: 'var(--color-plum)' }}>
                    {p.name}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-sm" style={{ color: 'rgba(0,0,0,0.7)' }}>
              {faculty.supportRole}
            </p>
          </div>
        </div>
      </section>

      {/* ── 4.6 Register and pay / 4.7 FAQ ───────────────────────────── */}
      {state === 'open' && <RegisterSection />}
      {state === 'closed' && <RegistrationsClosed />}
      {state !== 'over' && <WorkshopFaq />}

      {/* ── 4.8 For institutions ─────────────────────────────────────── */}
      <section aria-labelledby="institutions-heading" className="py-10 lg:py-12" style={{ background: 'var(--art-cream)' }}>
        <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="art-band on-dark flex flex-col sm:flex-row sm:items-center justify-between gap-5 rounded-2xl p-6 lg:p-8">
            <div className="max-w-xl">
              <h2
                id="institutions-heading"
                className="font-semibold leading-tight"
                style={{ color: '#FFFFFF', fontSize: 'clamp(1.5rem, 3vw, 1.875rem)' }}
              >
                Want this for your parish, community or institution?
              </h2>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.82)' }}>
                We run the same hands-on day for your own staff, adapted to your work. Scope and price
                are agreed before we start.
              </p>
            </div>
            <Link
              href="/contact?route=AI%20Academy"
              data-track="institution_enquiry"
              className="group shrink-0 inline-flex items-center justify-center gap-2 px-6 rounded-full text-sm font-bold"
              style={{ minHeight: 48, background: 'var(--color-gold)', color: '#000000' }}
            >
              Talk to us about your institution
              <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 4.9 Sticky Register bar on phones ────────────────────────── */}
      {state === 'open' && <StickyRegisterBar summary={`${workshop.feeShort} · Sat 13 Feb`} />}
    </>
  )
}

function ScheduleRow({ item }: { item: ScheduleItem }) {
  // One fixed width for every time ("9:00" to "16:40"), so the titles line up.
  const time = (
    <time
      dateTime={`2027-02-13T${item.time.padStart(5, '0')}+05:30`}
      className="inline-block w-17 tabular-nums"
    >
      {item.time}
    </time>
  )

  if (item.kind === 'break') {
    return (
      <li className="flex items-center gap-4 sm:gap-6 px-4 sm:px-5 py-2">
        <span className="shrink-0 text-xl font-extrabold leading-none" style={{ ...goldText, opacity: 0.8 }}>
          {time}
        </span>
        <span className="italic text-xl" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-wine)' }}>
          {item.title}
        </span>
        <span aria-hidden="true" className="flex-1 h-px" style={{ background: 'var(--art-gold)', opacity: 0.6 }} />
      </li>
    )
  }

  return (
    <li className="flex gap-4 sm:gap-6 rounded-xl px-4 sm:px-5 py-4" style={cardStyle}>
      <span className="shrink-0 text-xl font-extrabold leading-none pt-0.5" style={{ color: 'var(--color-gold-deep)' }}>
        {time}
      </span>
      <div className="min-w-0">
        <h4 className="font-sans text-base font-bold leading-snug" style={{ color: 'var(--color-plum)' }}>
          {item.title}
          {item.pill && (
            <span
              className="ml-2 inline-block align-middle rounded-full px-2 py-px text-[10px] font-bold tracking-[0.12em] uppercase"
              style={{ background: 'var(--art-callout)', border: '1px solid var(--art-gold)', color: 'var(--art-gold-text)' }}
            >
              {item.pill}
            </span>
          )}
        </h4>
        <p className="mt-1 text-sm leading-relaxed" style={{ color: 'rgba(0,0,0,0.7)' }}>
          You leave with: {item.outcome}
        </p>
      </div>
    </li>
  )
}

/** A fact beside a gold-ringed icon, as on the artwork. */
function Fact({
  icon: Icon,
  label,
  note,
  children,
}: {
  icon: LucideIcon
  label: string
  note?: string
  children: ReactNode
}) {
  return (
    <div className="relative pl-14 min-h-11">
      <dt className="text-[11px] font-bold tracking-[0.16em] uppercase" style={goldText}>
        <span
          aria-hidden="true"
          className="absolute left-0 top-0 inline-flex w-11 h-11 items-center justify-center rounded-full"
          style={{ background: '#FFFAF0', boxShadow: 'inset 0 0 0 1.5px var(--art-gold)', color: 'var(--art-maroon)' }}
        >
          <Icon size={19} strokeWidth={1.9} />
        </span>
        {label}
      </dt>
      <dd className="mt-0.5 text-base font-bold leading-snug" style={{ color: 'var(--color-plum)' }}>
        {children}
        {note && (
          <span className="block mt-0.5 text-xs font-medium" style={{ color: 'rgba(0,0,0,0.65)' }}>
            {note}
          </span>
        )}
      </dd>
    </div>
  )
}

/** Round portrait in a gold ring. Names sit beside it, so the image itself is decorative. */
function Portrait({ src, size }: { src: string; size: number }) {
  return (
    <Image
      src={src}
      alt=""
      width={size * 2}
      height={size * 2}
      sizes={`${size}px`}
      className="shrink-0 rounded-full object-cover"
      style={{ width: size, height: size, boxShadow: '0 0 0 3px var(--art-gold)' }}
    />
  )
}
