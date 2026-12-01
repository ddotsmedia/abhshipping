'use client'

import { useState } from 'react'
import Link from 'next/link'
import { X, Megaphone } from 'lucide-react'

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true)
  if (!visible) return null

  return (
    <div className="bg-[#e8c84a] text-[#0a0c10] py-2 px-4 relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 text-sm font-semibold text-center">
        <Megaphone className="w-4 h-4 shrink-0" />
        <span>
          🚢 New direct sea freight service: Dubai ↔ Mundra launched.{' '}
          <Link href="/quote" className="underline hover:no-underline">
            Get transit time & rates →
          </Link>
        </span>
        <button
          onClick={() => setVisible(false)}
          aria-label="Dismiss"
          className="ml-auto shrink-0 p-1 rounded hover:bg-[#0a0c10]/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
