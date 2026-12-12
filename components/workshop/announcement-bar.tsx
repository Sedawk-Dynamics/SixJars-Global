import Link from 'next/link'
import AnnouncementDismiss from '@/components/workshop/announcement-dismiss'
import { ANNOUNCE_DISMISS_KEY, REGISTRATION_URL, WORKSHOP_PATH, workshopState } from '@/lib/workshop'

/**
 * A. Announcement bar above the site header on every page, until
 * registration closes (15 Jan 2027, 23:59 IST). It scrolls away with the page
 * rather than sticking. Dismissing it hides it for the rest of the browser
 * session; app/layout.tsx re-applies that before first paint, so a dismissed
 * bar never flashes back on the next page load.
 */
export default function AnnouncementBar() {
  if (workshopState() !== 'open') return null

  return (
    <aside
      aria-label="Workshop announcement"
      className="announce-bar"
      style={{ background: 'var(--color-gold)', color: '#000000' }}
    >
      <div className="max-w-7xl mx-auto pl-4 pr-1 sm:px-6 lg:px-8 py-1.5 flex items-center gap-2">
        <div className="flex-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-center">
          <p className="text-[13px] sm:text-sm font-semibold leading-snug">
            Practical AI workshop · Sat 13 Feb
            <span className="hidden sm:inline"> 2027 · Bengaluru</span> ·{' '}
            <span className="whitespace-nowrap">Register by 15 Jan</span>
          </p>
          <span className="inline-flex items-center gap-2">
            <a
              href={REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full px-4 text-[13px] font-bold transition-transform duration-200 hover:-translate-y-px"
              style={{ background: 'var(--color-plum)', color: 'var(--color-ivory)', minHeight: 32 }}
            >
              Register
              <span className="sr-only"> for the Practical AI workshop on 13 February 2027 (opens in a new tab)</span>
            </a>
            <Link
              href={`${WORKSHOP_PATH}#register`}
              className="inline-flex items-center rounded-full px-4 text-[13px] font-bold transition-transform duration-200 hover:-translate-y-px"
              style={{ border: '1.5px solid var(--color-plum)', color: 'var(--color-plum)', minHeight: 32 }}
            >
              Know more
              <span className="sr-only"> about the Practical AI workshop</span>
            </Link>
          </span>
        </div>
        <AnnouncementDismiss storageKey={ANNOUNCE_DISMISS_KEY} />
      </div>
    </aside>
  )
}
