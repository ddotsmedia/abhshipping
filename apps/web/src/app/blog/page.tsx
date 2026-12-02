import type { Metadata } from 'next'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react'

export const metadata: Metadata = {
  title: 'News & Insights | ABH Shipping',
  description: 'Logistics insights, industry news, and regulatory updates from the ABH Shipping team.',
}

const posts = [
  {
    slug: 'uae-customs-2024-updates',
    category: 'Regulatory',
    title: 'Key UAE Customs Regulation Changes Affecting Importers in 2024',
    excerpt: 'The Federal Customs Authority has introduced revised HS code classifications and updated duty rates for several commodity groups. Here\'s what UAE importers need to know.',
    date: 'Nov 20, 2024',
    readTime: '5 min read',
    featured: true,
  },
  {
    slug: 'jebel-ali-port-expansion',
    category: 'Infrastructure',
    title: 'Jebel Ali Port Expansion: What It Means for GCC Trade Volumes',
    excerpt: 'DP World\'s latest expansion at Jebel Ali adds 5.4 million TEU capacity. We break down how the new terminal affects shipping schedules and transit times.',
    date: 'Oct 31, 2024',
    readTime: '4 min read',
    featured: true,
  },
  {
    slug: 'cold-chain-pharma-uae',
    category: 'Cold Chain',
    title: 'Cold Chain Logistics for Pharmaceuticals: UAE Regulatory Overview',
    excerpt: 'With MOHAP tightening GDP compliance requirements, pharmaceutical shippers must ensure their logistics partners meet updated cold chain standards.',
    date: 'Oct 14, 2024',
    readTime: '6 min read',
    featured: false,
  },
  {
    slug: 'air-freight-rates-q4-2024',
    category: 'Market Update',
    title: 'Air Freight Rate Outlook: Q4 2024 Capacity Constraints and Pricing',
    excerpt: 'Belly capacity remains tight on UAE–Europe and UAE–Asia routes. We share our rate projections and advice on booking windows to protect your budget.',
    date: 'Oct 2, 2024',
    readTime: '3 min read',
    featured: false,
  },
  {
    slug: 'dangerous-goods-iata-2025',
    category: 'Compliance',
    title: 'IATA DGR 66th Edition: What Changes for Air Shipments in 2025',
    excerpt: 'The latest IATA Dangerous Goods Regulations edition introduces new lithium battery requirements and updated packaging specifications. Shippers must comply from January 1, 2025.',
    date: 'Sep 18, 2024',
    readTime: '5 min read',
    featured: false,
  },
  {
    slug: 'india-uae-cepa-benefits',
    category: 'Trade Agreements',
    title: 'Two Years of UAE–India CEPA: Duty Savings for Exporters',
    excerpt: 'The UAE–India Comprehensive Economic Partnership Agreement has now been in force for two years. We review the duty benefit utilisation rates and practical tips for maximising savings.',
    date: 'Sep 1, 2024',
    readTime: '7 min read',
    featured: false,
  },
]

const categories = ['All', 'Regulatory', 'Market Update', 'Cold Chain', 'Compliance', 'Trade Agreements', 'Infrastructure']

export default function BlogPage() {
  const featured = posts.filter(p => p.featured)
  const rest = posts.filter(p => !p.featured)

  return (
    <>
      <Header />
      <main className="pt-24">
        {/* Hero */}
        <section className="bg-[#ffffff] py-20 px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <p className="text-[#6b2d8b] font-semibold text-sm uppercase tracking-widest mb-4">News & Insights</p>
            <h1 className="font-display font-black text-4xl lg:text-5xl text-[#1a1a1a] mb-6 max-w-2xl">
              Logistics Intelligence from the UAE
            </h1>
            <p className="text-[#555555] text-lg max-w-xl leading-relaxed">
              Regulatory updates, market intelligence, and expert commentary from the ABH Shipping team.
            </p>
          </div>
        </section>

        {/* Categories */}
        <section className="bg-[#ffffff] border-b border-[#e0e0e6] px-6 lg:px-8 pb-6">
          <div className="max-w-7xl mx-auto flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${cat === 'All' ? 'bg-[#7ec322] text-[#ffffff]' : 'text-[#555555] border border-[#e0e0e6] hover:border-[#6b2d8b] hover:text-[#6b2d8b]'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        <section className="py-16 px-6 lg:px-8 bg-[#ffffff]">
          <div className="max-w-7xl mx-auto">
            {/* Featured */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
              {featured.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group p-8 rounded-2xl bg-[#f5f5f7] border border-[#e0e0e6] hover:border-[#6b2d8b]/40 transition-colors flex flex-col"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-semibold text-[#6b2d8b] bg-[#7ec322]/10 px-2.5 py-1 rounded-full flex items-center gap-1.5">
                      <Tag className="w-3 h-3" />{post.category}
                    </span>
                    <span className="text-xs text-[#555555] bg-[#e0e0e6] px-2.5 py-1 rounded-full">Featured</span>
                  </div>
                  <h2 className="font-display font-bold text-xl text-[#1a1a1a] mb-3 group-hover:text-[#6b2d8b] transition-colors leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-sm text-[#555555] leading-relaxed flex-1 mb-5">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-xs text-[#555555]">
                      <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{post.date}</span>
                      <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{post.readTime}</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#6b2d8b] group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>

            {/* Rest */}
            <div className="space-y-4">
              {rest.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col sm:flex-row gap-5 p-6 rounded-2xl bg-[#f5f5f7] border border-[#e0e0e6] hover:border-[#6b2d8b]/40 transition-colors"
                >
                  <div className="flex-1">
                    <span className="text-xs font-semibold text-[#6b2d8b] bg-[#7ec322]/10 px-2.5 py-1 rounded-full inline-flex items-center gap-1.5 mb-3">
                      <Tag className="w-3 h-3" />{post.category}
                    </span>
                    <h2 className="font-display font-bold text-lg text-[#1a1a1a] mb-2 group-hover:text-[#6b2d8b] transition-colors leading-snug">
                      {post.title}
                    </h2>
                    <p className="text-sm text-[#555555] leading-relaxed line-clamp-2">{post.excerpt}</p>
                  </div>
                  <div className="sm:text-right flex sm:flex-col justify-between sm:justify-start gap-4 items-center sm:items-end shrink-0">
                    <div className="text-xs text-[#555555] space-y-1">
                      <div className="flex items-center gap-1.5 sm:justify-end"><Calendar className="w-3.5 h-3.5" />{post.date}</div>
                      <div className="flex items-center gap-1.5 sm:justify-end"><Clock className="w-3.5 h-3.5" />{post.readTime}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#6b2d8b] group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
