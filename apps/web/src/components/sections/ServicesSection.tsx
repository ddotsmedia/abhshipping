'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight, Ship, Plane, Truck, Warehouse } from 'lucide-react'
import { cn } from '@/lib/utils'

const tabs = [
  {
    id: 'sea',
    label: 'Sea Freight',
    icon: Ship,
    headline: 'Full-Service Ocean Freight',
    description:
      'Connecting you to global markets through comprehensive sea freight solutions. We handle everything from documentation to delivery.',
    points: [
      'Full Container Loads (FCL)',
      'Less than Container Loads (LCL)',
      'International freight forwarding',
      'Port-to-port and door-to-door',
    ],
    href: '/services/sea-freight',
  },
  {
    id: 'air',
    label: 'Air Freight',
    icon: Plane,
    headline: 'Fast, Reliable Air Cargo',
    description:
      'Time-critical shipments handled with precision. Express and standard air freight across all major global airports.',
    points: [
      'Express and standard air cargo',
      'Door-to-door delivery worldwide',
      'Temperature-sensitive cargo',
      'Dangerous goods handling (IATA)',
    ],
    href: '/services/air-freight',
  },
  {
    id: 'land',
    label: 'Land Transport',
    icon: Truck,
    headline: 'GCC & Regional Road Freight',
    description:
      'Efficient overland transport across the UAE, GCC, and Middle East with a modern fleet and dedicated route management.',
    points: [
      'UAE and GCC road freight',
      'Full truck load (FTL) and groupage',
      'Temperature-controlled vehicles',
      'Cross-border customs support',
    ],
    href: '/services/land-transport',
  },
  {
    id: 'warehousing',
    label: 'Warehousing',
    icon: Warehouse,
    headline: 'Secure Storage & Distribution',
    description:
      'Modern warehousing in Dubai with full inventory management, pick-and-pack fulfilment, and last-mile distribution.',
    points: [
      'Secure bonded and free-zone storage',
      'Inventory management system',
      'Pick-and-pack fulfilment',
      'Last-mile UAE distribution',
    ],
    href: '/services/warehousing',
  },
]

const secondaryServices = [
  { label: 'Project Logistics', href: '/services/project-cargo' },
  { label: 'Customs Clearance', href: '/services/customs' },
  { label: 'Chemical Warehousing', href: '/services/hazardous-warehousing' },
  { label: 'Packing & Moving', href: '/services/packing-moving' },
]

export function ServicesSection() {
  const [activeTab, setActiveTab] = useState('sea')
  const active = tabs.find((t) => t.id === activeTab)!

  return (
    <section className="py-24 bg-[#0a0c10]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-[#e8c84a] uppercase tracking-widest mb-3">
            What We Do
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-extrabold text-[#f0f2f5]">
            One partner. Every way forward.
          </h2>
          <p className="mt-4 text-[#8892a4] max-w-xl mx-auto">
            From a single pallet to complex supply chains, we have the network and expertise to
            move it.
          </p>
        </div>

        {/* Tab buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200',
                  activeTab === tab.id
                    ? 'bg-[#e8c84a] text-[#0a0c10]'
                    : 'bg-[#1c2230] border border-[#2a3347] text-[#8892a4] hover:border-[#e8c84a] hover:text-[#f0f2f5]',
                )}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Tab content */}
        <div className="rounded-2xl bg-[#1c2230] border border-[#2a3347] p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="font-display text-3xl font-extrabold text-[#f0f2f5] mb-4">
                {active.headline}
              </h3>
              <p className="text-[#8892a4] leading-relaxed mb-8">{active.description}</p>
              <ul className="space-y-3 mb-10">
                {active.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#e8c84a] shrink-0" />
                    <span className="text-[#f0f2f5] text-sm">{point}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={active.href}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#e8c84a] text-[#0a0c10] font-semibold text-sm hover:bg-[#f0d46a] transition-colors"
              >
                Learn more
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            {/* Visual placeholder */}
            <div className="hidden lg:flex items-center justify-center">
              {(() => {
                const Icon = active.icon
                return (
                  <div className="w-48 h-48 rounded-full bg-[#252d3d] border border-[#2a3347] flex items-center justify-center">
                    <Icon className="w-24 h-24 text-[#e8c84a] opacity-30" strokeWidth={1} />
                  </div>
                )
              })()}
            </div>
          </div>
        </div>

        {/* Secondary services */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {secondaryServices.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#2a3347] bg-[#1c2230] text-sm text-[#8892a4] hover:border-[#e8c84a] hover:text-[#e8c84a] transition-colors"
            >
              {s.label}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
