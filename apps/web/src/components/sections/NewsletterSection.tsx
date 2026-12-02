'use client'

import { useState } from 'react'
import { Mail, CheckCircle2 } from 'lucide-react'

export function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 800)) // replace with real API call
    setSubmitted(true)
    setLoading(false)
  }

  return (
    <section className="py-20 px-6 lg:px-8 bg-[#111520]">
      <div className="max-w-2xl mx-auto text-center">
        <div className="w-12 h-12 rounded-xl bg-[#7ec322]/10 flex items-center justify-center mx-auto mb-6">
          <Mail className="w-6 h-6 text-[#6b2d8b]" />
        </div>
        <h2 className="font-display font-black text-3xl text-[#1a1a1a] mb-4">
          Stay Ahead of Logistics Trends
        </h2>
        <p className="text-[#555555] mb-8 leading-relaxed">
          Receive monthly freight rate updates, UAE customs regulation changes, and industry insights — no spam, unsubscribe any time.
        </p>

        {submitted ? (
          <div className="inline-flex items-center gap-2 text-[#3ddc84] font-semibold">
            <CheckCircle2 className="w-5 h-5" />
            You're subscribed! Check your inbox.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 px-4 py-3 rounded-xl bg-[#f5f5f7] border border-[#e0e0e6] text-[#1a1a1a] placeholder:text-[#555555] focus:outline-none focus:border-[#6b2d8b] transition-colors text-sm"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 rounded-xl bg-[#7ec322] text-[#ffffff] font-semibold text-sm hover:bg-[#8ed132] disabled:opacity-60 transition-colors whitespace-nowrap"
            >
              {loading ? 'Subscribing…' : 'Subscribe'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
