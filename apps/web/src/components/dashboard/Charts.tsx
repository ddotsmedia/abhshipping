// Dependency-free SVG charts (server-rendered). Colours: ABH green / purple / neutrals.
const C = ['#7ab91f', '#5f2065', '#a58bb0', '#d5e8a8']

export function Card({ title, children, className = '' }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl border border-[#58465d] bg-[#291d32] p-5 ${className}`}>
      <h2 className="mb-4 font-display text-base font-bold text-white">{title}</h2>
      {children}
    </section>
  )
}

export function Kpi({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="rounded-2xl border border-[#58465d] bg-[#291d32] p-5">
      <p className="text-sm text-[#bfb3c6]">{label}</p>
      <p className="mt-1 font-display text-3xl font-extrabold text-[#bef359]">{value}</p>
      {hint && <p className="mt-1 text-xs text-[#9a8aa3]">{hint}</p>}
    </div>
  )
}

export function LineChart({ labels, a, b }: { labels: string[]; a: number[]; b: number[] }) {
  const W = 640, H = 220, L = 40, B = 24, T = 10
  const max = Math.max(1, ...a, ...b)
  const top = Math.ceil(max / 4 / 10) * 10 * 4 || 4
  const x = (i: number) => L + (i * (W - L - 8)) / Math.max(1, labels.length - 1)
  const y = (v: number) => T + (H - T - B) * (1 - v / top)
  const path = (s: number[]) => s.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${y(v)}`).join(' ')
  return (
    <div>
      <div className="mb-2 flex gap-4 text-xs text-[#bfb3c6]">
        <span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-[#bef359]" />Shipments</span>
        <span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-[#a58bb0]" />Delivered</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Monthly shipments and deliveries">
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <line x1={L} x2={W - 8} y1={y((top * i) / 4)} y2={y((top * i) / 4)} stroke="#3d2d48" />
            <text x={L - 6} y={y((top * i) / 4) + 4} textAnchor="end" fontSize="10" fill="#9a8aa3">{Math.round((top * i) / 4)}</text>
          </g>
        ))}
        <path d={`${path(a)} L${x(a.length - 1)},${y(0)} L${x(0)},${y(0)} Z`} fill="#7ab91f" opacity=".12" />
        <path d={path(b)} fill="none" stroke="#a58bb0" strokeWidth="2" />
        <path d={path(a)} fill="none" stroke="#bef359" strokeWidth="2.5" />
        {labels.map((l, i) => <text key={i} x={x(i)} y={H - 6} textAnchor="middle" fontSize="10" fill="#9a8aa3">{l}</text>)}
      </svg>
    </div>
  )
}

export function Donut({ data, center, sub, fmt = (v: number) => `${v.toFixed(1)}%` }: {
  data: { label: string; value: number }[]; center: string; sub: string; fmt?: (v: number) => string
}) {
  const sum = data.reduce((a, d) => a + d.value, 0) || 1
  const r = 52, c = 2 * Math.PI * r
  let off = 0
  return (
    <div className="flex flex-wrap items-center gap-6">
      <svg viewBox="0 0 140 140" className="h-40 w-40 shrink-0" role="img" aria-label={sub}>
        <circle cx="70" cy="70" r={r} fill="none" stroke="#3d2d48" strokeWidth="18" />
        {data.map((d, i) => {
          const len = (d.value / sum) * c
          const el = <circle key={d.label} cx="70" cy="70" r={r} fill="none" stroke={C[i % C.length]} strokeWidth="18"
            strokeDasharray={`${len} ${c - len}`} strokeDashoffset={-off} transform="rotate(-90 70 70)" />
          off += len
          return el
        })}
        <text x="70" y="68" textAnchor="middle" fontSize="18" fontWeight="800" fill="#fff">{center}</text>
        <text x="70" y="84" textAnchor="middle" fontSize="9" fill="#bfb3c6">{sub}</text>
      </svg>
      <ul className="min-w-0 flex-1 space-y-2 text-sm text-[#e6dfe8]">
        {data.map((d, i) => (
          <li key={d.label} className="flex items-center justify-between gap-3">
            <span><i className="mr-2 inline-block h-3 w-3 rounded" style={{ background: C[i % C.length] }} />{d.label}</span>
            <span className="tabular-nums text-[#bfb3c6]">{fmt((d.value / sum) * 100)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function HBars({ data }: { data: { label: string; value: number }[] }) {
  const max = Math.max(1, ...data.map((d) => d.value))
  return (
    <ul className="space-y-3 text-sm">
      {data.map((d) => (
        <li key={d.label} className="grid grid-cols-[7rem_1fr_3rem] items-center gap-3">
          <span className="truncate text-[#e6dfe8]">{d.label}</span>
          <span className="h-3 rounded bg-[#3d2d48]"><span className="block h-3 rounded bg-[#7ab91f]" style={{ width: `${(d.value / max) * 100}%` }} /></span>
          <span className="text-right tabular-nums text-[#bfb3c6]">{d.value.toLocaleString()}</span>
        </li>
      ))}
    </ul>
  )
}

export function VBars({ data }: { data: { label: string; value: number }[] }) {
  const max = Math.max(1, ...data.map((d) => d.value))
  return (
    <div className="flex h-48 items-end gap-4">
      {data.map((d) => (
        <div key={d.label} className="flex flex-1 flex-col items-center justify-end gap-1">
          <span className="text-xs font-semibold text-[#e6dfe8]">{d.value.toFixed(1)}%</span>
          <div className="w-full rounded-t bg-[#7ab91f]" style={{ height: `${Math.max(2, (d.value / max) * 130)}px` }} />
          <span className="text-center text-[11px] text-[#9a8aa3]">{d.label}</span>
        </div>
      ))}
    </div>
  )
}
