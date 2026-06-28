import { Icon } from "@/components/icons"
import {
  Activity01Icon,
  Alert01Icon,
  Queue01Icon,
  HistoryIcon,
  BoltIcon,
  ServerStack01Icon,
  ArrowRight01Icon,
} from "@/components/icons"
import { cn } from "@/lib/utils"

const metricCards = [
  { label: "Events Published", value: "24,812", delta: "+8%", deltaOk: true },
  { label: "Executions", value: "24,601", delta: "+8%", deltaOk: true },
  { label: "Success Rate", value: "99.2%", delta: "STABLE", deltaOk: true },
  { label: "Avg Exec Time", value: "156ms", delta: "-12ms", deltaOk: true },
  { label: "Retries", value: "312", delta: "+3%", deltaOk: null },
  { label: "Failures", value: "42", delta: "-15%", deltaOk: false, highlight: true },
  { label: "Queue Depth", value: "8", delta: "low", deltaOk: true },
]

const recentExecutions = [
  { id: "mr_exec_7a92b", event: "USER_SIGNUP", workflow: "Welcome_Sequence_v2", status: "FAILED", duration: "156ms", ago: "2m ago" },
  { id: "mr_exec_8f11a", event: "ORDER_PLACED", workflow: "Transactional_Receipt", status: "COMPLETED", duration: "84ms", ago: "5m ago" },
  { id: "mr_exec_2d99x", event: "PASS_RESET", workflow: "Auth_Guardian_Flow", status: "RETRYING", duration: "--", ago: "12m ago" },
  { id: "mr_exec_c042p", event: "SUBSCRIPTION_EXP", workflow: "Churn_Prevention_v1", status: "SCHEDULED", duration: "--", ago: "In 4h" },
  { id: "mr_exec_bb921", event: "TICKET_UPDATE", workflow: "Support_Auto_Notify", status: "COMPLETED", duration: "210ms", ago: "22m ago" },
]

const failedActions = [
  { exec: "mr_exec_7a92b", action: "Notify Slack Webhook", error: "Connection Timeout (504)", ago: "2m ago" },
  { exec: "mr_exec_2d99x", action: "Send Email Action", error: "SMTP Auth Failed (535)", ago: "12m ago" },
  { exec: "mr_exec_f88qx", action: "HTTP POST / analytics.io", error: "DNS Resolution Failed", ago: "41m ago" },
]

const workerHealth = [
  { id: "worker-01", queue: "default", processed: 8412, status: "ACTIVE" },
  { id: "worker-02", queue: "critical", processed: 3291, status: "ACTIVE" },
  { id: "worker-03", queue: "default", processed: 0, status: "IDLE" },
]

const chartBars = [45, 52, 61, 58, 70, 65, 55, 82, 75, 90, 85, 78]

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    COMPLETED: "text-primary bg-primary/10 border-primary/20",
    FAILED: "text-error bg-error/10 border-error/20",
    RETRYING: "text-tertiary bg-tertiary/10 border-tertiary/20",
    SCHEDULED: "text-on-surface-variant bg-surface-container-high border-outline-variant",
  }
  return (
    <span className={cn("inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-[10px] font-bold tracking-wider uppercase font-mono", map[status] ?? map.SCHEDULED)}>
      <span className={cn("w-1.5 h-1.5 rounded-full", {
        "bg-primary": status === "COMPLETED",
        "bg-error": status === "FAILED",
        "bg-tertiary": status === "RETRYING",
        "bg-outline": status === "SCHEDULED",
      })} />
      {status}
    </span>
  )
}

