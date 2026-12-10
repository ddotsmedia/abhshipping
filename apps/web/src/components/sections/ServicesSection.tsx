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
    <section className="py-20 bg-[#21162a]">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[10px] font-semibold text-white/80 uppercase tracking-wider mb-3">
              ABH International Shipping · Service Explorer
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-white leading-tight">
              One Partner.<br />
              <span className="text-[#7ab91f]">Every Way Forward.</span>
            </h2>
          </div>
          <p className="text-[10px] text-white/60 max-w-[10rem]">
            Different cargo. Different priorities. Find your way to move.
          </p>
        </div>

        {/* Feature card */}
        <div className="rounded-xl bg-[#291d32] border border-[#58465d] overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 lg:p-10">
              <p className="text-[9px] uppercase tracking-wider text-white/50 mb-4">{active.label}</p>
              <h3 className="font-display text-2xl font-bold text-white mb-3">{active.headline}</h3>
              <p className="text-white/60 text-xs leading-relaxed mb-5">{active.description}</p>
              <ul className="flex flex-wrap gap-2 mb-6">
                {active.points.slice(0, 3).map((point) => (
                  <li key={point} className="px-3 py-1 rounded-full border border-white/30 text-[10px] text-white/90">
                    {point}
                  </li>
                ))}
              </ul>
              <Link href={active.href} className="inline-flex items-center gap-2 text-xs font-semibold text-white border-b-2 border-[#7ab91f] pb-0.5">
                Explore {active.label.toLowerCase()}
                <ArrowRight className="w-3.5 h-3.5 text-[#7ab91f]" />
              </Link>
            </div>
            <div className="hidden lg:flex items-center justify-center bg-gradient-to-br from-[#3a2a47] to-[#1b1223] min-h-[16rem]">
              {(() => {
                const Icon = active.icon
                return <Icon className="w-28 h-28 text-[#7ab91f] opacity-40" strokeWidth={1} />
              })()}
            </div>
          </div>
        </div>

        {/* Tab buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const on = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex items-center justify-between gap-2 px-4 py-2.5 rounded-lg text-[11px] font-semibold border transition-colors',
                  on
                    ? 'bg-[#bef359] border-[#bef359] text-[#21162a]'
                    : 'bg-transparent border-[#58465d] text-white/80 hover:border-[#7ab91f]',
                )}
              >
                <span className="flex items-center gap-2"><Icon className="w-3.5 h-3.5" />{tab.label}</span>
                <ArrowRight className="w-3 h-3 -rotate-45" />
              </button>
            )
          })}
        </div>

        {/* Secondary services */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <span className="text-[10px] text-white/50">Something more specialised?</span>
          <div className="flex flex-wrap gap-4">
            {secondaryServices.map((s) => (
              <Link key={s.href} href={s.href} className="text-[10px] text-white underline underline-offset-4 hover:text-[#7ab91f]">
                {s.label} ↗
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
