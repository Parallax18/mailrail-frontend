import { Icon } from "@/components/icons"
import { Activity01Icon } from "@/components/icons"

const metricPanels = [
  {
    title: "Execution Rate",
    value: "240 / min",
    delta: "+8%",
    ok: true,
    bars: [30, 45, 28, 60, 55, 72, 48, 80, 65, 90, 78, 85],
  },
  {
    title: "Success Rate",
    value: "99.2%",
    delta: "STABLE",
    ok: true,
    bars: [92, 95, 97, 98, 99, 98, 99, 99, 99, 98, 99, 99],
  },
  {
    title: "Avg Latency",
    value: "156 ms",
    delta: "-12ms",
    ok: true,
    bars: [180, 165, 170, 160, 155, 158, 152, 150, 148, 156, 154, 156],
  },
  {
    title: "Failure Rate",
    value: "0.8%",
    delta: "+0.2%",
    ok: false,
    bars: [0.4, 0.5, 0.6, 0.7, 0.5, 0.8, 0.9, 1.0, 0.8, 0.7, 0.8, 0.8],
  },
]

export function MetricsPage() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-[22px] font-semibold tracking-tight">Metrics</h1>
        <p className="font-mono text-[12px] text-on-surface-variant mt-1">System-wide performance metrics across all executions.</p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {metricPanels.map((m) => (
          <div key={m.title} className="border border-outline-variant rounded p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-widest text-outline">{m.title}</span>
              <Icon icon={Activity01Icon} size={13} className="text-outline" />
            </div>
            <div>
              <span className="text-[26px] font-semibold leading-none tracking-tight">{m.value}</span>
              <span className={`ml-2 text-[10px] font-mono px-1.5 py-0.5 rounded ${m.ok ? "bg-primary/10 text-primary" : "bg-error/10 text-error"}`}>{m.delta}</span>
            </div>
            {/* Sparkline */}
            <div className="flex items-end gap-0.5 h-12">
              {m.bars.map((h, i) => {
                const max = Math.max(...m.bars)
                const pct = (h / max) * 100
                return (
                  <div key={i} className={`flex-1 rounded-sm ${m.ok ? "bg-primary/30" : "bg-error/30"}`} style={{ height: `${pct}%` }} />
                )
              })}
            </div>
            <p className="text-[10px] font-mono text-outline">Last 12 hours</p>
          </div>
        ))}
      </div>

      {/* Action rate by type */}
      <div className="border border-outline-variant rounded p-5 space-y-4">
        <h3 className="text-[13px] font-semibold">Action Success Rate by Type</h3>
        {[
          { label: "Send Email", rate: 99.8, count: 18420 },
          { label: "Webhook", rate: 96.2, count: 8102 },
          { label: "SSE", rate: 100, count: 4210 },
          { label: "Delay", rate: 100, count: 6320 },
          { label: "HTTP Request", rate: 91.4, count: 3108 },
          { label: "Slack", rate: 98.1, count: 1240 },
        ].map((a) => (
          <div key={a.label} className="flex items-center gap-4">
            <span className="text-[12px] text-on-surface-variant font-mono w-32 shrink-0">{a.label}</span>
            <div className="flex-1 h-1.5 bg-surface-container rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${a.rate >= 99 ? "bg-primary" : a.rate >= 95 ? "bg-tertiary" : "bg-error"}`}
                style={{ width: `${a.rate}%` }}
              />
            </div>
            <span className="font-mono text-[12px] text-on-surface w-12 text-right">{a.rate}%</span>
            <span className="font-mono text-[11px] text-outline w-16 text-right">{a.count.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
