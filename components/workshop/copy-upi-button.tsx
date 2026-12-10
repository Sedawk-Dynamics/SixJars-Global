'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Copies the UPI ID. Where the Clipboard API is unavailable (an insecure
 * origin, an old browser) it selects the ID instead so it can be copied by
 * hand. Counted as `copy_upi` by WorkshopTracking.
 */
export default function CopyUpiButton({ value, targetId }: { value: string; targetId: string }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2500)
    } catch {
      const el = document.getElementById(targetId)
      const selection = window.getSelection()
      if (!el || !selection) return
      const range = document.createRange()
      range.selectNodeContents(el)
      selection.removeAllRanges()
      selection.addRange(range)
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        data-track="copy_upi"
        aria-describedby={targetId}
        className="shrink-0 px-4 rounded-lg text-sm font-bold"
        style={{ minHeight: 44, minWidth: 76, background: 'var(--color-plum)', color: 'var(--color-ivory)' }}
      >
        {copied ? 'Copied' : 'Copy'}
      </button>
      <span role="status" className="sr-only">
        {copied ? 'UPI ID copied' : ''}
      </span>
    </>
  )
}
