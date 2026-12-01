import type { Metadata } from 'next'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Terms of Service | ABH Shipping',
  description: 'Terms and conditions governing the use of ABH Shipping LLC services.',
}

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="pt-24">
        <section className="bg-[#0a0c10] py-20 px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <p className="text-[#e8c84a] text-sm font-semibold uppercase tracking-widest mb-4">Legal</p>
            <h1 className="font-display font-black text-4xl text-[#f0f2f5] mb-4">Terms of Service</h1>
            <p className="text-[#8892a4]">Last updated: 1 November 2024</p>
          </div>
        </section>

        <section className="py-16 px-6 lg:px-8 bg-[#0a0c10]">
          <div className="max-w-3xl mx-auto prose prose-invert prose-sm prose-headings:font-display prose-headings:text-[#f0f2f5] prose-p:text-[#8892a4] prose-li:text-[#8892a4] prose-a:text-[#e8c84a]">
            <h2>1. Acceptance of Terms</h2>
            <p>By using the services of ABH Shipping LLC ("ABH", "we", "us") or by accessing our website at abhshipping.com, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree, please do not use our services.</p>

            <h2>2. Services</h2>
            <p>ABH Shipping provides international freight forwarding, customs clearance, warehousing, and related logistics services. All services are subject to a separate service agreement or booking confirmation. These Terms govern the general relationship and use of our digital platforms.</p>

            <h2>3. Freight Forwarding Liability</h2>
            <p>ABH Shipping acts as a freight forwarder and agent on behalf of shippers. Our liability is governed by applicable international conventions including the Warsaw Convention (air), Hague-Visby Rules (sea), and CMR Convention (road transport), and is limited to the lesser of the declared value or the applicable per-kg or per-unit limits under those conventions unless higher declared value cover is purchased.</p>
            <p>ABH is not liable for delays, loss, or damage caused by events beyond our reasonable control including weather, port congestion, strikes, government action, or customs authority decisions.</p>

            <h2>4. Shipper Responsibilities</h2>
            <p>As shipper, you are responsible for:</p>
            <ul>
              <li>Accurate and complete declaration of cargo contents, weight, dimensions, and value</li>
              <li>Compliance with applicable export control, sanctions, and prohibited goods regulations</li>
              <li>Providing correct and complete customs documentation</li>
              <li>Ensuring cargo is properly packed and labelled for the mode of transport</li>
              <li>Obtaining any required export licences prior to shipment</li>
            </ul>

            <h2>5. Prohibited Goods</h2>
            <p>ABH Shipping will not handle shipments containing: narcotics or illegal substances, counterfeit goods, weapons or munitions without proper licensing, goods subject to international sanctions, or any item prohibited by UAE law or the laws of the destination country.</p>

            <h2>6. Payment Terms</h2>
            <p>Freight charges are due as specified in the booking confirmation. For account customers, standard terms are 30 days net from invoice date. ABH reserves the right to exercise a lien over cargo for unpaid freight charges.</p>

            <h2>7. Website Use</h2>
            <p>The tracking tool, quote form, and other digital tools on abhshipping.com are provided for convenience. While we aim for accuracy, tracking data is sourced from carriers and agents and may not reflect real-time status. Quotes generated online are indicative and subject to confirmation.</p>

            <h2>8. Intellectual Property</h2>
            <p>All content on this website, including text, graphics, logos, and software, is the property of ABH Shipping LLC and protected under UAE intellectual property law. Unauthorised reproduction is prohibited.</p>

            <h2>9. Governing Law</h2>
            <p>These Terms are governed by the laws of the United Arab Emirates. Any disputes shall be subject to the exclusive jurisdiction of the courts of Dubai, UAE.</p>

            <h2>10. Changes</h2>
            <p>We may update these Terms at any time. The current version is always available at abhshipping.com/terms. Continued use of our services constitutes acceptance of the updated Terms.</p>

            <h2>11. Contact</h2>
            <p>For legal enquiries: <a href="mailto:legal@abhshipping.com">legal@abhshipping.com</a><br />
            ABH Shipping LLC, Dubai, United Arab Emirates</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
