import { SEVERITY_COLORS, type ThreatSeverity } from "@/lib/threat-data"

const SEVERITIES: ThreatSeverity[] = ["Critical", "High", "Moderate", "Low"]

export function ThreatLegend() {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2" aria-label="Severity legend">
      {SEVERITIES.map((severity) => (
        <span key={severity} className="inline-flex items-center gap-2 text-[11px] text-black/55">
          <span
            className="size-2.5 rounded-full"
            style={{ backgroundColor: SEVERITY_COLORS[severity] }}
            aria-hidden="true"
          />
          {severity}
        </span>
      ))}
    </div>
  )
}
