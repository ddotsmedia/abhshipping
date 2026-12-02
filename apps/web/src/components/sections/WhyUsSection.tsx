import Link from 'next/link'
import { ArrowRight, Route, Globe, Lock, Headphones } from 'lucide-react'

const pillars = [
  {
    icon: Route,
    title: 'End-to-End Coordination',
    description:
      'We manage every leg of your shipment — from collection to final delivery — with a single point of contact.',
  },
  {
    icon: Globe,
    title: 'Air, Sea & Land Solutions',
    description:
      'Multi-modal freight options on every major trade route, so you always have the right solution for your timeline and budget.',
  },
  {
    icon: Lock,
    title: 'Reliable & Secure Handling',
    description:
      'Your cargo is tracked, insured, and handled by trained professionals to the highest industry standards.',
  },
  {
    icon: Headphones,
    title: 'Dedicated Customer Support',
    description:
      'Our logistics team is available around the clock to answer questions and keep you informed at every stage.',
  },
]

export function WhyUsSection() {
  return (
    <section className="py-24 bg-[#f5f5f7]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left text */}
          <div className="mb-12 lg:mb-0">
            <p className="text-sm font-semibold text-[#6b2d8b] uppercase tracking-widest mb-4">
              Why ABH
            </p>
            <h2 className="font-display text-4xl lg:text-5xl font-extrabold text-[#1a1a1a] leading-tight mb-6">
              More Than Shipping.{' '}
              <span className="text-[#6b2d8b]">A Logistics Partner</span> You Can Rely On.
            </h2>
            <p className="text-[#555555] leading-relaxed mb-8 max-w-lg">
              ABH International Shipping connects businesses to global markets through freight
              forwarding, transport, customs expertise, and warehousing — all under one roof.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#7ec322] text-[#ffffff] font-semibold text-sm hover:bg-[#8ed132] transition-colors"
            >
              Explore
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Right grid */}
          <div className="grid sm:grid-cols-2 gap-5">
            {pillars.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.title}
                  className="p-6 rounded-2xl bg-[#ebebef] border border-[#e0e0e6]"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#7ec322]/10 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-[#6b2d8b]" />
                  </div>
                  <h3 className="font-display font-bold text-[#1a1a1a] text-sm mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#555555] leading-relaxed">{pillar.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
