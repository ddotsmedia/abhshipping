import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#ffffff] flex items-center justify-center px-6">
        <div className="text-center">
          <p className="font-display text-8xl font-extrabold text-[#6b2d8b] opacity-30">404</p>
          <h1 className="font-display text-3xl font-extrabold text-[#1a1a1a] mt-2 mb-4">Page Not Found</h1>
          <p className="text-[#555555] mb-8">This shipment seems to have gone off-route.</p>
          <Link href="/" className="px-6 py-3 rounded-xl bg-[#5cb85c] text-[#ffffff] font-semibold hover:bg-[#4cae4c] transition-colors">
            Back to Home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
