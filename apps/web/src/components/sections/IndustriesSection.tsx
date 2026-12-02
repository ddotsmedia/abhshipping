import Link from 'next/link'
import { ArrowRight, Building2, Flame, Factory, ShoppingCart, Car, HeartPulse, Package } from 'lucide-react'

const industries = [
  {
    icon: Building2,
    title: 'Construction & Infrastructure',
    description: 'Heavy equipment, steel, and building materials moved on schedule.',
    href: '/industries#construction',
  },
  {
    icon: Flame,
    title: 'Oil, Gas & Energy',
    description: 'Specialist handling for energy sector cargo and hazardous goods.',
    href: '/industries#oil-gas',
  },
  {
    icon: Factory,
    title: 'Manufacturing & Industrial',
    description: 'Factory-to-market supply chain solutions across the GCC.',
    href: '/industries#manufacturing',
  },
  {
    icon: ShoppingCart,
    title: 'Retail & E-Commerce',
    description: 'Fast, reliable fulfilment for retail and online businesses.',
    href: '/industries#retail',
  },
  {
    icon: Car,
    title: 'Automotive',
    description: 'Vehicle and parts logistics with specialist transport options.',
    href: '/industries#automotive',
  },
  {
    icon: HeartPulse,
    title: 'Healthcare & Pharmaceuticals',
    description: 'Cold-chain, GDP-compliant handling for medical cargo.',
    href: '/industries#healthcare',
  },
  {
    icon: Package,
    title: 'Project Cargo',
    description: 'Oversized, out-of-gauge, and high-value project logistics.',
    href: '/industries#project-cargo',
  },
]

export function IndustriesSection() {
  return (
    <section className="py-24 bg-[#0d0f14]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-[#6b2d8b] uppercase tracking-widest mb-3">
            Industries
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-extrabold text-[#1a1a1a]">
            Industries We Serve
          </h2>
          <p className="mt-4 text-[#555555] max-w-lg mx-auto">
            Sector-specific logistics expertise built on years of hands-on experience across
            diverse industries.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {industries.map((industry) => {
            const Icon = industry.icon
            return (
              <Link
                key={industry.href}
                href={industry.href}
                className="group p-6 rounded-2xl bg-[#f5f5f7] border border-[#e0e0e6] hover:border-[#6b2d8b]/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-11 h-11 rounded-xl bg-[#ebebef] flex items-center justify-center mb-4 group-hover:bg-[#7ec322]/10 transition-colors">
                  <Icon className="w-5 h-5 text-[#6b2d8b]" />
                </div>
                <h3 className="font-display font-bold text-[#1a1a1a] mb-2 text-sm leading-snug">
                  {industry.title}
                </h3>
                <p className="text-xs text-[#555555] leading-relaxed mb-4">
                  {industry.description}
                </p>
                <div className="flex items-center gap-1 text-xs font-semibold text-[#6b2d8b] opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn more <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            )
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/industries"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#e0e0e6] text-[#1a1a1a] font-semibold text-sm hover:border-[#6b2d8b] hover:text-[#6b2d8b] transition-colors"
          >
            View All Industries
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
