import type { Metadata } from 'next'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { ContactForm } from '@/components/forms/ContactForm'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with ABH Shipping. Our team is available 24/7 for freight inquiries.',
}

const info = [
  { icon: Phone, label: 'UAE Phone', value: '+971 52 981 8073', href: 'tel:+971529818073' },
  { icon: Phone, label: 'UAE Landline', value: '+971 4 273 6422', href: 'tel:+97142736422' },
  { icon: Phone, label: 'India Phone', value: '+91 73563 23289', href: 'tel:+917356323289' },
  { icon: Mail, label: 'Email', value: 'info@abhshipping.com', href: 'mailto:info@abhshipping.com' },
  { icon: MapPin, label: 'UAE Office', value: '2F, Five Star Warehouses, Jebel Ali Industrial Area-1, Dubai, UAE', href: null },
  { icon: MapPin, label: 'India Office', value: 'ABH Business Center, HIM Building, Kappur, Palakkad District, Kerala, India', href: null },
  { icon: Clock, label: 'Hours', value: 'Sun–Thu 8am–6pm | 24/7 Support Line', href: null },
]

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#ffffff] pt-24 pb-20">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-[#6b2d8b] uppercase tracking-widest mb-3">Get in Touch</p>
            <h1 className="font-display text-4xl lg:text-5xl font-extrabold text-[#1a1a1a]">Contact Us</h1>
            <p className="mt-4 text-[#555555]">Our logistics experts are ready to help with your shipping needs.</p>
          </div>

          <div className="grid lg:grid-cols-5 gap-10">
            {/* Info */}
            <div className="lg:col-span-2 space-y-4">
              {info.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4 p-5 rounded-2xl bg-[#f5f5f7] border border-[#e0e0e6]">
                  <div className="w-10 h-10 rounded-lg bg-[#7ec322]/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#6b2d8b]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#555555] mb-0.5">{label}</p>
                    {href ? (
                      <a href={href} className="text-[#1a1a1a] font-medium hover:text-[#6b2d8b] transition-colors text-sm">{value}</a>
                    ) : (
                      <p className="text-[#1a1a1a] font-medium text-sm">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