export function DashboardPage() {
  return (
    <div className="p-6 space-y-6 max-w-[1600px]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight">Execution Health</h1>
          <p className="text-[13px] text-on-surface-variant mt-0.5 font-mono">Real-time orchestration overview · Auto-refresh every 10s</p>
        </div>
        <div className="flex bg-surface-container-low border border-outline-variant rounded p-0.5">
          {["LIVE", "1H", "24H", "7D"].map((t, i) => (
            <button key={t} className={cn("px-3 py-1 text-[11px] font-mono font-semibold rounded transition-colors",
              i === 0 ? "bg-secondary-container text-on-secondary-container" : "text-outline hover:text-on-surface"
            )}>{t}</button>
          ))}
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-7 gap-3">
        {metricCards.map((m) => (
          <div key={m.label} className={cn(
            "border rounded p-4 flex flex-col gap-2 hover:border-primary/40 transition-colors",
            m.highlight ? "border-error/30 bg-error/5" : "border-outline-variant"
          )}>
            <p className={cn("text-[10px] font-mono uppercase tracking-widest", m.highlight ? "text-error" : "text-outline")}>{m.label}</p>
            <span className={cn("text-[26px] font-semibold leading-none tracking-tight", m.highlight ? "text-error" : "text-on-surface")}>{m.value}</span>
            <span className={cn("text-[10px] font-mono px-1.5 py-0.5 rounded self-start",
              m.deltaOk === true ? "bg-primary/10 text-primary" :
              m.deltaOk === false ? "bg-error/10 text-error" :
              "bg-surface-container-high text-on-surface-variant"
            )}>{m.delta}</span>
          </div>
        ))}
      </div>

      {/* Charts + Side Panels */}
      <div className="grid grid-cols-12 gap-4">
        {/* Executions per minute chart */}
        <div className="col-span-8 border border-outline-variant rounded overflow-hidden">
          <div className="px-4 py-3 border-b border-outline-variant bg-surface-container-low flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Icon icon={Activity01Icon} size={14} className="text-primary" />
              <span className="text-[13px] font-medium">Executions / min</span>
            </div>
            <div className="flex items-center gap-4 text-[11px] text-outline font-mono">
              <span className="flex items-center gap-1.5"><span className="inline-block w-2 h-px bg-primary" /> Executions</span>
              <span className="flex items-center gap-1.5"><span className="inline-block w-2 h-px bg-outline" /> Failures</span>
            </div>
          </div>
          <div className="latency-grid-bg relative h-[220px] p-4">
            <div className="absolute inset-x-10 bottom-8 top-4 flex items-end justify-between gap-[2%]">
              {chartBars.map((h, i) => (
                <div key={i} className="flex-1 bg-primary/15 border-t border-primary hover:bg-primary/25 transition-colors cursor-pointer group relative" style={{ height: `${h}%` }}>
                  <div className="opacity-0 group-hover:opacity-100 absolute -top-7 left-1/2 -translate-x-1/2 bg-surface-container border border-outline-variant text-[10px] px-2 py-1 rounded whitespace-nowrap font-mono text-on-surface pointer-events-none">
                    {h * 3} exec
                  </div>
                </div>
              ))}
            </div>
            <div className="absolute bottom-2 left-10 right-4 flex justify-between text-[10px] text-outline font-mono">
              {["00:00","04:00","08:00","12:00","16:00","20:00","23:59"].map(t => <span key={t}>{t}</span>)}
            </div>
            <div className="absolute left-1 top-4 bottom-8 flex flex-col justify-between text-[10px] text-outline font-mono text-right">
              {["270","180","90","0"].map(v => <span key={v}>{v}</span>)}
            </div>
          </div>
        </div>

        {/* Queue + Worker */}
        <div className="col-span-4 flex flex-col gap-4">
          <div className="border border-outline-variant rounded p-4 space-y-4">
            <div className="flex items-center gap-2">
              <Icon icon={Queue01Icon} size={14} className="text-primary" />
              <span className="text-[13px] font-medium">Queue Health</span>
            </div>
            {[
              { label: "Main Buffer", load: 12, color: "bg-primary" },
              { label: "Retry Queue", load: 85, color: "bg-tertiary" },
              { label: "Dead Letter", load: 1, color: "bg-outline" },
            ].map((q) => (
              <div key={q.label} className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono uppercase tracking-wider">
                  <span className="text-on-surface-variant">{q.label}</span>
                  <span className={q.load > 50 ? "text-tertiary" : "text-primary"}>{q.load}%</span>
                </div>
                <div className="h-1 w-full bg-surface-container rounded-full overflow-hidden">
                  <div className={cn("h-full rounded-full", q.color)} style={{ width: `${q.load}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="border border-outline-variant rounded p-4 space-y-3 flex-1">
            <div className="flex items-center gap-2">
              <Icon icon={ServerStack01Icon} size={14} className="text-primary" />
              <span className="text-[13px] font-medium">Workers</span>
            </div>
            {workerHealth.map((w) => (
              <div key={w.id} className="flex items-center gap-3 py-1.5 border-b border-outline-variant/50 last:border-0">
                <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", w.status === "ACTIVE" ? "bg-green-400" : "bg-outline")} />
                <span className="font-mono text-[11px] text-primary flex-1">{w.id}</span>
                <span className="text-[10px] font-mono text-on-surface-variant">{w.queue}</span>
                <span className="text-[11px] font-mono text-on-surface">{w.processed.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Executions + Failed Actions */}
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-7 border border-outline-variant rounded overflow-hidden">
          <div className="px-4 py-3 border-b border-outline-variant bg-surface-container-low flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Icon icon={HistoryIcon} size={14} className="text-primary" />
              <span className="text-[13px] font-medium">Recent Executions</span>
            </div>
            <a href="/executions" className="text-[11px] text-primary font-mono hover:underline flex items-center gap-1">
              View all <Icon icon={ArrowRight01Icon} size={12} />
            </a>
          </div>
          <table className="w-full text-left">
            <thead className="border-b border-outline-variant">
              <tr>
                {["ID", "Event", "Workflow", "Status", "Duration", "Time"].map((h) => (
                  <th key={h} className="px-4 py-2.5 text-[10px] font-mono uppercase tracking-wider text-outline font-normal">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/40">
              {recentExecutions.map((r) => (
                <tr key={r.id} className="hover:bg-surface-container-high/30 transition-colors cursor-pointer">
                  <td className="px-4 py-3 font-mono text-[12px] text-primary">{r.id}</td>
                  <td className="px-4 py-3 font-mono text-[11px] text-on-surface-variant">{r.event}</td>
                  <td className="px-4 py-3 text-[13px] text-on-surface">{r.workflow}</td>
                  <td className="px-4 py-3"><StatusBadge status={r.status} /></td>
                  <td className="px-4 py-3 font-mono text-[12px] text-on-surface-variant">{r.duration}</td>
                  <td className="px-4 py-3 font-mono text-[11px] text-outline">{r.ago}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="col-span-5 flex flex-col gap-4">
          <div className="border border-error/20 rounded overflow-hidden bg-error/5 flex-1">
            <div className="px-4 py-3 border-b border-error/20 flex items-center gap-2">
              <Icon icon={Alert01Icon} size={14} className="text-error" />
              <span className="text-[13px] font-medium text-error">Failed Actions</span>
            </div>
            <div className="divide-y divide-outline-variant/30">
              {failedActions.map((f) => (
                <div key={f.exec} className="px-4 py-3 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-primary">{f.exec}</span>
                    <span className="font-mono text-[10px] text-outline">{f.ago}</span>
                  </div>
                  <p className="text-[12px] text-on-surface">{f.action}</p>
                  <p className="font-mono text-[10px] text-error bg-error/10 px-2 py-1 rounded border border-error/20">{f.error}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-outline-variant rounded p-4 space-y-3">
            <div className="flex items-center gap-2">
              <Icon icon={BoltIcon} size={14} className="text-primary" />
              <span className="text-[13px] font-medium">Top Events (24h)</span>
            </div>
            {[
              { name: "USER_SIGNUP", count: "8.2k", delta: "+12%" },
              { name: "ORDER_PLACED", count: "4.1k", delta: "+5%" },
              { name: "AUTH_MFA_SUCCESS", count: "2.9k", delta: "stable" },
            ].map((e) => (
              <div key={e.name} className="flex items-center gap-3">
                <div className="w-8 h-8 border border-outline-variant rounded flex items-center justify-center shrink-0">
                  <Icon icon={BoltIcon} size={13} className="text-on-surface-variant" />
                </div>
                <span className="font-mono text-[12px] flex-1 text-on-surface">{e.name}</span>
                <span className="text-[13px] font-semibold">{e.count}</span>
                <span className="text-[10px] font-mono text-primary">{e.delta}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
