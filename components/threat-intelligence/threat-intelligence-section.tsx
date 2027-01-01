"use client"

import { useEffect, useRef, useState } from "react"
import { RevealText } from "@/components/reveal-text"
import { useThreatSimulation } from "@/hooks/use-threat-simulation"
import type { ThreatEvent } from "@/lib/threat-data"
import { IndiaThreatMap } from "./india-threat-map"
import { ThreatFeed } from "./threat-feed"
import { ThreatDistribution } from "./threat-distribution"

export function ThreatIntelligenceSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [selectedCityId, setSelectedCityId] = useState<string | null>(null)
  const { events, categoryCounts } = useThreatSimulation()

  useEffect(() => {
    const element = sectionRef.current
    if (!element) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.08 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const handleEventSelect = (event: ThreatEvent) => {
    setSelectedCityId(event.cityId)
  }

  return (
    <section
      ref={sectionRef}
      id="threat-intelligence"
      aria-label="India cyber threat intelligence"
      className="scroll-mt-24 border-t border-black/[0.06] px-6 py-32 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-6xl">
        <div
          className="mb-12 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)",
          }}
        >
          <span className="inline-flex rounded-full bg-current/5 px-3 py-1 text-sm tracking-wide">
            Threat Intelligence
          </span>
          <RevealText className="mt-5 text-balance text-4xl font-light leading-[1.05] tracking-tight md:text-5xl">
            India cyber threat landscape
          </RevealText>
          <div className="mt-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-pretty text-lg font-light leading-relaxed md:text-xl">
                Live Scam Activity Map
              </p>
              <p className="mt-2 max-w-xl text-pretty text-sm leading-relaxed text-black/55">
                A simulated view of representative regional scam activity and threat patterns across India.
              </p>
            </div>
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#C58A3A]/25 bg-[#C58A3A]/[0.06] px-3 py-1.5 text-[11px] text-[#805A2A]">
              <span className="size-1.5 rounded-full bg-[#C58A3A]" aria-hidden="true" />
              Simulation — Data is illustrative, not real-time.
            </div>
          </div>
        </div>

        <div
          className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1.9fr)_minmax(300px,1fr)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(28px)",
            transitionDelay: visible ? "120ms" : "0ms",
          }}
        >
          <IndiaThreatMap selectedCityId={selectedCityId} onSelectCity={setSelectedCityId} />
          <div className="flex min-w-0 flex-col gap-3">
            <ThreatFeed
              events={events}
              selectedCityId={selectedCityId}
              onSelectEvent={handleEventSelect}
            />
            <ThreatDistribution counts={categoryCounts} />
          </div>
        </div>
      </div>
    </section>
  )
}
