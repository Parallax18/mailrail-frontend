import { Icon } from "@/components/icons"
import { RefreshIcon, Alert01Icon } from "@/components/icons"

const queues = [
  { name: "default", depth: 8, processing: 3, failed: 0, rate: "240/min", workers: 2, status: "healthy" },
  { name: "critical", depth: 2, processing: 1, failed: 0, rate: "48/min", workers: 1, status: "healthy" },
  { name: "retry", depth: 142, processing: 8, failed: 12, rate: "18/min", workers: 2, status: "degraded" },
  { name: "dead-letter", depth: 31, processing: 0, failed: 31, rate: "0/min", workers: 0, status: "error" },
]

export function QueuesPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight">Queues</h1>
          <p className="font-mono text-[12px] text-on-surface-variant mt-1">Message queue depths and throughput across all workers.</p>
        </div>
        <button className="flex items-center gap-1.5 px-3 py-1.5 border border-outline-variant rounded text-[12px] font-mono hover:bg-surface-container-high transition-colors">
          <Icon icon={RefreshIcon} size={13} />
          Refresh
        </button>
      </div>

      <div className="border border-outline-variant rounded overflow-hidden">
        <table className="w-full">
          <thead className="border-b border-outline-variant bg-surface-container-low">
            <tr>
              {["Queue", "Depth", "Processing", "Failed", "Rate", "Workers", "Status"].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-[10px] font-mono uppercase tracking-wider text-outline font-normal">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/40">
            {queues.map((q) => (
              <tr key={q.name} className="hover:bg-surface-container-high/30 transition-colors cursor-pointer">
                <td className="px-4 py-4">
                  <span className="font-mono text-[13px] text-primary">{q.name}</span>
                </td>
                <td className="px-4 py-4 font-mono text-[13px]">{q.depth}</td>
                <td className="px-4 py-4 font-mono text-[13px] text-on-surface-variant">{q.processing}</td>
                <td className="px-4 py-4">
                  {q.failed > 0
                    ? <span className="font-mono text-[13px] text-error">{q.failed}</span>
                    : <span className="font-mono text-[13px] text-on-surface-variant">0</span>
                  }
                </td>
                <td className="px-4 py-4 font-mono text-[13px] text-on-surface-variant">{q.rate}</td>
                <td className="px-4 py-4 font-mono text-[13px]">{q.workers}</td>
                <td className="px-4 py-4">
                  <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-[10px] font-mono uppercase tracking-wider ${
                    q.status === "healthy" ? "text-primary border-primary/20 bg-primary/5" :
                    q.status === "degraded" ? "text-tertiary border-tertiary/20 bg-tertiary/5" :
                    "text-error border-error/20 bg-error/5"
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${q.status === "healthy" ? "bg-primary" : q.status === "degraded" ? "bg-tertiary" : "bg-error"}`} />
                    {q.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="border border-error/20 bg-error/5 rounded p-4 flex items-start gap-3">
        <Icon icon={Alert01Icon} size={16} className="text-error shrink-0 mt-0.5" />
        <div>
          <p className="text-[13px] font-semibold text-error">Dead-letter queue requires attention</p>
          <p className="text-[12px] text-on-surface-variant mt-1">31 messages have exhausted all retry attempts. Review failed executions to diagnose root causes before purging.</p>
        </div>
      </div>
    </div>
  )
}
