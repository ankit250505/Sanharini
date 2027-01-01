"use client"

import { useEffect, useRef, useState } from "react"
import {
  CITY_LOCATIONS,
  INITIAL_CATEGORY_COUNTS,
  INITIAL_EVENTS,
  THREAT_CATEGORIES,
  type ThreatCategory,
  type ThreatEvent,
} from "@/lib/threat-data"

const VISIBLE_EVENT_COUNT = 6

export function useThreatSimulation() {
  const [events, setEvents] = useState<ThreatEvent[]>(INITIAL_EVENTS)
  const [categoryCounts, setCategoryCounts] = useState<Record<ThreatCategory, number>>(INITIAL_CATEGORY_COUNTS)
  const tickRef = useRef(0)

  useEffect(() => {
    const update = () => {
      if (document.hidden) return

      tickRef.current += 1
      const tick = tickRef.current
      const city = CITY_LOCATIONS[(tick * 7) % CITY_LOCATIONS.length]
      const category = THREAT_CATEGORIES[(tick * 5 + 2) % THREAT_CATEGORIES.length]
      const reportIncrement = 3 + ((tick * 11) % 17)
      const severities = ["Moderate", "High", "Critical", "Low"] as const
      const severity = severities[(tick * 3) % severities.length]

      const event: ThreatEvent = {
        id: `evt-${Date.now()}-${tick}`,
        cityId: city.id,
        category,
        reports: city.reports + ((tick * 9) % 41),
        severity,
        timestamp: new Date().toISOString(),
      }

      setEvents((current) => [event, ...current].slice(0, VISIBLE_EVENT_COUNT))
      setCategoryCounts((current) => ({
        ...current,
        [category]: current[category] + reportIncrement,
      }))
    }

    const interval = window.setInterval(update, 5000)
    return () => window.clearInterval(interval)
  }, [])

  return { events, categoryCounts }
}
