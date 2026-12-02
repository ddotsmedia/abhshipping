import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'

export function CtaSection() {
  return (
    <>
      {/* Band 1 */}
      <section className="py-20 bg-[#e8c84a]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-display text-4xl lg:text-5xl font-extrabold text-[#0a0c10] mb-4">
            Move With Confidence
          </h2>
          <p className="text-[#1a1a0a] text-lg mb-8 max-w-lg mx-auto">
            Seamless Transportation. Reliable Delivery.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#0a0c10] text-[#f0f2f5] font-semibold hover:bg-[#1c2230] transition-colors"
          >
            Contact Us
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Closing capabilities */}
      <section className="py-20 bg-[#0d0f14]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-[#e8c84a] uppercase tracking-widest mb-3">
              Keep Your Cargo Moving
            </p>
            <h2 className="font-display text-4xl font-extrabold text-[#f0f2f5]">
              Reliable Logistics Support,{' '}
              <span className="text-[#e8c84a]">From Pickup to Final Delivery</span>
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
                className="flex items-center gap-3 px-5 py-4 rounded-xl bg-[#1c2230] border border-[#2a3347]"
              >
                <span className="w-2 h-2 rounded-full bg-[#e8c84a] shrink-0" />
                <span className="text-[#f0f2f5] text-sm font-medium">{cap}</span>
              </div>
            ))}
          </div>

          {/* Band 2 */}
          <div className="rounded-2xl bg-[#1c2230] border border-[#2a3347] p-10 text-center">
            <h3 className="font-display text-3xl font-extrabold text-[#f0f2f5] mb-3">
              Need a Shipping Solution?
            </h3>
            <p className="text-[#8892a4] mb-8">Talk to Our Logistics Team</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:+971529818073"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#252d3d] border border-[#2a3347] text-[#f0f2f5] font-semibold text-sm hover:border-[#e8c84a] hover:text-[#e8c84a] transition-colors"
              >
                <Phone className="w-4 h-4" />
                +971 52 981 8073
              </a>
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#e8c84a] text-[#0a0c10] font-semibold text-sm hover:bg-[#f0d46a] transition-colors"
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
