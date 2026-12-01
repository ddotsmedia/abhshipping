import type { Metadata } from 'next'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Privacy Policy | ABH Shipping',
  description: 'Privacy Policy for ABH Shipping LLC — how we collect, use, and protect your personal data.',
}

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="pt-24">
        <section className="bg-[#0a0c10] py-20 px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <p className="text-[#e8c84a] text-sm font-semibold uppercase tracking-widest mb-4">Legal</p>
            <h1 className="font-display font-black text-4xl text-[#f0f2f5] mb-4">Privacy Policy</h1>
            <p className="text-[#8892a4]">Last updated: 1 November 2024</p>
          </div>
        </section>

        <section className="py-16 px-6 lg:px-8 bg-[#0a0c10]">
          <div className="max-w-3xl mx-auto prose prose-invert prose-sm prose-headings:font-display prose-headings:text-[#f0f2f5] prose-p:text-[#8892a4] prose-li:text-[#8892a4] prose-a:text-[#e8c84a]">
            <h2>1. Introduction</h2>
            <p>ABH Shipping LLC ("we", "us", "our") is committed to protecting the personal data of our customers, partners, and website visitors. This Privacy Policy explains how we collect, use, disclose, and safeguard your information in accordance with the UAE Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data (PDPL) and applicable data protection regulations.</p>

            <h2>2. Data We Collect</h2>
            <p>We collect personal data you provide directly to us, including:</p>
            <ul>
              <li>Name, email address, phone number, and company name when submitting enquiries, quotes, or contact forms</li>
              <li>Shipment details, cargo descriptions, and origin/destination information</li>
              <li>Tracking number queries and shipment search history</li>
              <li>Billing and payment information for account holders</li>
              <li>Communications records (emails, calls) relating to your shipments</li>
            </ul>
            <p>We also collect non-personal technical data automatically, including browser type, IP address, pages visited, and time spent on our website, via cookies and similar technologies.</p>

            <h2>3. How We Use Your Data</h2>
            <p>We use collected data to:</p>
            <ul>
              <li>Process freight bookings, track shipments, and provide logistics services</li>
              <li>Respond to quotation requests and customer enquiries</li>
              <li>Send transactional communications (booking confirmations, delivery notifications)</li>
              <li>Comply with customs, tax, and trade regulatory obligations</li>
              <li>Improve our website and service offerings through aggregated analytics</li>
              <li>Send occasional industry updates and service announcements (you may opt out at any time)</li>
            </ul>

            <h2>4. Data Sharing</h2>
            <p>We share personal data only as necessary to deliver our services:</p>
            <ul>
              <li><strong>Carriers and agents:</strong> Airlines, shipping lines, and destination agents require shipment and consignee data to fulfil deliveries.</li>
              <li><strong>Customs authorities:</strong> We are legally required to submit shipment and importer/exporter data to UAE Federal Customs Authority and destination country customs.</li>
              <li><strong>Technology providers:</strong> Cloud hosting, email, and analytics platforms operating under data processing agreements.</li>
            </ul>
            <p>We do not sell personal data to third parties for marketing purposes.</p>

            <h2>5. Data Retention</h2>
            <p>We retain personal data for as long as necessary to fulfil the purposes described in this policy, comply with legal obligations (UAE customs records must be retained for 5 years), and resolve disputes. When data is no longer required, we securely delete or anonymise it.</p>

            <h2>6. Your Rights</h2>
            <p>Under UAE PDPL you have the right to access, correct, or request deletion of your personal data. To exercise these rights, contact us at <a href="mailto:privacy@abhshipping.com">privacy@abhshipping.com</a>. We will respond within 30 days.</p>

            <h2>7. Cookies</h2>
            <p>Our website uses essential cookies for functionality, analytics cookies (anonymised) to understand usage, and optional preference cookies. You can control cookie settings via the cookie banner on your first visit or your browser settings.</p>

            <h2>8. Changes to This Policy</h2>
            <p>We may update this policy periodically. The "Last updated" date at the top of this page reflects the most recent revision. Continued use of our website or services after changes constitutes acceptance.</p>

            <h2>9. Contact</h2>
            <p>For privacy enquiries: <a href="mailto:privacy@abhshipping.com">privacy@abhshipping.com</a><br />
            ABH Shipping LLC, Dubai, United Arab Emirates</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
