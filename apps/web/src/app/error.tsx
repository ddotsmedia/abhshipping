'use client'

import Link from 'next/link'

export default function Error({ reset }: { reset: () => void }) {
  return (
    <main className="min-h-screen bg-[#ffffff] flex items-center justify-center px-6">
      <div className="text-center">
        <p className="font-display text-8xl font-extrabold text-[#ff5c5c] opacity-30">500</p>
        <h1 className="font-display text-3xl font-extrabold text-[#464646] mt-2 mb-4">Something went wrong</h1>
        <p className="text-[#555555] mb-8">An unexpected error occurred. Please try again.</p>
        <div className="flex gap-3 justify-center">
          <button onClick={reset} className="px-6 py-3 rounded-xl bg-[#7ab91f] text-[#ffffff] font-semibold hover:bg-[#6aa31a] transition-colors">
            Try Again
          </button>
          <Link href="/" className="px-6 py-3 rounded-xl border border-[#e6dfe8] text-[#464646] hover:border-[#5f2065] hover:text-[#5f2065] transition-colors">
            Go Home
          </Link>
        </div>
      </div>
    </main>
  )
}
