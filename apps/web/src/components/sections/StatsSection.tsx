const stats = [
  { value: '50+', label: 'Countries Connected', description: 'Global network coverage' },
  { value: '200+', label: 'Logistics Partners', description: 'Worldwide agent network' },
  { value: '10K+', label: 'Successful Shipments', description: 'Delivered worldwide' },
  { value: '500+', label: 'Business Clients', description: 'Across all industries' },
  { value: '25+', label: 'Years of Experience', description: 'In global logistics' },
]

export function StatsSection() {
  return (
    <section className="bg-[#6b2d8b] py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-10">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-4xl lg:text-5xl font-extrabold text-[#5cb85c] mb-1">
                {stat.value}
              </div>
              <div className="font-semibold text-white mb-1">{stat.label}</div>
              <div className="text-sm text-purple-200">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
