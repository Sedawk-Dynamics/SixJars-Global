import { SITE_URL } from '@/lib/seo'

/**
 * Practical AI for Ministry and Institutional Work — a one-day paid workshop.
 *
 * Every fact, link and line of copy for the event page and its promotional
 * pieces lives here, so a change is a one-line edit. Facts, links and the
 * FAQ come from developer brief v1.0 (8 Dec 2026); the audience, outcomes and
 * session wording follow the client's final v30 social artwork (10 Dec 2026).
 * The site collects no personal or payment data for this event: it links out
 * to the registration site, which takes the form and the payment.
 */

export const WORKSHOP_PATH = '/capabilities/ai-academy/practical-ai-for-ministry'
/** Printed on posters and shared on WhatsApp; 301s to WORKSHOP_PATH (next.config.mjs). */
export const WORKSHOP_SHORT_PATH = '/practical-ai'
export const WORKSHOP_URL = `${SITE_URL}${WORKSHOP_PATH}`

export const workshop = {
  title: 'Practical AI for Ministry and Institutional Work',
  host: 'Six Jars Global, AI Academy',
  audienceLine: 'For priests, religious sisters and brothers, and lay ministry leaders.',
  /** The artwork's headline, split where the posters break it. */
  hook: 'A priest, a sister, a brother and a lay leader walk into a workshop…',
  hookPayoff: 'what they walk out with might surprise you.',
  date: 'Saturday 13 February 2027',
  dateShort: 'Sat 13 Feb 2027',
  time: '9 AM to 5 PM',
  doorsOpen: 'Doors open 8:15 AM',
  venue: 'Nava Spoorthi Kendra, Bengaluru',
  venueName: 'Nava Spoorthi Kendra',
  fee: '₹1,100 per person',
  feeShort: '₹1,100',
  groupFee: 'Groups of 3 or more pay ₹1,000 each. GST included.',
  registerBy: '15 January',
  seats: '100 seats · No walk-ins',
  deadlines: 'Register by 15 January 2027. Cancel by 10 February 2027 for a full refund.',
  heldLine: 'Held on 13 February 2027.',
  closedNotice: 'Registrations closed on 15 January. Questions or cancellations? WhatsApp',
  /** From the v30 social artwork. */
  tagline: 'Every hands-on session ends with something you can use every day.',
  /*
   * Images are cut from the v30 social artwork (Practical_AI_Workshop_Artwork_v30_FINAL/social),
   * cropped inside the artwork's faded edges and upscaled with Real-ESRGAN, so they stay crisp. The posters
   * themselves are not used: their QR codes open a demo site. The hero photo
   * was replaced with the client's new image on 12 Dec 2026.
   */
  heroImage: {
    src: '/workshops/art/practical-ai-hero-v4.webp',
    width: 1408,
    height: 732,
    alt: 'A priest, a religious sister and lay colleagues smiling around a laptop',
  },
  groupImage: {
    src: '/workshops/art/practical-ai-group-v2.webp',
    width: 1110,
    height: 1005,
    alt: 'A priest, a religious sister and lay leaders holding phones, tablets, books and a camera',
  },
  /** Decorative illustration beside "What you'll take back". */
  teamImage: {
    src: '/workshops/art/practical-ai-team-v2.webp',
    width: 1170,
    height: 688,
  },
  /** 1200×630, drawn in the artwork style, with no QR code or phone number. */
  ogImage: '/workshops/practical-ai-share.jpg',
} as const

/* ── Links out ─────────────────────────────────────────────────────── */

/** Registration site (form and payment). Every Register button links here. */
export const REGISTRATION_URL = 'https://ai-workshop-site-1060340763791.asia-south1.run.app/'

/**
 * Microsoft Form for registration, as encoded in the client's registration QR
 * (12 Dec 2026). The QR on the page is drawn from this value.
 */
export const REGISTRATION_FORM_URL =
  'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=nTcISxYN5kCzZmyIHW0QCqb2up4mxEdHkYRJYskZC8RUNEFDNEZIQzFHSFlJWDFQUEpKSlNBOEVENi4u'

/** The only contact number on the event page. */
export const desk = {
  phone: '+91 90712 42400',
  phoneHref: '+919071242400',
  whatsapp: 'https://wa.me/919071242400',
} as const

