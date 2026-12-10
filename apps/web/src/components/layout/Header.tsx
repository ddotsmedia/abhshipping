'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, MapPin, Mail, Phone, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/blog', label: 'News & Blogs' },
  { href: '/knowledge-center', label: 'Knowledge Center' },
  { href: '/careers', label: 'Career' },
  { href: '/contact', label: 'Contact Us' },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className="fixed top-3 left-0 right-0 z-50 px-3">
      <div
        className={cn(
          'mx-auto max-w-5xl rounded-2xl bg-[#f1efed]/95 backdrop-blur border border-white/60 transition-shadow',
          scrolled ? 'shadow-xl' : 'shadow-lg',
        )}
      >
        <div className="flex items-center gap-6 px-5 py-2.5">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="relative w-9 h-9">
              <div className="absolute left-0 top-0 w-6 h-8 rounded-[60%] bg-[#5f2065] rotate-[-20deg]" />
              <div className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-[#96d525]" />
            </div>
            <div className="leading-tight">
              <div className="font-bold text-lg text-[#5f2065] leading-none lowercase">abh</div>
              <div className="text-[8px] text-[#7ab91f] leading-none tracking-wide font-medium">International<br />Shipping</div>
            </div>
          </Link>

          <div className="hidden lg:flex flex-1 flex-col gap-1.5 min-w-0">
            {/* Info row */}
            <div className="flex items-center justify-between text-[10px] text-[#464646] border-b border-black/10 pb-1.5">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-[#5f2065]" />Jebel Ali Industrial Area 1, Dubai, UAE</span>
                <a href="mailto:info@abhshipping.com" className="flex items-center gap-1 hover:text-[#5f2065]"><Mail className="w-3 h-3 text-[#5f2065]" />info@abhshipping.com</a>
                <a href="tel:+971529818073" className="flex items-center gap-1 hover:text-[#5f2065]"><Phone className="w-3 h-3 text-[#5f2065]" />+971 529818073</a>
              </div>
              <div className="flex items-center gap-2.5 text-[#464646]">
                <Facebook className="w-3 h-3" /><Twitter className="w-3 h-3" /><Instagram className="w-3 h-3" /><Linkedin className="w-3 h-3" />
              </div>
            </div>
            {/* Nav row */}
            <nav className="flex items-center gap-5">
              {navLinks.map((link, i) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'text-[11px] font-medium whitespace-nowrap transition-colors hover:text-[#7ab91f]',
                    i === 0 ? 'text-[#7ab91f]' : 'text-[#464646]',
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden ml-auto p-2 text-[#464646] hover:text-[#5f2065]"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="lg:hidden px-5 pb-4 border-t border-black/10">
            <nav className="flex flex-col">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)}
                  className="text-[#464646] font-medium py-2.5 border-b border-black/5 hover:text-[#7ab91f]">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
