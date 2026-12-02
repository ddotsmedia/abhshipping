'use client'

import { useState } from 'react'
import { ArrowRight, MessageCircle, Mail, Package, Clock, Shield } from 'lucide-react'
import { cn } from '@/lib/utils'

const WHATSAPP_NUMBER = '971529818073'
const EMAIL = 'info@abhshipping.com'

type Step = 1 | 2 | 3

const cargoTypes = [
  {
    id: 'commercial',
    icon: Package,
    label: 'Commercial goods',
    desc: 'Boxes, pallets, stock',
  },
  {
    id: 'project',
    icon: Shield,
    label: 'Project cargo',
    desc: 'Heavy and oversized',
  },
  {
    id: 'personal',
    icon: Clock,
    label: 'Personal move',
    desc: 'Packing and relocation',
  },
]

const priorities = [
  {
    id: 'balanced',
    label: 'A balanced plan',
    desc: 'Cost and timing',
  },
  {
    id: 'urgent',
    label: 'Time is critical',
    desc: 'Urgent requirements',
  },
  {
    id: 'care',
    label: 'Extra care',
    desc: 'Special handling needs',
  },
]

export function ShipmentPlannerSection() {
  const [step, setStep] = useState<Step>(1)
  const [cargo, setCargo] = useState('')
  const [priority, setPriority] = useState('')
  const [origin, setOrigin] = useState('')
  const [destination, setDestination] = useState('')

  const buildMessage = () => {
    const cargoLabel = cargoTypes.find((c) => c.id === cargo)?.label ?? cargo
    const priorityLabel = priorities.find((p) => p.id === priority)?.label ?? priority
    return `Hi ABH Shipping! I'd like to plan a shipment:\n\n• Cargo type: ${cargoLabel}\n• Priority: ${priorityLabel}\n• From: ${origin}\n• To: ${destination}\n\nPlease advise.`
  }

  const handleWhatsApp = () => {
    const msg = encodeURIComponent(buildMessage())
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank')
  }

  const handleEmail = () => {
    const subject = encodeURIComponent('Shipment Enquiry')
    const body = encodeURIComponent(buildMessage())
    window.open(`mailto:${EMAIL}?subject=${subject}&body=${body}`, '_blank')
  }

  return (
    <section className="py-24 bg-[#ffffff]">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-[#6b2d8b] uppercase tracking-widest mb-3">
            Get Started
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-extrabold text-[#1a1a1a]">
            Let's plan your next move.
          </h2>
          <p className="mt-4 text-[#555555] max-w-lg mx-auto">
            Answer three quick questions and we'll connect you with the right logistics solution.
          </p>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center gap-3 mb-10">
          {([1, 2, 3] as Step[]).map((s) => (
            <div key={s} className="flex items-center gap-3">
              <button
                onClick={() => s < step && setStep(s)}
                className={cn(
                  'w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all',
                  step === s
                    ? 'bg-[#5cb85c] text-[#ffffff]'
                    : step > s
                      ? 'bg-[#5cb85c]/30 text-[#6b2d8b] cursor-pointer'
                      : 'bg-[#f5f5f7] border border-[#e0e0e6] text-[#555555]',
                )}
              >
                {s}
              </button>
              {s < 3 && (
                <div
                  className={cn(
                    'w-16 h-0.5 rounded transition-all',
                    step > s ? 'bg-[#5cb85c]/50' : 'bg-[#e0e0e6]',
                  )}
                />
              )}
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-[#f5f5f7] border border-[#e0e0e6] p-8 lg:p-12">
          {/* Step 1 */}
          {step === 1 && (
            <div>
              <h3 className="font-display text-2xl font-bold text-[#1a1a1a] mb-2">
                What are you moving?
              </h3>
              <p className="text-[#555555] text-sm mb-8">Select the type that best fits your shipment.</p>
              <div className="grid sm:grid-cols-3 gap-4">
                {cargoTypes.map((ct) => {
                  const Icon = ct.icon
                  return (
                    <button
                      key={ct.id}
                      onClick={() => {
                        setCargo(ct.id)
                        setStep(2)
                      }}
                      className={cn(
                        'p-5 rounded-xl border text-left transition-all duration-200 hover:-translate-y-0.5',
                        cargo === ct.id
                          ? 'border-[#6b2d8b] bg-[#5cb85c]/5'
                          : 'border-[#e0e0e6] hover:border-[#6b2d8b]/50',
                      )}
                    >
                      <Icon className="w-6 h-6 text-[#6b2d8b] mb-3" />
                      <p className="font-semibold text-[#1a1a1a] text-sm mb-1">{ct.label}</p>
                      <p className="text-xs text-[#555555]">{ct.desc}</p>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div>
              <h3 className="font-display text-2xl font-bold text-[#1a1a1a] mb-2">
                What matters most?
              </h3>
              <p className="text-[#555555] text-sm mb-8">Help us understand your priorities.</p>
              <div className="grid sm:grid-cols-3 gap-4 mb-8">
                {priorities.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setPriority(p.id)
                      setStep(3)
                    }}
                    className={cn(
                      'p-5 rounded-xl border text-left transition-all duration-200 hover:-translate-y-0.5',
                      priority === p.id
                        ? 'border-[#6b2d8b] bg-[#5cb85c]/5'
                        : 'border-[#e0e0e6] hover:border-[#6b2d8b]/50',
                    )}
                  >
                    <p className="font-semibold text-[#1a1a1a] text-sm mb-1">{p.label}</p>
                    <p className="text-xs text-[#555555]">{p.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div>
              <h3 className="font-display text-2xl font-bold text-[#1a1a1a] mb-2">
                Where is it going?
              </h3>
              <p className="text-[#555555] text-sm mb-8">Enter the origin and destination.</p>
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <div>
                  <label className="block text-xs font-semibold text-[#555555] uppercase tracking-wider mb-2">
                    Origin (City / Country)
                  </label>
                  <input
                    type="text"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    placeholder="e.g. Dubai, UAE"
                    className="w-full px-4 py-3 rounded-xl bg-[#ebebef] border border-[#e0e0e6] text-[#1a1a1a] placeholder:text-[#555555] focus:outline-none focus:border-[#6b2d8b] text-sm transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#555555] uppercase tracking-wider mb-2">
                    Destination (City / Country)
                  </label>
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="e.g. London, UK"
                    className="w-full px-4 py-3 rounded-xl bg-[#ebebef] border border-[#e0e0e6] text-[#1a1a1a] placeholder:text-[#555555] focus:outline-none focus:border-[#6b2d8b] text-sm transition-colors"
                  />
                </div>
              </div>

              {/* Contact options */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleWhatsApp}
                  disabled={!origin.trim() || !destination.trim()}
                  className="flex-1 flex items-center justify-center gap-2.5 py-3.5 rounded-xl bg-[#25d366] text-white font-semibold text-sm hover:bg-[#1db954] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <MessageCircle className="w-5 h-5" />
                  Continue on WhatsApp
                </button>
                <button
                  onClick={handleEmail}
                  disabled={!origin.trim() || !destination.trim()}
                  className="flex-1 flex items-center justify-center gap-2.5 py-3.5 rounded-xl border border-[#e0e0e6] text-[#1a1a1a] font-semibold text-sm hover:border-[#6b2d8b] hover:text-[#6b2d8b] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Mail className="w-5 h-5" />
                  Send by Email
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Back button */}
        {step > 1 && (
          <div className="mt-4 text-center">
            <button
              onClick={() => setStep((s) => (s - 1) as Step)}
              className="text-sm text-[#555555] hover:text-[#1a1a1a] transition-colors"
            >
              ← Back
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
