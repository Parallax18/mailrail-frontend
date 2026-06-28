import { Icon } from "@/components/icons"
import {
  Calendar01Icon,
  Add01Icon,
  BoltIcon,
  EyeIcon,
  Edit01Icon,
  Delete01Icon,
  Copy01Icon,
  HistoryIcon,
  ArrowRight01Icon,
} from "@/components/icons"
import { useAppStore } from "@/store/app-store"
import { cn } from "@/lib/utils"

const events = [
  {
    name: "USER_SIGNUP",
    source: "auth-service",
    workflows: 3,
    executions: "8.2k",
    lastSeen: "2m ago",
    status: "Active",
  },
  {
    name: "ORDER_PLACED",
    source: "commerce-api",
    workflows: 2,
    executions: "4.1k",
    lastSeen: "5m ago",
    status: "Active",
  },
  {
    name: "PAYMENT_FAILED",
    source: "billing-service",
    workflows: 1,
    executions: "421",
    lastSeen: "35m ago",
    status: "Active",
  },
  {
    name: "SUBSCRIPTION_EXP",
    source: "billing-service",
    workflows: 1,
    executions: "92",
    lastSeen: "4h ago",
    status: "Standby",
  },
  {
    name: "ACCOUNT_VERIFIED",
    source: "identity-service",
    workflows: 2,
    executions: "1.8k",
    lastSeen: "1h ago",
    status: "Active",
  },
]

const statusStyle: Record<string, string> = {
  Active: "text-primary border-primary/20 bg-primary/5",
  Standby: "text-on-surface-variant border-outline-variant bg-surface-container-high",
  Paused: "text-error border-error/20 bg-error/5",
}

export function EventsPage() {
  const openCreateEventModal = useAppStore((s) => s.openCreateEventModal)

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight">Events</h1>
          <p className="font-mono text-[12px] text-on-surface-variant mt-1">
            Business events published by your applications. Each event triggers one or more workflows.
          </p>
        </div>
        <button
          onClick={openCreateEventModal}
          className="flex items-center gap-1.5 bg-primary text-on-primary px-4 py-2 rounded text-[12px] font-mono font-semibold hover:opacity-90 transition-all active:scale-95"
        >
          <Icon icon={Add01Icon} size={14} />
          Register Event
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Registered Events", value: "5", icon: Calendar01Icon },
          { label: "Executions (24h)", value: "14,612", icon: HistoryIcon },
          { label: "Active Workflows", value: "9", icon: BoltIcon },
        ].map((s) => (
          <div key={s.label} className="border border-outline-variant rounded p-4 flex items-center gap-4">
            <div className="w-9 h-9 rounded border border-outline-variant flex items-center justify-center shrink-0">
              <Icon icon={s.icon} size={16} className="text-primary" />
            </div>
            <div>
              <p className="text-[10px] font-mono uppercase tracking-widest text-outline">{s.label}</p>
              <p className="text-[22px] font-semibold leading-tight mt-0.5">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Events Table */}
      <div className="border border-outline-variant rounded overflow-hidden">
        <table className="w-full">
          <thead className="border-b border-outline-variant bg-surface-container-low">
            <tr>
              {["Event Name", "Source", "Workflows", "Executions (24h)", "Last Seen", "Status", "Actions"].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-[10px] font-mono uppercase tracking-wider text-outline font-normal">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/40">
            {events.map((ev) => (
              <tr key={ev.name} className="hover:bg-surface-container-high/30 transition-colors group">
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 border border-outline-variant rounded flex items-center justify-center shrink-0">
                      <Icon icon={BoltIcon} size={13} className="text-on-surface-variant" />
                    </div>
                    <span className="font-mono text-[13px] font-semibold">{ev.name}</span>
                  </div>
                </td>
                <td className="px-4 py-4 font-mono text-[11px] text-on-surface-variant">{ev.source}</td>
                <td className="px-4 py-4 font-mono text-[13px]">{ev.workflows}</td>
                <td className="px-4 py-4 font-mono text-[13px]">{ev.executions}</td>
                <td className="px-4 py-4 font-mono text-[12px] text-on-surface-variant">{ev.lastSeen}</td>
                <td className="px-4 py-4">
                  <span className={cn("inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-[10px] font-mono uppercase tracking-wider", statusStyle[ev.status] ?? statusStyle.Standby)}>
                    <span className={cn("w-1.5 h-1.5 rounded-full", ev.status === "Active" ? "bg-primary" : ev.status === "Paused" ? "bg-error" : "bg-outline")} />
                    {ev.status}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1.5 text-on-surface-variant hover:text-primary transition-colors rounded hover:bg-surface-container-high">
                      <Icon icon={EyeIcon} size={14} />
                    </button>
                    <button className="p-1.5 text-on-surface-variant hover:text-primary transition-colors rounded hover:bg-surface-container-high">
                      <Icon icon={Copy01Icon} size={14} />
                    </button>
                    <button className="p-1.5 text-on-surface-variant hover:text-primary transition-colors rounded hover:bg-surface-container-high">
                      <Icon icon={Edit01Icon} size={14} />
                    </button>
                    <button className="p-1.5 text-on-surface-variant hover:text-error transition-colors rounded hover:bg-error/10">
                      <Icon icon={Delete01Icon} size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* SDK snippet */}
      <div className="border border-outline-variant rounded p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-[13px] font-semibold">Publishing Events from Your App</h3>
          <a href="/api-keys" className="text-[11px] font-mono text-primary hover:underline flex items-center gap-1">
            Get API Key <Icon icon={ArrowRight01Icon} size={12} />
          </a>
        </div>
        <p className="text-[12px] text-on-surface-variant">Your application decides when something happens. Mailrail handles reliable delivery, retries, and observability.</p>
        <pre className="bg-[#0d1117] border border-outline-variant rounded p-4 text-[12px] font-mono text-on-surface-variant overflow-auto leading-relaxed">{`import { Mailrail } from "@mailrail/sdk";

const mr = new Mailrail({ apiKey: process.env.MAILRAIL_API_KEY });

// Your app publishes the event — Mailrail does the rest
await mr.publish("USER_SIGNUP", {
  user_id: "usr_abc123",
  email: "alex@example.com",
  plan: "professional",
  timestamp: new Date().toISOString(),
});`}</pre>
      </div>
    </div>
  )
}
