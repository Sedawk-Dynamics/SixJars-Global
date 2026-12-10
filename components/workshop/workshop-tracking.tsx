'use client'

import { useEffect } from 'react'

/**
 * Counts clicks on elements marked `data-track="<event_name>"` as Google
 * Analytics events (open_form, pay_upi, save_qr, copy_upi, whatsapp_confirm,
 * institution_enquiry).
 *
 * Only for visitors who accepted analytics: `window.__sjgGa` is set by the
 * Google tag in app/layout.tsx only after that opt-in, and a withdrawn
 * consent turns GA off through its opt-out flag (cookie-manager.tsx). Events
 * are never queued before consent, so none are sent retroactively.
 */
export default function WorkshopTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.('[data-track]')
      const name = el?.getAttribute('data-track')
      if (!name) return
      const w = window as unknown as { __sjgGa?: boolean; gtag?: (...args: unknown[]) => void }
      if (!w.__sjgGa || typeof w.gtag !== 'function') return
      w.gtag('event', name, { event_category: 'practical_ai_workshop' })
    }
    document.addEventListener('click', onClick, { capture: true })
    return () => document.removeEventListener('click', onClick, { capture: true })
  }, [])

  return null
}