/* ── Page states ─────────────────────────────────────────────────────────
   The page and the promotional pieces switch on fixed dates in IST. Pages
   are regenerated at most an hour apart (revalidate in app/layout.tsx), so
   a state flips within about an hour of its date without a redeploy.

   Overrides, read on the server at render time (a change on Vercel needs a
   redeploy to take effect):
     WORKSHOP_STATE=open|closed|over  forces a state, e.g. if seats sell out
     WORKSHOP_NOW=2027-01-16T00:00+05:30  pretends it is that moment (tests) */

export type WorkshopState = 'open' | 'closed' | 'over'

const STATES: readonly WorkshopState[] = ['open', 'closed', 'over']
/** End of 15 January 2027 in IST; also drives the countdown on the page. */
export const REGISTRATION_CLOSES_AT = '2027-01-16T00:00:00+05:30'
const REGISTRATION_CLOSES = Date.parse(REGISTRATION_CLOSES_AT)
const EVENT_OVER = Date.parse('2027-02-14T00:00:00+05:30')

function currentTime(): number {
  const forced = Date.parse(process.env.WORKSHOP_NOW ?? '')
  return Number.isNaN(forced) ? Date.now() : forced
}

export function workshopState(now: number = currentTime()): WorkshopState {
  const forced = process.env.WORKSHOP_STATE?.trim().toLowerCase() as WorkshopState | undefined
  if (forced && STATES.includes(forced)) return forced
  if (now >= EVENT_OVER) return 'over'
  if (now >= REGISTRATION_CLOSES) return 'closed'
  return 'open'
}

/** sessionStorage key for the dismissed announcement bar (read before paint in app/layout.tsx). */
export const ANNOUNCE_DISMISS_KEY = 'sjg-announce-practical-ai'

/* ── Content ─────────────────────────────────────────────────────────── */

/** "What you'll take back", as on the v30 Instagram post: one sentence per line. */
export const outcomesHeading = ['Less time at the desk.', 'More time with your people.'] as const

export const outcomes = [
  { title: 'Hand off the routine work', text: 'Emails, letters, minutes, reports and schedules' },
  { title: 'Create content with genuine substance', text: 'Homilies, talks, lessons, posts and reels' },
  { title: 'Set up simple bots and agents', text: 'Assistants that work for you and your team' },
  { title: 'Use AI ethically and wisely', text: 'In keeping with the teaching of the Church' },
] as const

export type ScheduleItem =
  | {
      time: string
      kind: 'session'
      title: string
      pill?: 'Hands-on' | 'Guided practice' | 'Live demo'
      /** Shown after "You leave with:". */
      outcome: string
    }
  | { time: string; kind: 'break'; title: string }

/** Session wording as on carousel slides 2 to 5 of the v30 artwork. */
export const schedule: ScheduleItem[] = [
  { time: '9:00', kind: 'session', title: 'Welcome and opening prayer', outcome: 'a free AI account that works before the first activity.' },
  { time: '9:20', kind: 'session', title: 'AI in plain language, the Church’s guidance and your first activity', pill: 'Hands-on', outcome: 'your first AI result, before 10:00.' },
  { time: '9:55', kind: 'session', title: 'Prompts and context with CO-STAR', pill: 'Hands-on', outcome: 'CO-STAR, a prompt template to reuse in your own work.' },
  { time: '10:40', kind: 'break', title: 'Morning tea' },
  { time: '11:00', kind: 'session', title: 'Lessons, homilies and talks from trusted sources', pill: 'Hands-on', outcome: 'a repeatable way to prepare lessons, homilies and talks from sources you trust.' },
  { time: '12:00', kind: 'session', title: 'Meeting minutes, emails and action lists', pill: 'Hands-on', outcome: 'a format for minutes and emails after any meeting.' },
  { time: '12:30', kind: 'break', title: 'Lunch' },
  { time: '13:15', kind: 'session', title: 'Running your office: admin demo with sample data', pill: 'Guided practice', outcome: 'ideas for bookkeeping, budgets and records, with no real data at risk.' },
  { time: '13:40', kind: 'session', title: 'Gospel reflection reel for social media', pill: 'Hands-on', outcome: 'a reel you built step by step, honest about what is AI.' },
  { time: '14:20', kind: 'break', title: 'Hi-tea' },
  { time: '14:40', kind: 'session', title: 'Connectors, workflows and local languages', pill: 'Live demo', outcome: 'examples in Kannada, Tamil, Malayalam, Hindi, Telugu and Bengali.' },
  { time: '15:15', kind: 'session', title: 'Guided review and questions', outcome: 'answers for your own parish, community or institution.' },
  { time: '15:45', kind: 'session', title: 'Creating your own bots and agents', pill: 'Live demo', outcome: 'an idea of what a bot or agent could do for you, and where to start.' },
  { time: '16:15', kind: 'session', title: 'AI in your parish, community or institution', outcome: 'a first step for your parish, community or institution, with an optional free consultation.' },
  { time: '16:40', kind: 'session', title: 'Feedback, certificates and closing prayer', outcome: 'a certificate on full attendance, plus a workbook and self-study tasks.' },
]

