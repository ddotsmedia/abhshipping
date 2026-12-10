import Link from 'next/link'
import { Ship, Mail, Phone, MapPin } from 'lucide-react'

const services = [
  { href: '/services/sea-freight', label: 'Sea Freight Forwarding' },
  { href: '/services/air-freight', label: 'Air Freight Forwarding' },
  { href: '/services/land-transport', label: 'Land Transportation' },
  { href: '/services/warehousing', label: 'Warehousing & Distribution' },
  { href: '/services/hazardous-warehousing', label: 'Hazardous Chemical Warehousing' },
  { href: '/services/project-cargo', label: 'Project Logistics' },
  { href: '/services/packing-moving', label: 'Packing & Moving' },
  { href: '/services/customs', label: 'Customs Clearance' },
]

const company = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/blog', label: 'News & Blogs' },
  { href: '/careers', label: 'Career' },
  { href: '/contact', label: 'Contact Us' },
]

export function Footer() {
  return (
    <footer className="bg-[#21162a] border-t border-purple-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#7ab91f] flex items-center justify-center">
                <Ship className="w-4 h-4 text-[#ffffff]" strokeWidth={2.5} />
              </div>
              <span className="font-display font-bold text-xl text-white">
                ABH <span className="text-[#5f2065]">Shipping</span>
              </span>
            </Link>
            <p className="text-sm text-purple-200 leading-relaxed mb-5 italic">
              Smart logistics, Seamless delivery.
            </p>

            {/* UAE Office */}
            <div className="mb-5">
              <p className="text-xs font-bold text-[#5f2065] uppercase tracking-wider mb-2">
                UAE Office
              </p>
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm text-purple-200">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>2F, Five Star Warehouses, Jebel Ali Industrial Area-1, Dubai, UAE</span>
                </div>
                <a
                  href="tel:+971529818073"
                  className="flex items-center gap-2 text-sm text-purple-200 hover:text-[#7ab91f] transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  +971 52 981 8073
                </a>
                <a
                  href="tel:+97142736422"
                  className="flex items-center gap-2 text-sm text-purple-200 hover:text-[#7ab91f] transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  +971 4 273 6422
                </a>
              </div>
            </div>

            {/* India Office */}
            <div className="mb-5">
              <p className="text-xs font-bold text-[#5f2065] uppercase tracking-wider mb-2">
                India Office
              </p>
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm text-purple-200">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    ABH Business Center, HIM Building, Kappur, Near Koonamoochi, Thrithala Circle,
                    Palakkad District, Kerala, India
                  </span>
                </div>
                <a
                  href="tel:+917356323289"
                  className="flex items-center gap-2 text-sm text-purple-200 hover:text-[#7ab91f] transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  +91 73563 23289
                </a>
                <a
                  href="tel:+914662080161"
                  className="flex items-center gap-2 text-sm text-purple-200 hover:text-[#7ab91f] transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  +91 466 208 0161
                </a>
              </div>
            </div>

            <a
              href="mailto:info@abhshipping.com"
              className="flex items-center gap-2 text-sm text-purple-200 hover:text-[#7ab91f] transition-colors"
            >
              <Mail className="w-4 h-4 shrink-0" />
              info@abhshipping.com
            </a>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-2.5">
              {services.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-purple-200 hover:text-[#7ab91f] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-display font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-2.5">
              {company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-purple-200 hover:text-[#7ab91f] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/tracking"
                  className="text-sm text-purple-200 hover:text-[#7ab91f] transition-colors"
                >
                  Track Shipment
                </Link>
              </li>
              <li>
                <Link
                  href="/quote"
                  className="text-sm text-purple-200 hover:text-[#7ab91f] transition-colors"
                >
                  Get a Quote
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-sm text-purple-200 hover:text-[#7ab91f] transition-colors"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-purple-200 hover:text-[#7ab91f] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sm text-purple-200 hover:text-[#7ab91f] transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-purple-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-purple-200">
            © {new Date().getFullYear()} ABH International Shipping LLC. All rights reserved.
          </p>
          <p className="text-xs text-purple-200">Licensed by UAE Ministry of Economy</p>
        </div>
      </div>
    </footer>
  )
}
