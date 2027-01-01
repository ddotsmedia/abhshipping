export type Row = {
  mode: 'ROAD' | 'SEA' | 'AIR' | 'RAIL'
  region: string
  origin: string
  destination: string
  cost: number
  shippedAt: Date
  promisedAt: Date
  deliveredAt: Date | null
}

const DAY = 86_400_000
const MODES = ['ROAD', 'SEA', 'AIR', 'RAIL'] as const
const REGIONS = ['North America', 'Europe', 'Asia Pacific', 'Middle East', 'Latin America', 'Africa']
const ROUTES = [
  ['AE', 'GB', 'Europe'], ['CN', 'AE', 'Middle East'], ['AE', 'IN', 'Asia Pacific'],
  ['AE', 'US', 'North America'], ['BR', 'AE', 'Latin America'], ['AE', 'KE', 'Africa'],
  ['DE', 'AE', 'Europe'], ['AE', 'SA', 'Middle East'],
]

/** Deterministic sample rows, used only while the Shipment table is empty. */
export function sampleRows(): Row[] {
  let s = 7
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647)
  const now = Date.now()
  const rows: Row[] = []
  for (let i = 0; i < 1200; i++) {
    const m = Math.min(11, Math.floor(Math.sqrt(rnd()) * 12)) // later months busier
    const shippedAt = new Date(now - (11 - m) * 30 * DAY - rnd() * 28 * DAY)
    const [origin, destination, region] = ROUTES[Math.floor(rnd() * ROUTES.length)] as [string, string, string]
    const mode = MODES[rnd() < 0.5 ? 0 : rnd() < 0.5 ? 1 : rnd() < 0.6 ? 2 : 3]!
    const days = 1 + Math.floor(rnd() * 8)
    const promisedAt = new Date(shippedAt.getTime() + (days + 1) * DAY)
    const late = rnd() < 0.07
    const deliveredAt = shippedAt.getTime() + days * DAY < now
      ? new Date(shippedAt.getTime() + (days + (late ? 2 : 0)) * DAY) : null
    const base = { ROAD: 70, SEA: 120, AIR: 260, RAIL: 90 }[mode]
    rows.push({ mode, region, origin, destination, cost: Math.round(base * (0.7 + rnd() * 0.8)), shippedAt, promisedAt, deliveredAt })
  }
  return rows
}

export async function loadRows(): Promise<{ rows: Row[]; sample: boolean }> {
  const since = new Date(Date.now() - 365 * DAY)
  try {
    const { prisma } = await import('@/server/db')
    const rows = (await prisma.shipment.findMany({ where: { shippedAt: { gte: since } } })) as Row[]
    if (rows.length) return { rows, sample: false }
  } catch {
    /* table missing / DB down: fall through to sample so the page still renders */
  }
  return { rows: sampleRows(), sample: true }
}

export function summarize(rows: Row[]) {
  const total = rows.length
  const delivered = rows.filter((r) => r.deliveredAt)
  const onTime = delivered.filter((r) => r.deliveredAt! <= r.promisedAt)
  const pct = (a: number, b: number) => (b ? (a / b) * 100 : 0)
  const totalCost = rows.reduce((a, r) => a + r.cost, 0)
  const avgDays = delivered.length
    ? delivered.reduce((a, r) => a + (r.deliveredAt!.getTime() - r.shippedAt.getTime()) / DAY, 0) / delivered.length : 0

  const now = new Date()
  const months = Array.from({ length: 12 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - 11 + i, 1)
    return { key: `${d.getFullYear()}-${d.getMonth()}`, label: d.toLocaleString('en', { month: 'short' }), shipped: 0, delivered: 0 }
  })
  for (const r of rows) {
    const m = months.find((x) => x.key === `${r.shippedAt.getFullYear()}-${r.shippedAt.getMonth()}`)
    if (m) { m.shipped++; if (r.deliveredAt) m.delivered++ }
  }

  const modeCost = MODES.map((m) => ({ label: m[0] + m.slice(1).toLowerCase(), value: rows.filter((r) => r.mode === m).reduce((a, r) => a + r.cost, 0) }))
  const regions = REGIONS.map((label) => ({ label, value: rows.filter((r) => r.region === label).length })).sort((a, b) => b.value - a.value)
  const buckets = [['≤ 2 Days', 0, 2], ['3 – 4 Days', 2, 4], ['5 – 7 Days', 4, 7], ['> 7 Days', 7, 1e9]] as const
  const dts = delivered.map((r) => (r.deliveredAt!.getTime() - r.shippedAt.getTime()) / DAY)
  const dist = buckets.map(([label, lo, hi]) => ({ label, value: pct(dts.filter((d) => d > lo && d <= hi).length, dts.length) }))

  const rm = new Map<string, { n: number; ok: number; del: number }>()
  for (const r of rows) {
    const k = `${r.origin} → ${r.destination}`
    const e = rm.get(k) ?? { n: 0, ok: 0, del: 0 }
    e.n++
    if (r.deliveredAt) { e.del++; if (r.deliveredAt <= r.promisedAt) e.ok++ }
    rm.set(k, e)
  }
  const routes = [...rm].map(([route, e]) => ({ route, shipments: e.n, onTime: pct(e.ok, e.del) })).sort((a, b) => b.shipments - a.shipments).slice(0, 5)

  const topMode = [...modeCost].sort((a, b) => b.value - a.value)[0]
  const topDist = [...dist].sort((a, b) => b.value - a.value)[0]
  const slow = [...routes].sort((a, b) => a.onTime - b.onTime)[0]
  const insights = total ? [
    `On-time delivery is ${pct(onTime.length, delivered.length).toFixed(1)}% across ${delivered.length.toLocaleString()} delivered shipments.`,
    `Total logistics cost is $${(totalCost / 1e6).toFixed(2)}M ($${(totalCost / total).toFixed(1)} per shipment).`,
    topMode ? `${topMode.label} transport accounts for ${pct(topMode.value, totalCost).toFixed(1)}% of total cost.` : '',
    topDist ? `${topDist.label} is the most common delivery time (${topDist.value.toFixed(1)}%).` : '',
    regions[0] ? `${regions[0].label} has the highest shipment volume (${regions[0].value.toLocaleString()}).` : '',
  ].filter(Boolean) : []
  const recs = total ? [
    'Optimise routes to further reduce delivery time.',
    topMode ? `Negotiate better rates on ${topMode.label.toLowerCase()} freight, the largest cost line.` : '',
    regions[0] ? `Increase capacity for high-volume regions (${regions[0].label}).` : '',
    slow ? `Monitor ${slow.route} closely: lowest on-time rate (${slow.onTime.toFixed(1)}%).` : '',
  ].filter(Boolean) : []

  return {
    total, onTimePct: pct(onTime.length, delivered.length), avgDays, totalCost,
    costPer: total ? totalCost / total : 0, months, modeCost, regions, dist, routes, insights, recs,
  }
}