/**
 * The day in four parts, as on carousel slides 2 to 5 of the v30 artwork.
 * Each part starts at `from` and runs until the next part starts.
 */
export const scheduleParts = [
  {
    from: '9:00',
    label: 'Morning',
    title: 'Get started with AI',
    image: '/workshops/art/day-morning-v2.webp',
    width: 1065,
    height: 630,
    note: 'By morning tea, everyone in the room has used AI for real.',
  },
  {
    from: '11:00',
    label: 'Late morning',
    title: 'Save hours every week',
    image: '/workshops/art/day-late-morning-v2.webp',
    width: 1074,
    height: 576,
    note: 'Two jobs you do every week, done in a fraction of the time.',
  },
  {
    from: '13:40',
    label: 'Afternoon',
    title: 'Share your faith, in your language',
    image: '/workshops/art/day-afternoon-v2.webp',
    width: 1005,
    height: 684,
    note: 'In English, and in the languages your people speak.',
  },
  {
    from: '15:45',
    label: 'Late afternoon',
    title: 'Take it home to your institution',
    image: '/workshops/art/day-late-afternoon-v2.webp',
    width: 1041,
    height: 645,
    note: 'AI serves your ministry. It never replaces your prayer, your judgement or your presence.',
  },
] as const

/** The schedule split into its four parts, in order. */
export function scheduleByPart() {
  return scheduleParts.map((part, i) => {
    const start = schedule.findIndex((item) => item.time === part.from)
    const next = scheduleParts[i + 1]
    const end = next ? schedule.findIndex((item) => item.time === next.from) : schedule.length
    return { ...part, items: schedule.slice(start, end) }
  })
}

/** Languages in the 14:40 session, after English. */
export const languages = ['Kannada', 'Tamil', 'Malayalam', 'Hindi', 'Telugu', 'Bengali'] as const

/** The day in numbers, counted from the schedule so they stay true. */
export function dayStats() {
  const practice = schedule.filter(
    (s) => s.kind === 'session' && (s.pill === 'Hands-on' || s.pill === 'Guided practice'),
  ).length
  return [
    { value: '1', label: 'Full day, 9 AM to 5 PM' },
    { value: String(practice), label: 'Hands-on practice sessions' },
    { value: String(languages.length + 1), label: 'Languages, English included' },
    { value: '100', label: 'Seats only, no walk-ins' },
  ]
}

/** "Sound familiar?": a weekly frustration, and the session that answers it. */
export const painPoints = [
  {
    pain: 'Sunday’s homily, started from a blank page late on Saturday night.',
    gain: 'Prepare lessons, homilies and talks from sources you trust, the same way every week.',
    at: '11:00',
  },
  {
    pain: 'An evening lost to minutes and follow-up emails after every meeting.',
    gain: 'Leave with a format that turns any meeting into minutes, emails and an action list.',
    at: '12:00',
  },
  {
    pain: 'Wanting to reach young people online, without knowing where to begin.',
    gain: 'Build a Gospel reflection reel step by step, and be honest about what is AI.',
    at: '13:40',
  },
  {
    pain: 'Your people speak Kannada, Tamil or Malayalam. Your materials don’t.',
    gain: 'See AI work in English and in the languages your people speak.',
    at: '14:40',
  },
] as const

/** "Still wondering?": the three doubts people raise, answered from the programme. */
export const doubts = [
  {
    q: '“I’m not a tech person.”',
    a: 'No technical background is needed. You use AI for real before morning tea, with software engineers beside you all day.',
  },
  {
    q: '“Does AI belong in ministry?”',
    a: 'The day opens with the Church’s guidance in plain language. AI serves your ministry. It never replaces your prayer, your judgement or your presence.',
  },
  {
    q: '“Will I actually use it?”',
    a: 'Every hands-on session ends with something you take home, plus a printed workbook and self-study tasks for the weeks after.',
  },
] as const

/** What the fee covers (FAQ and the 16:15 and 16:40 sessions). */
export const included = [
  'Morning tea, lunch and hi-tea',
  'Printed workbook',
  'Certificate for full attendance',
  'Optional free consultation for your institution',
] as const

