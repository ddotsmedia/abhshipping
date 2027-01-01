import type { Metadata } from 'next'
import { loadRows, summarize } from '@/lib/dashboard-data'
import { Card, Kpi, LineChart, Donut, HBars, VBars } from '@/components/dashboard/Charts'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Logistics Dashboard', robots: { index: false, follow: false } }

const money = (v: number) => (v >= 1e6 ? `$${(v / 1e6).toFixed(2)}M` : `$${Math.round(v).toLocaleString()}`)

export default async function DashboardPage() {
  const { rows, sample } = await loadRows()
  const s = summarize(rows)
  return (
    <main className="min-h-screen bg-[#21162a] px-4 py-8 text-[#e6dfe8] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-5">
        <header className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl font-extrabold text-white lg:text-4xl">
              Logistics <span className="text-[#bef359]">Analysis</span> Dashboard
            </h1>
            <p className="mt-1 text-[#bfb3c6]">Shipments. Performance. Cost. Delivery. · last 12 months</p>
          </div>
          {sample && (
            <span className="rounded-full bg-[#bef359] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#21162a]">
              Sample data — no shipments recorded yet
            </span>
          )}
        </header>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          <Kpi label="Total Shipments" value={s.total.toLocaleString()} />
          <Kpi label="On-Time Delivery" value={`${s.onTimePct.toFixed(1)}%`} />
          <Kpi label="Avg. Delivery Time" value={`${s.avgDays.toFixed(1)} Days`} />
          <Kpi label="Logistics Cost" value={money(s.totalCost)} />
          <Kpi label="Cost per Shipment" value={`$${s.costPer.toFixed(1)}`} />
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          <Card title="Shipment Volume Trend" className="lg:col-span-2">
            <LineChart labels={s.months.map((m) => m.label)} a={s.months.map((m) => m.shipped)} b={s.months.map((m) => m.delivered)} />
          </Card>
          <Card title="Delivery Performance">
            <Donut center={`${s.onTimePct.toFixed(1)}%`} sub="On-Time Delivery"
              data={[{ label: 'On-Time', value: s.onTimePct }, { label: 'Delayed', value: 100 - s.onTimePct }]} />
          </Card>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          <Card title="Logistics Cost by Mode">
            <Donut center={money(s.totalCost)} sub="Total Cost" data={s.modeCost} />
          </Card>
          <Card title="Shipments by Region"><HBars data={s.regions} /></Card>
          <Card title="Delivery Time Distribution"><VBars data={s.dist} /></Card>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          <Card title="Top Shipping Routes">
            <table className="w-full text-sm">
              <thead className="text-left text-[#9a8aa3]"><tr><th className="pb-2 font-medium">Route</th><th className="pb-2 text-right font-medium">Shipments</th><th className="pb-2 text-right font-medium">On-Time %</th></tr></thead>
              <tbody>
                {s.routes.map((r) => (
                  <tr key={r.route} className="border-t border-[#3d2d48]">
                    <td className="py-2">{r.route}</td>
                    <td className="py-2 text-right tabular-nums">{r.shipments.toLocaleString()}</td>
                    <td className="py-2 text-right tabular-nums">{r.onTime.toFixed(1)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
          <Card title="Key Insights">
            <ul className="space-y-2 text-sm">{s.insights.map((t) => <li key={t} className="flex gap-2"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#7ab91f]" />{t}</li>)}</ul>
          </Card>
          <Card title="Recommendations">
            <ul className="space-y-2 text-sm">{s.recs.map((t) => <li key={t} className="flex gap-2"><span className="text-[#bef359]">✓</span>{t}</li>)}</ul>
          </Card>
        </div>
      </div>
    </main>
  )
}
