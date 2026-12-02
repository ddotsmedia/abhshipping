const stats = [
  { value: '50+', label: 'Countries Connected', description: 'Global network coverage' },
  { value: '200+', label: 'Logistics Partners', description: 'Worldwide agent network' },
  { value: '10K+', label: 'Successful Shipments', description: 'Delivered worldwide' },
  { value: '500+', label: 'Business Clients', description: 'Across all industries' },
  { value: '25+', label: 'Years of Experience', description: 'In global logistics' },
]

export function StatsSection() {
  return (
    <section className="bg-[#1c2230] border-y border-[#2a3347] py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-10">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-4xl lg:text-5xl font-extrabold text-[#e8c84a] mb-1">
                {stat.value}
              </div>
              <div className="font-semibold text-[#f0f2f5] mb-1">{stat.label}</div>
              <div className="text-sm text-[#8892a4]">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
