import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'

export function CtaSection() {
  return (
    <>
      {/* Band 1 — purple */}
      <section className="py-20 bg-[#6b2d8b]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-display text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Move With Confidence
          </h2>
          <p className="text-purple-200 text-lg mb-8 max-w-lg mx-auto">
            Seamless Transportation. Reliable Delivery.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#5cb85c] text-white font-semibold hover:bg-[#4cae4c] transition-colors"
          >
            Contact Us
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Closing capabilities */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-[#6b2d8b] uppercase tracking-widest mb-3">
              Keep Your Cargo Moving
            </p>
            <h2 className="font-display text-4xl font-extrabold text-[#1a1a1a]">
              Reliable Logistics Support,{' '}
              <span className="text-[#6b2d8b]">From Pickup to Final Delivery</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-14">
            {[
              'Air, Sea & Land Freight Solutions',
              'UAE & GCC Transportation',
              'Customs Clearance & Documentation',
              'Warehousing & Distribution',
              'Project & Specialized Cargo',
              'Dedicated Logistics Support',
            ].map((cap) => (
              <div
                key={cap}
                className="flex items-center gap-3 px-5 py-4 rounded-xl bg-[#f5f5f7] border border-[#e0e0e6]"
              >
                <span className="w-2 h-2 rounded-full bg-[#5cb85c] shrink-0" />
                <span className="text-[#1a1a1a] text-sm font-medium">{cap}</span>
              </div>
            ))}
          </div>

          {/* Band 2 */}
          <div className="rounded-2xl bg-[#f5f5f7] border border-[#e0e0e6] p-10 text-center">
            <h3 className="font-display text-3xl font-extrabold text-[#1a1a1a] mb-3">
              Need a Shipping Solution?
            </h3>
            <p className="text-[#555555] mb-8">Talk to Our Logistics Team</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:+971529818073"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#ebebef] border border-[#e0e0e6] text-[#1a1a1a] font-semibold text-sm hover:border-[#6b2d8b] hover:text-[#6b2d8b] transition-colors"
              >
                <Phone className="w-4 h-4" />
                +971 52 981 8073
              </a>
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#5cb85c] text-[#ffffff] font-semibold text-sm hover:bg-[#4cae4c] transition-colors"
              >
                Get A Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
