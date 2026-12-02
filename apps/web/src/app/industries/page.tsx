import type { Metadata } from 'next'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { ArrowRight, Pill, Cpu, Car, Wheat, Shirt, Building2, Zap, Ship } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Industries We Serve | ABH Shipping',
  description: 'Specialist logistics solutions for pharmaceutical, automotive, electronics, FMCG, fashion, and more.',
}

const industries = [
  {
    slug: 'pharmaceutical',
    icon: Pill,
    title: 'Pharmaceutical & Healthcare',
    headline: 'GDP-Compliant Cold Chain from UAE to the World',
    desc: 'From temperature-controlled biologics to bulk API shipments, our pharma logistics team ensures end-to-end cold chain integrity, regulatory compliance, and GDP certification across all touchpoints.',
    highlights: ['IATA CEIV Pharma Certified', '2°C–8°C and 15°C–25°C storage', 'UAE MOHAP compliant', 'Serialisation & traceability', 'Bonded pharma warehousing'],
  },
  {
    slug: 'automotive',
    icon: Car,
    title: 'Automotive & Spare Parts',
    headline: 'Just-In-Time Delivery for Automotive Supply Chains',
    desc: 'We handle new vehicle roll-on/roll-off (RoRo) shipments, spare parts air freight, and bulk automotive components for manufacturers, dealers, and aftermarket distributors across the Middle East and Africa.',
    highlights: ['RoRo & enclosed vehicle transport', 'JIT spare parts air freight', 'Bonded warehousing for fast dispatch', 'HS tariff classification support', 'OEM & aftermarket specialists'],
  },
  {
    slug: 'electronics',
    icon: Cpu,
    title: 'Electronics & Technology',
    headline: 'Secure, High-Value Electronics Freight Management',
    desc: 'High-value electronics require specialist handling, security protocols, and insurance arrangements. Our electronics logistics team manages EOL and new product launches with speed and precision.',
    highlights: ['Tamper-evident security seals', 'High-value cargo declaration', 'Anti-static packaging compliance', 'Battery (DG Class 9) expertise', 'Expedited air freight options'],
  },
  {
    slug: 'fmcg-food',
    icon: Wheat,
    title: 'FMCG & Food',
    headline: 'Fresh and Ambient Supply Chains at Scale',
    desc: 'From perishable food imports to ambient FMCG distribution across UAE retail networks, we provide humidity-controlled storage, cold chain transport, and customs clearance for UAE Ministry of Climate Change (MoCCAE) regulated commodities.',
    highlights: ['MoCCAE food import certification', 'Fresh produce reefer transport', 'HALAL logistics capability', 'Ambient & chilled warehousing', 'Retail distribution fulfilment'],
  },
  {
    slug: 'fashion-retail',
    icon: Shirt,
    title: 'Fashion & Retail',
    headline: 'Season-Critical Deliveries for Retail Supply Chains',
    desc: 'Speed-to-market is everything in fashion. We provide fast-track air freight options, garment-on-hanger (GoH) handling, and efficient customs clearance for fashion brands entering UAE and GCC markets.',
    highlights: ['Garment-on-hanger (GoH) handling', 'Fast-track air freight', 'UAE retailer distribution', 'Duty drawback management', 'Returns logistics'],
  },
  {
    slug: 'construction-energy',
    icon: Building2,
    title: 'Construction & Energy',
    headline: 'Heavy Lift and Project Cargo Expertise',
    desc: 'Large construction projects, oil & gas equipment, and energy infrastructure require specialist project cargo management. We plan, permit, and execute oversized and over-dimensional cargo movements from origin to site.',
    highlights: ['Oversized & overweight permits', 'Heavy lift coordination', 'Oil & gas equipment handling', 'Route surveys & escorts', 'Multi-modal project logistics'],
  },
]

export default function IndustriesPage() {
  return (
    <>
      <Header />
      <main className="pt-24">
        {/* Hero */}
        <section className="bg-[#ffffff] py-20 px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <p className="text-[#6b2d8b] font-semibold text-sm uppercase tracking-widest mb-4">Industries</p>
            <h1 className="font-display font-black text-4xl lg:text-6xl text-[#1a1a1a] leading-tight mb-6 max-w-3xl">
              Specialist Logistics for <span className="text-[#6b2d8b]">Every Sector</span>
            </h1>
            <p className="text-[#555555] text-lg max-w-2xl leading-relaxed">
              General freight experience isn't enough. We've built dedicated teams with deep commodity knowledge for the industries that matter most to UAE trade.
            </p>
          </div>
        </section>

        {/* Industries grid */}
        <section className="py-20 px-6 lg:px-8 bg-[#ffffff]">
          <div className="max-w-7xl mx-auto space-y-8">
            {industries.map((ind, idx) => {
              const Icon = ind.icon
              const isEven = idx % 2 === 0
              return (
                <div key={ind.slug} className="rounded-2xl bg-[#f5f5f7] border border-[#e0e0e6] overflow-hidden hover:border-[#6b2d8b]/30 transition-colors group">
                  <div className={`flex flex-col lg:flex-row ${isEven ? '' : 'lg:flex-row-reverse'} gap-0`}>
                    {/* Info panel */}
                    <div className="flex-1 p-8 lg:p-10">
                      <div className="w-12 h-12 rounded-xl bg-[#5cb85c]/10 flex items-center justify-center mb-5">
                        <Icon className="w-6 h-6 text-[#6b2d8b]" />
                      </div>
                      <p className="text-xs font-semibold text-[#6b2d8b] uppercase tracking-widest mb-2">{ind.title}</p>
                      <h2 className="font-display font-bold text-2xl text-[#1a1a1a] mb-4 group-hover:text-[#6b2d8b] transition-colors">
                        {ind.headline}
                      </h2>
                      <p className="text-sm text-[#555555] leading-relaxed mb-6">{ind.desc}</p>
                      <Link
                        href="/quote"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#5cb85c] text-[#ffffff] font-semibold text-sm hover:bg-[#4cae4c] transition-colors"
                      >
                        Get a Quote <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>

                    {/* Highlights panel */}
                    <div className="lg:w-72 bg-[#ffffff]/50 border-t lg:border-t-0 border-l-0 lg:border-l border-[#e0e0e6] p-8 lg:p-10">
                      <p className="text-xs font-semibold text-[#555555] uppercase tracking-widest mb-4">Key Capabilities</p>
                      <ul className="space-y-3">
                        {ind.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2.5 text-sm text-[#1a1a1a]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#5cb85c] mt-2 shrink-0" />
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-6 lg:px-8 bg-[#f8f4fc]">
          <div className="max-w-4xl mx-auto text-center">
            <Ship className="w-12 h-12 text-[#6b2d8b] mx-auto mb-6" />
            <h2 className="font-display font-black text-3xl lg:text-4xl text-[#1a1a1a] mb-5">
              Don't see your industry?
            </h2>
            <p className="text-[#555555] text-lg mb-8 max-w-xl mx-auto">
              We handle all commodity types. Contact our team to discuss your specific logistics requirements.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#5cb85c] text-[#ffffff] font-bold text-base hover:bg-[#4cae4c] transition-colors"
            >
              Talk to an Expert <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
