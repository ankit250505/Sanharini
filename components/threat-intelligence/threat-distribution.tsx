"use client"

import { BarChart3 } from "lucide-react"
import {
  CATEGORY_COLORS,
  THREAT_CATEGORIES,
  type ThreatCategory,
  type ThreatDistribution,
} from "@/lib/threat-data"

export function calculateDistribution(counts: Record<ThreatCategory, number>): ThreatDistribution[] {
  const total = THREAT_CATEGORIES.reduce((sum, category) => sum + counts[category], 0)
  const raw = THREAT_CATEGORIES.map((category) => {
    const exact = (counts[category] / total) * 100
    return { category, count: counts[category], exact, floor: Math.floor(exact), remainder: exact - Math.floor(exact) }
  })

  let remaining = 100 - raw.reduce((sum, item) => sum + item.floor, 0)
  const ranked = [...raw].sort((a, b) => b.remainder - a.remainder)
  const extras = new Set(ranked.slice(0, remaining).map((item) => item.category))

  return raw.map((item) => ({
    category: item.category,
    count: item.count,
    percentage: item.floor + (extras.has(item.category) ? 1 : 0),
    color: CATEGORY_COLORS[item.category],
  }))
}

export function ThreatDistribution({
  counts,
}: {
  counts: Record<ThreatCategory, number>
}) {
  const distribution = calculateDistribution(counts)

  return (
    <div className="rounded-2xl border border-black/[0.07] bg-white p-5">
      <div className="mb-5 flex items-center gap-2">
        <BarChart3 size={15} strokeWidth={1.5} aria-hidden="true" />
        <div>
          <h3 className="text-sm font-medium">Threat category distribution</h3>
          <p className="mt-1 text-[10px] tracking-wide text-black/40">SHARED SIMULATION DATA</p>
        </div>
      </div>

      <div className="space-y-3" role="list" aria-label="Simulated threat category percentages">
        {distribution.map((item) => (
          <div key={item.category} role="listitem">
            <div className="mb-1.5 flex items-center justify-between gap-3 text-[10px]">
              <span className="truncate text-black/60">{item.category}</span>
              <span className="shrink-0 font-mono text-black/50">{item.percentage}%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-black/[0.05]" aria-hidden="true">
              <div
                className="h-full rounded-full transition-[width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
