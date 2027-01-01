"use client"

import { useState } from "react"
import { MapPin } from "lucide-react"
import { CITY_LOCATIONS, SEVERITY_COLORS, type ThreatSeverity } from "@/lib/threat-data"
import { ThreatLegend } from "./threat-legend"

export function projectIndiaPoint(latitude: number, longitude: number) {
  return {
    left: ((50 + (longitude - 68) * 15.5) / 560) * 100,
    top: ((30 + (37 - latitude) * 17.5) / 620) * 100,
  }
}

function markerSize(severity: ThreatSeverity) {
  if (severity === "Critical") return 18
  if (severity === "High") return 15
  if (severity === "Moderate") return 12
  return 9
}

export function IndiaThreatMap({
  selectedCityId,
  onSelectCity,
}: {
  selectedCityId: string | null
  onSelectCity: (cityId: string) => void
}) {
  const [hoveredCityId, setHoveredCityId] = useState<string | null>(null)

  return (
    <div className="rounded-2xl border border-black/[0.07] bg-white p-4 md:p-6">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-light text-black/55">Geographic activity</p>
          <p className="mt-1 text-xs text-black/40">Illustrative hotspot locations</p>
        </div>
        <ThreatLegend />
      </div>

      <div className="relative mx-auto w-full max-w-[560px]" role="group" aria-label="Interactive India cyber threat map">
        <div className="relative aspect-[560/620] w-full overflow-hidden rounded-xl border border-black/[0.06] bg-[#F8F7F3]">
          <img
            src="/maps/india.svg"
            alt="Outline map of India"
            className="absolute inset-0 h-full w-full object-contain"
            draggable={false}
          />

          {CITY_LOCATIONS.map((city) => {
            const point = projectIndiaPoint(city.latitude, city.longitude)
            const size = markerSize(city.severity)
            const active = selectedCityId === city.id || hoveredCityId === city.id
            const tooltipVisible = hoveredCityId === city.id || selectedCityId === city.id

            return (
              <div
                key={city.id}
                className="absolute z-10"
                style={{ left: `${point.left}%`, top: `${point.top}%`, transform: "translate(-50%, -50%)" }}
              >
                <button
                  type="button"
                  onMouseEnter={() => setHoveredCityId(city.id)}
                  onMouseLeave={() => setHoveredCityId(null)}
                  onFocus={() => setHoveredCityId(city.id)}
                  onBlur={() => setHoveredCityId(null)}
                  onClick={() => onSelectCity(city.id)}
                  aria-label={`${city.name}, ${city.region}. ${city.category}. ${city.reports} simulated reports. ${city.severity} severity.`}
                  className="relative flex items-center justify-center rounded-full outline-none transition-transform duration-300 hover:scale-125 focus-visible:ring-2 focus-visible:ring-black/30 focus-visible:ring-offset-2"
                  style={{
                    width: active ? size + 4 : size,
                    height: active ? size + 4 : size,
                    backgroundColor: SEVERITY_COLORS[city.severity],
                    boxShadow: active ? `0 0 0 5px ${SEVERITY_COLORS[city.severity]}22` : "0 1px 4px rgba(0,0,0,0.12)",
                  }}
                >
                  <span
                    className="absolute rounded-full border opacity-60"
                    style={{
                      inset: -5,
                      borderColor: SEVERITY_COLORS[city.severity],
                      animation: "threat-pulse 2.8s cubic-bezier(0.16,1,0.3,1) infinite",
                    }}
                    aria-hidden="true"
                  />
                </button>

                {tooltipVisible && (
                  <div className="pointer-events-none absolute bottom-[calc(100%+10px)] left-1/2 z-30 w-52 -translate-x-1/2 rounded-xl border border-black/[0.08] bg-white px-3 py-2.5 text-left shadow-[0_10px_30px_rgba(0,0,0,0.10)] animate-[feed-enter_180ms_cubic-bezier(0.16,1,0.3,1)]">
                    <div className="flex items-center gap-1.5 text-xs font-medium">
                      <MapPin size={12} strokeWidth={1.5} aria-hidden="true" />
                      {city.name}
                    </div>
                    <p className="mt-1 text-[10px] text-black/45">{city.region}</p>
                    <p className="mt-2 text-[11px] leading-relaxed text-black/70">{city.category}</p>
                    <div className="mt-2 flex items-center justify-between text-[10px] text-black/50">
                      <span>{city.reports} simulated reports</span>
                      <span>{city.severity}</span>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <p className="mt-3 text-center text-[10px] tracking-wide text-black/35">
          Geography: Natural Earth / India geometry adapted for illustration
        </p>
      </div>
    </div>
  )
}
