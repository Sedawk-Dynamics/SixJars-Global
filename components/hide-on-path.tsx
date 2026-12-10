'use client'

import type { ReactNode } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Renders its children everywhere except on one route. Used to keep the
 * company phone number out of the footer on the workshop page, whose brief
 * allows only the registration desk's number on screen.
 */
export default function HideOnPath({ path, children }: { path: string; children: ReactNode }) {
  return usePathname() === path ? null : <>{children}</>
}
