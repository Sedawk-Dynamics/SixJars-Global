'use client'

import { X } from 'lucide-react'

/**
 * Close button for the announcement bar. The choice lasts for the browser
 * session (sessionStorage) and is applied through an attribute on <html>,
 * the same one the pre-paint script in app/layout.tsx sets on later loads.
 */
export default function AnnouncementDismiss({ storageKey }: { storageKey: string }) {
  const dismiss = () => {
    try {
      window.sessionStorage.setItem(storageKey, '1')
    } catch {
      /* storage blocked: the bar still hides for this page view */
    }
    document.documentElement.setAttribute('data-announce-dismissed', '')
    // The button is about to disappear; hand focus to the first header link.
    document.querySelector<HTMLElement>('.site-header a')?.focus()
  }

  return (
    <button
      type="button"
      onClick={dismiss}
      aria-label="Dismiss announcement"
      className="tap-target shrink-0 inline-flex items-center justify-center rounded-full transition-colors hover:bg-black/10"
    >
      <X size={18} aria-hidden="true" />
    </button>
  )
}
