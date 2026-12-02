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
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top info bar */}
      <div className="hidden lg:block bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-10 text-xs text-gray-600">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#6b2d8b]" />
                Jebel Ali Industrial Area 1, Dubai, UAE
              </span>
              <a href="mailto:info@abhshipping.com" className="flex items-center gap-1.5 hover:text-[#6b2d8b] transition-colors">
                <Mail className="w-3.5 h-3.5 text-[#6b2d8b]" />
                info@abhshipping.com
              </a>
              <a href="tel:+971529818073" className="flex items-center gap-1.5 hover:text-[#6b2d8b] transition-colors">
                <Phone className="w-3.5 h-3.5 text-[#6b2d8b]" />
                +971 529818073
              </a>
            </div>
            <div className="flex items-center gap-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-[#6b2d8b] transition-colors"><Facebook className="w-3.5 h-3.5" /></a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-[#6b2d8b] transition-colors"><Twitter className="w-3.5 h-3.5" /></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-[#6b2d8b] transition-colors"><Instagram className="w-3.5 h-3.5" /></a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-[#6b2d8b] transition-colors"><Linkedin className="w-3.5 h-3.5" /></a>
            </div>
          </div>
        </div>
      </div>

      {/* Main nav bar */}
      <div
        className={cn(
          'transition-all duration-300 bg-white border-b border-gray-200',
          scrolled && 'shadow-md',
        )}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0">
              {/* ABH logo using CSS — purple oval + green circle + text */}
              <div className="flex items-center gap-1.5">
                <div className="relative w-10 h-10">
                  <div className="absolute inset-0 rounded-full bg-[#6b2d8b] opacity-80" style={{ clipPath: 'ellipse(55% 70% at 50% 50%)' }} />
                  <div className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-[#7ec322]" />
                </div>
                <div className="leading-tight">
                  <div className="font-bold text-lg text-[#6b2d8b] leading-none">abh</div>
                  <div className="text-[9px] text-gray-500 leading-none tracking-wide font-medium">International<br/>Shipping</div>
                </div>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-gray-700 hover:text-[#6b2d8b] px-3 py-2 rounded transition-colors whitespace-nowrap"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Mobile toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 text-gray-600 hover:text-[#6b2d8b]"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 px-6 py-4 shadow-lg">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-700 font-medium py-2.5 border-b border-gray-100 hover:text-[#6b2d8b] transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 space-y-1 text-xs text-gray-500">
              <div className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" />+971 529818073</div>
              <div className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" />info@abhshipping.com</div>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
