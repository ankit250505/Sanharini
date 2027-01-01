"use client"

import { Activity } from "lucide-react"
import { CITY_LOCATIONS, SEVERITY_COLORS, type ThreatEvent } from "@/lib/threat-data"

function formatIST(timestamp: string) {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date(timestamp))
  } catch {
    return "00:00:00"
  }
}

export function ThreatFeed({
  events,
  selectedCityId,
  onSelectEvent,
}: {
  events: ThreatEvent[]
  selectedCityId: string | null
  onSelectEvent: (event: ThreatEvent) => void
}) {
  return (
    <div className="rounded-2xl border border-black/[0.07] bg-white p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Activity size={15} strokeWidth={1.5} aria-hidden="true" />
            <h3 className="text-sm font-medium">Active threat feed</h3>
          </div>
          <p className="mt-1 text-[10px] tracking-wide text-black/40">SIMULATED · IST</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/[0.04] px-2.5 py-1 text-[10px] text-black/50">
          <span className="size-1.5 rounded-full bg-[#71805A] animate-pulse" aria-hidden="true" />
          Updating
        </span>
      </div>

      <div className="flex flex-col gap-1.5" role="list" aria-label="Simulated active threats">
        {events.map((event, index) => {
          const city = CITY_LOCATIONS.find((item) => item.id === event.cityId)
          if (!city) return null
          const active = selectedCityId === city.id

          return (
            <button
              key={event.id}
              type="button"
              role="listitem"
              onClick={() => onSelectEvent(event)}
              className="group flex min-h-[68px] w-full items-center gap-3 rounded-xl border border-transparent px-2.5 py-2 text-left transition-all duration-300 hover:border-black/[0.07] hover:bg-[#F8F7F3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20"
              style={{
                backgroundColor: active ? "#F8F7F3" : undefined,
                borderColor: active ? "rgba(0,0,0,0.10)" : undefined,
                animation: `feed-enter 420ms cubic-bezier(0.16,1,0.3,1) ${index * 35}ms both`,
              }}
              aria-pressed={active}
            >
              <span
                className="size-2 shrink-0 rounded-full"
                style={{ backgroundColor: SEVERITY_COLORS[event.severity] }}
                aria-label={`${event.severity} severity`}
              />
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-2">
                  <span className="truncate text-xs font-medium">{city.name}</span>
                  <span className="shrink-0 font-mono text-[10px] text-black/35">{formatIST(event.timestamp)} IST</span>
                </span>
                <span className="mt-1 block truncate text-[11px] text-black/55">{event.category}</span>
                <span className="mt-1 block text-[10px] text-black/40">{city.region} · {event.reports} simulated reports</span>
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
