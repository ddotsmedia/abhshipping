'use client'

import { useState } from 'react'
import type { Metadata } from 'next'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import Link from 'next/link'

const faqs = [
  {
    category: 'Shipping & Freight',
    items: [
      {
        q: 'What countries do you ship to?',
        a: 'We provide freight forwarding services to over 150 countries worldwide. Our primary corridors include UAE ↔ India, UAE ↔ China, UAE ↔ Europe, UAE ↔ Africa, and GCC regional transport. Contact us for specific country coverage.',
      },
      {
        q: 'What is the minimum shipment weight for air freight?',
        a: 'There is no strict minimum weight for air freight, but shipments under 45kg are typically charged at a per-kg rate. Larger consignments (45kg, 100kg, 300kg, 500kg+) qualify for break-point rates, which we calculate automatically in your quote.',
      },
      {
        q: 'How long does sea freight take from Dubai to India?',
        a: 'Transit times from Jebel Ali (Dubai) to major Indian ports are typically: Mumbai (JNPT) 5–7 days, Nhava Sheva 5–7 days, Chennai 10–12 days, Cochin 7–9 days. These are vessel transit times; allow additional days for customs clearance.',
      },
      {
        q: 'Can you handle dangerous goods (DG)?',
        a: "Yes. We handle IATA and IMDG classified dangerous goods for both air and sea freight. Our team is trained in DG documentation (Shipper's Declaration, MSDS), labelling, and regulatory compliance. Contact us with the UN number and class before booking.",
      },
    ],
  },
  {
    category: 'Tracking & Visibility',
    items: [
      {
        q: 'How do I track my shipment?',
        a: 'Use our online tracking tool at abhshipping.com/tracking. Enter your ABH tracking number (format: ABH-YYYY-XXXXXX) or the carrier\'s AWB/Bill of Lading number. You can also receive proactive status updates by email — ask your operations contact to enable them.',
      },
      {
        q: 'My tracking number is not found. What should I do?',
        a: 'Allow up to 4 hours after your booking confirmation for tracking to activate. If it still shows no results, check for typos, or contact your dedicated operations manager. Tracking for LCL sea freight activates once cargo is consolidated at the origin CFS.',
      },
    ],
  },
  {
    category: 'Customs & Documentation',
    items: [
      {
        q: 'What documents are needed for UAE import customs clearance?',
        a: 'Standard UAE import documents include: Commercial Invoice (attested where required), Packing List, Bill of Lading or Airway Bill, Certificate of Origin, and any product-specific permits (food, pharma, chemicals). Our customs team will advise on specifics based on your commodity.',
      },
      {
        q: 'Do you handle UAE Customs (Federal Customs Authority) eDAS declarations?',
        a: 'Yes. We are registered agents on the UAE Federal Customs Authority\'s eDAS system and all Emirates\' customs portals (Dubai Trade, ADJCP for Abu Dhabi, Sharjah Customs). We manage all customs declarations on your behalf.',
      },
      {
        q: 'What is a Certificate of Origin and when do I need it?',
        a: 'A Certificate of Origin (CoO) certifies the country where goods were manufactured. It is required for preferential duty rates under trade agreements (e.g., Greater Arab Free Trade Area), for certain commodities, and by some destination countries. We can arrange non-preferential CoOs through UAE Chamber of Commerce.',
      },
    ],
  },
  {
    category: 'Pricing & Quotes',
    items: [
      {
        q: 'How quickly can I receive a freight quote?',
        a: 'Standard quotes are returned within 2–4 business hours for air and sea freight. Project cargo and special commodity quotes may require 24–48 hours. Use our online quote form for the fastest response.',
      },
      {
        q: 'What is included in your freight rate?',
        a: 'Our quotes clearly itemise: freight charges, origin handling, destination charges, fuel surcharges, and security surcharges. Customs duties, VAT, and local delivery at destination are listed separately. We do not apply hidden fees — the quote you receive is what you pay.',
      },
      {
        q: 'Do you offer credit terms?',
        a: 'Yes, we offer 30-day net payment terms to qualified business customers following a credit assessment. New customers typically begin on prepayment or immediate-on-delivery terms. Contact our accounts team to apply for credit.',
      },
    ],
  },
  {
    category: 'Warehousing',
    items: [
      {
        q: 'Where are your warehouses located?',
        a: 'We operate bonded and general warehousing in Jebel Ali Free Zone (JAFZA), Dubai Investment Park, and Khalifa Industrial Zone (KIZAD) in Abu Dhabi. Our facilities support storage, pick-and-pack, labelling, and cross-docking operations.',
      },
      {
        q: 'Can you store temperature-controlled or pharma cargo?',
        a: 'Yes. Our Jebel Ali facility has GDP-compliant cold chain storage at +2°C to +8°C and +15°C to +25°C ranges. We are IATA CEIV Pharma certified for pharmaceutical cold chain handling.',
      },
    ],
  },
]

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border border-[#e0e0e6] rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left px-6 py-5 flex items-start justify-between gap-4 hover:bg-[#f5f5f7]/50 transition-colors"
      >
        <span className="font-semibold text-[#1a1a1a] text-sm leading-relaxed">{q}</span>
        <ChevronDown className={cn('w-5 h-5 text-[#555555] shrink-0 mt-0.5 transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <div className="px-6 pb-6 text-sm text-[#555555] leading-relaxed border-t border-[#e0e0e6] pt-4">
          {a}
        </div>
      )}
    </div>
  )
}

export default function FaqPage() {
  return (
    <>
      <Header />
      <main className="pt-24">
        <section className="bg-[#ffffff] py-20 px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <p className="text-[#6b2d8b] font-semibold text-sm uppercase tracking-widest mb-4">FAQ</p>
            <h1 className="font-display font-black text-4xl lg:text-5xl text-[#1a1a1a] mb-6 max-w-2xl">
              Frequently Asked Questions
            </h1>
            <p className="text-[#555555] text-lg max-w-xl leading-relaxed">
              Everything you need to know about shipping, customs, and logistics with ABH.
            </p>
          </div>
        </section>

        <section className="py-16 px-6 lg:px-8 bg-[#ffffff]">
          <div className="max-w-4xl mx-auto space-y-12">
            {faqs.map((section) => (
              <div key={section.category}>
                <h2 className="font-display font-bold text-lg text-[#6b2d8b] mb-5 uppercase tracking-widest text-sm">
                  {section.category}
                </h2>
                <div className="space-y-3">
                  {section.items.map((item) => (
                    <FaqItem key={item.q} q={item.q} a={item.a} />
                  ))}
                </div>
              </div>
            ))}

            <div className="p-8 rounded-2xl bg-[#f5f5f7] border border-[#e0e0e6] text-center">
              <h3 className="font-display font-bold text-xl text-[#1a1a1a] mb-3">Still have questions?</h3>
              <p className="text-[#555555] mb-6">Our team is available 24/7 to assist with any logistics enquiry.</p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#5cb85c] text-[#ffffff] font-semibold text-sm hover:bg-[#4cae4c] transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
