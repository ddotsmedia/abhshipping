'use client'

import Link from 'next/link'
import { Search } from 'lucide-react'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export function HeroSection() {
  const [trackingNumber, setTrackingNumber] = useState('')
  const router = useRouter()

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault()
    if (trackingNumber.trim()) {
      router.push(`/tracking?q=${encodeURIComponent(trackingNumber.trim())}`)
    }
  }

  return (
    <section className="relative min-h-[88vh] flex items-center overflow-hidden bg-[#21162a]">
      {/* Full-width photographic background — logistics composite */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1600&q=80')`,
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#21162a]/70 via-[#21162a]/40 to-[#21162a]/80" />

      <div className="relative w-full max-w-7xl mx-auto px-6 lg:px-8 pt-40 pb-24 flex flex-col items-center text-center">
        {/* Eyebrow */}
        <p className="text-white/80 text-sm font-semibold uppercase tracking-widest mb-5 letter-spacing-widest">
          END-TO-END LOGISTICS SOLUTIONS
        </p>

        {/* Headline */}
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 max-w-4xl">
          From Pickup To Final Delivery — We Move It
        </h1>

        <p className="text-white/80 text-base lg:text-lg leading-relaxed mb-10 max-w-2xl">
          From air and sea freight to land transportation, customs clearance and warehousing, ABH
          International Shipping delivers reliable logistics solutions that keep your cargo moving
          across borders.
        </p>

        {/* Single CTA matching original */}
        <Link
          href="/about"
          className="inline-flex items-center gap-2 px-8 py-4 rounded bg-[#7ab91f] text-white font-bold text-sm hover:bg-[#6aa31a] transition-colors uppercase tracking-wide"
        >
          Explore More
        </Link>

        {/* Tracking widget below CTA */}
        <form onSubmit={handleTrack} className="flex gap-2 mt-10 w-full max-w-lg">
          <div className="flex-1 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={trackingNumber}
              onChange={(e) => setTrackingNumber(e.target.value)}
              placeholder="Enter tracking number…"
              className="w-full pl-10 pr-4 py-3.5 rounded bg-white/90 text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#7ab91f] text-sm"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-3.5 rounded bg-[#5f2065] text-white font-semibold text-sm hover:bg-[#4a1a50] transition-colors whitespace-nowrap"
          >
            Track
          </button>
        </form>
      </div>
    </section>
  )
}
