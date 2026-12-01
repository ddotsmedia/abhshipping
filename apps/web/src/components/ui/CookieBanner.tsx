'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export function CookieBanner() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    try {
      const consent = localStorage.getItem('cookie-consent')
      if (!consent) setShow(true)
    } catch {
      // localStorage unavailable — don't show
    }
  }, [])

  const accept = () => {
    try { localStorage.setItem('cookie-consent', 'accepted') } catch {}
    setShow(false)
  }
  const decline = () => {
    try { localStorage.setItem('cookie-consent', 'declined') } catch {}
    setShow(false)
  }

  if (!show) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 p-4 md:p-6">
      <div className="max-w-4xl mx-auto bg-[#1c2230] border border-[#2a3347] rounded-2xl shadow-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="text-sm text-[#f0f2f5] font-semibold mb-1">We use cookies</p>
          <p className="text-xs text-[#8892a4] leading-relaxed">
            We use essential and analytics cookies to improve your experience. See our{' '}
            <Link href="/privacy" className="text-[#e8c84a] hover:underline">Privacy Policy</Link> for details.
          </p>
        </div>
        <div className="flex gap-3 shrink-0">
          <button
            onClick={decline}
            className="px-4 py-2 rounded-lg border border-[#2a3347] text-[#8892a4] text-sm font-medium hover:border-[#8892a4] transition-colors"
          >
            Decline
          </button>
          <button
            onClick={accept}
            className="px-5 py-2 rounded-lg bg-[#e8c84a] text-[#0a0c10] text-sm font-semibold hover:bg-[#f0d46a] transition-colors"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  )
}
