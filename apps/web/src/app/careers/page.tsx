import type { Metadata } from 'next'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { MapPin, Clock, ArrowRight, Users, TrendingUp, Globe, Heart } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Careers | ABH Shipping',
  description: 'Join our global logistics team. Explore career opportunities at ABH Shipping.',
}

const openings = [
  {
    title: 'Senior Freight Operations Manager',
    department: 'Operations',
    location: 'Dubai, UAE',
    type: 'Full-time',
    desc: 'Lead end-to-end freight operations across air, sea, and land modes for key client accounts.',
  },
  {
    title: 'Customs Clearance Specialist',
    department: 'Customs & Compliance',
    location: 'Abu Dhabi, UAE',
    type: 'Full-time',
    desc: 'Manage customs documentation, tariff classification, and regulatory compliance for UAE imports and exports.',
  },
  {
    title: 'Business Development Executive',
    department: 'Sales',
    location: 'Dubai, UAE',
    type: 'Full-time',
    desc: 'Identify and develop new client relationships across the GCC region, targeting mid-market and enterprise shippers.',
  },
  {
    title: 'Logistics Coordinator',
    department: 'Operations',
    location: 'Sharjah, UAE',
    type: 'Full-time',
    desc: 'Coordinate daily shipments, liaise with carriers and agents, track cargo and resolve exceptions.',
  },
  {
    title: 'Air Freight Sales Executive',
    department: 'Sales',
    location: 'Dubai, UAE',
    type: 'Full-time',
    desc: 'Drive revenue growth in air freight segment, managing airline relationships and client pricing.',
  },
  {
    title: 'Warehousing & Distribution Supervisor',
    department: 'Warehousing',
    location: 'Jebel Ali, Dubai',
    type: 'Full-time',
    desc: 'Oversee daily warehouse operations, inventory management, and distribution workflows at Jebel Ali facility.',
  },
]

const values = [
  { icon: Globe, title: 'Global Impact', desc: 'Work on shipments that move goods across 150+ countries daily.' },
  { icon: TrendingUp, title: 'Growth Culture', desc: 'Clear career progression paths with mentorship and training programmes.' },
  { icon: Users, title: 'Diverse Teams', desc: 'Work alongside 25+ nationalities in an inclusive, collaborative environment.' },
  { icon: Heart, title: 'People First', desc: 'Competitive packages, health benefits, and genuine work-life balance.' },
]

export default function CareersPage() {
  return (
    <>
      <Header />
      <main className="pt-24">
        {/* Hero */}
        <section className="bg-[#ffffff] py-20 px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <p className="text-[#6b2d8b] font-semibold text-sm uppercase tracking-widest mb-4">Careers</p>
            <h1 className="font-display font-black text-4xl lg:text-6xl text-[#1a1a1a] leading-tight mb-6 max-w-3xl">
              Build the Future of <span className="text-[#6b2d8b]">Global Logistics</span>
            </h1>
            <p className="text-[#555555] text-lg max-w-2xl leading-relaxed">
              Join a team that keeps the world's supply chains moving. We're growing fast and looking for logistics professionals who bring energy, expertise, and ambition.
            </p>
          </div>
        </section>

        {/* Why join us */}
        <section className="py-20 px-6 lg:px-8 bg-[#ffffff]">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-display font-bold text-2xl text-[#1a1a1a] mb-10">Why ABH Shipping?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((v) => {
                const Icon = v.icon
                return (
                  <div key={v.title} className="p-6 rounded-2xl bg-[#f5f5f7] border border-[#e0e0e6]">
                    <div className="w-10 h-10 rounded-xl bg-[#5cb85c]/10 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-[#6b2d8b]" />
                    </div>
                    <h3 className="font-display font-bold text-[#1a1a1a] mb-2">{v.title}</h3>
                    <p className="text-sm text-[#555555] leading-relaxed">{v.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Open roles */}
        <section className="py-20 px-6 lg:px-8 bg-[#f8f4fc]">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-display font-bold text-2xl text-[#1a1a1a] mb-10">Open Positions</h2>
            <div className="space-y-4">
              {openings.map((job) => (
                <div key={job.title} className="p-6 rounded-2xl bg-[#f5f5f7] border border-[#e0e0e6] hover:border-[#6b2d8b]/40 transition-colors group">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="text-xs font-semibold text-[#6b2d8b] bg-[#5cb85c]/10 px-2.5 py-1 rounded-full">
                          {job.department}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-lg text-[#1a1a1a] mb-2 group-hover:text-[#6b2d8b] transition-colors">
                        {job.title}
                      </h3>
                      <p className="text-sm text-[#555555] leading-relaxed mb-3">{job.desc}</p>
                      <div className="flex flex-wrap gap-4 text-xs text-[#555555]">
                        <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{job.location}</span>
                        <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{job.type}</span>
                      </div>
                    </div>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#5cb85c] text-[#ffffff] font-semibold text-sm hover:bg-[#4cae4c] transition-colors whitespace-nowrap self-start"
                    >
                      Apply Now <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 p-8 rounded-2xl bg-[#f5f5f7] border border-[#e0e0e6] text-center">
              <h3 className="font-display font-bold text-xl text-[#1a1a1a] mb-3">Don't see the right role?</h3>
              <p className="text-[#555555] mb-6">Send us your CV and we'll keep you in mind for future openings that match your profile.</p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#6b2d8b] text-[#6b2d8b] font-semibold text-sm hover:bg-[#5cb85c]/10 transition-colors"
              >
                Send Your CV <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