/** "This is for you if you are a…" */
export const audience = ['Priest', 'Religious sister', 'Religious brother', 'Lay ministry leader'] as const

/** The artwork says the laptop is a must ("Bring your laptop and charger (must)"). */
export const bringNote = 'No technical background needed. Bring your laptop and charger (a must).'

export const faculty = {
  lead: { name: 'Sreejith S', role: 'Co-founder and CEO, Six Jars Global' },
  guest: {
    name: 'Fr. Charles Vijay C.Ss.R.',
    role: 'Director, Redemptorist Media Center',
    photo: '/workshops/faculty/fr-charles-vijay.png',
  },
  support: [
    { name: 'Sai Tanushree', photo: '/workshops/faculty/sai-tanushree.png' },
    { name: 'Simran Rao', photo: '/workshops/faculty/simran-rao.png' },
    { name: 'Adharv P P', photo: '/workshops/faculty/adharv-pp.png' },
  ],
  supportRole: 'Software engineers at Six Jars Global',
} as const

/** Final copy, in this order (brief section 6). */
export const faq = [
  { q: 'What is included in the fee?', a: 'Morning tea, lunch, hi-tea, a printed workbook, and a certificate for full attendance. GST is included in the fee.' },
  { q: 'Who is this workshop for?', a: 'Priests, religious sisters and brothers, and lay ministry leaders. No technical background is needed.' },
  { q: 'What should I bring?', a: 'Your laptop and its charger. A laptop is a must.' },
  { q: 'What language is the workshop taught in?', a: 'English, with examples in Kannada, Tamil, Malayalam, Hindi, Telugu and Bengali.' },
  { q: 'How do I register?', a: 'Select Register on this page, or scan the QR code, and complete the online registration. You can register a group in one go.' },
  { q: 'How do I pay?', a: 'Online, as part of registration. The amount is shown for the number of people you register.' },
  { q: 'Is there a group rate?', a: 'Yes. When 3 or more people from the same institution register, each pays ₹1,000 instead of ₹1,100. One registration and one payment can cover the whole group.' },
  { q: 'When is my seat confirmed?', a: 'When your registration and payment are complete. There are 100 seats, confirmed in the order payments are received.' },
  { q: 'Will I get a GST invoice?', a: 'Yes. Six Jars Global issues a GST invoice for every registration once your payment is confirmed.' },
  { q: "Can the invoice be in my institution's name?", a: "Yes. Send your institution's name, billing address and GSTIN on WhatsApp to +91 90712 42400." },
  { q: 'Can I cancel and get a refund?', a: 'Yes, if you cancel by 10 February 2027. Send your cancellation on WhatsApp to +91 90712 42400 and we will refund the full fee. There are no refunds for cancellations after 10 February 2027 or for no-shows, because the venue confirms meals and seating three days before the event.' },
  { q: 'What happens if Six Jars Global cancels the workshop?', a: 'You get a full refund.' },
  { q: 'What is the last date to register?', a: '15 January 2027. There are no walk-ins on the day.' },
  { q: 'Will I get a certificate?', a: 'Yes. Everyone who attends the full day receives a certificate.' },
  { q: 'Will photographs be taken?', a: 'Yes, a photographer will be present. Tell the registration desk if you prefer not to be photographed.' },
  { q: 'Who do I contact with questions?', a: 'Call or WhatsApp +91 90712 42400.' },
] as const

/* ── Structured data ─────────────────────────────────────────────────── */

export function eventSchema(state: WorkshopState) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: workshop.title,
    description:
      'One-day hands-on AI workshop for priests, religious sisters and brothers, and lay ministry leaders.',
    startDate: '2027-02-13T09:00:00+05:30',
    endDate: '2027-02-13T17:00:00+05:30',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    location: {
      '@type': 'Place',
      name: workshop.venueName,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Bengaluru',
        addressRegion: 'Karnataka',
        addressCountry: 'IN',
      },
    },
    image: [`${SITE_URL}${workshop.ogImage}`],
    organizer: { '@type': 'Organization', name: 'Six Jars Global', url: SITE_URL },
    offers: {
      '@type': 'Offer',
      price: '1100',
      priceCurrency: 'INR',
      availability:
        state === 'open' ? 'https://schema.org/InStock' : 'https://schema.org/SoldOut',
      validThrough: '2027-01-15T23:59:00+05:30',
      url: WORKSHOP_URL,
    },
  }
}
