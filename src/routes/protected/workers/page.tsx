import { cn } from "@/lib/utils"

const workers = [
  { id: "worker-01", host: "pod-8xf2.mailrail.svc", queue: "default", status: "ACTIVE", processed: 8412, failed: 2, uptime: "14h 22m", cpu: 12, mem: 34 },
  { id: "worker-02", host: "pod-3bz9.mailrail.svc", queue: "critical", status: "ACTIVE", processed: 3291, failed: 0, uptime: "14h 22m", cpu: 8, mem: 28 },
  { id: "worker-03", host: "pod-7kq1.mailrail.svc", queue: "default", status: "IDLE", processed: 0, failed: 0, uptime: "2h 01m", cpu: 0, mem: 12 },
  { id: "worker-04", host: "pod-5jm4.mailrail.svc", queue: "retry", status: "DRAINING", processed: 1820, failed: 8, uptime: "8h 47m", cpu: 4, mem: 22 },
]

export function WorkersPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight">Workers</h1>
          <p className="font-mono text-[12px] text-on-surface-variant mt-1">Active execution workers consuming from queues.</p>
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px] text-on-surface-variant">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
          2 active · 1 idle · 1 draining
        </div>
      </div>

      <div className="border border-outline-variant rounded overflow-hidden">
        <table className="w-full">
          <thead className="border-b border-outline-variant bg-surface-container-low">
            <tr>
              {["Worker ID", "Host", "Queue", "Status", "Processed", "Failed", "Uptime", "CPU", "MEM"].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-[10px] font-mono uppercase tracking-wider text-outline font-normal">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/40">
            {workers.map((w) => (
              <tr key={w.id} className="hover:bg-surface-container-high/30 transition-colors cursor-pointer">
                <td className="px-4 py-4 font-mono text-[12px] text-primary">{w.id}</td>
                <td className="px-4 py-4 font-mono text-[11px] text-on-surface-variant">{w.host}</td>
                <td className="px-4 py-4 font-mono text-[12px]">{w.queue}</td>
                <td className="px-4 py-4">
                  <span className={cn("inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-[10px] font-mono uppercase tracking-wider",
                    w.status === "ACTIVE" ? "text-primary border-primary/20 bg-primary/5" :
                    w.status === "IDLE" ? "text-on-surface-variant border-outline-variant bg-surface-container-high" :
                    "text-tertiary border-tertiary/20 bg-tertiary/5"
                  )}>
                    <span className={cn("w-1.5 h-1.5 rounded-full", w.status === "ACTIVE" ? "bg-primary animate-pulse" : w.status === "IDLE" ? "bg-outline" : "bg-tertiary")} />
                    {w.status}
                  </span>
                </td>
                <td className="px-4 py-4 font-mono text-[13px]">{w.processed.toLocaleString()}</td>
                <td className="px-4 py-4 font-mono text-[13px] text-error">{w.failed > 0 ? w.failed : <span className="text-on-surface-variant">0</span>}</td>
                <td className="px-4 py-4 font-mono text-[12px] text-on-surface-variant">{w.uptime}</td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1 bg-surface-container rounded-full overflow-hidden">
                      <div className={cn("h-full rounded-full", w.cpu > 70 ? "bg-tertiary" : "bg-primary")} style={{ width: `${w.cpu}%` }} />
                    </div>
                    <span className="font-mono text-[11px] text-on-surface-variant">{w.cpu}%</span>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1 bg-surface-container rounded-full overflow-hidden">
                      <div className="h-full rounded-full bg-primary" style={{ width: `${w.mem}%` }} />
                    </div>
                    <span className="font-mono text-[11px] text-on-surface-variant">{w.mem}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
