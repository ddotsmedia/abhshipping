const stats = [
  { value: '20+', label: 'Countries Connected' },
  { value: '30+', label: 'Global Logistics Partners' },
  { value: '14K+', label: 'Successful Shipments' },
  { value: '1K+', label: 'Business Clients' },
  { value: '10+', label: 'Years of Logistics Experience' },
]

export function StatsSection() {
  return (
    <section className="bg-[#21162a] pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <p className="text-[10px] font-semibold text-white/80 uppercase tracking-wider mb-4">
          Why Work With ABH?
        </p>
        <h2 className="font-display text-3xl lg:text-4xl font-bold text-white leading-tight mb-12 max-w-3xl">
          A Trusted Logistics <span className="text-[#7ab91f]">Partner</span> Built Around Reliability,{' '}
          <span className="text-[#7ab91f]">Precision &amp; On-Time</span> Delivery
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-3xl lg:text-4xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-[11px] font-semibold text-white/90 leading-snug">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
