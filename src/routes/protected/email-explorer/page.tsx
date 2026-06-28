import { useState } from "react"
import { Icon } from "@/components/icons"
import {
  CheckmarkCircle01Icon,
  GaugeIcon,
  Alert01Icon,
  Refresh01Icon,
  Download01Icon,
  Cancel01Icon,
  Tick01Icon,
  BoltIcon,
  Calendar01Icon,
} from "@/components/icons"
import { cn } from "@/lib/utils"

const emailLogs = [
  {
    id: "msg_92kL18",
    recipient: "sarah.j@techflow.io",
    template: "welcome_onboarding_v2",
    event: "user_signup",
    eventClass: "bg-primary-container/20 text-primary",
    status: "Delivered",
    statusDot: "bg-green-500",
    statusClass: "text-on-surface",
    latency: "142ms",
    timestamp: "12:04:22 PM",
  },
  {
    id: "msg_00vP92",
    recipient: "mark.zucker@meta.com",
    template: "password_reset_confirm",
    event: "auth_reset",
    eventClass: "bg-secondary-container/20 text-on-secondary-container",
    status: "Delivered",
    statusDot: "bg-green-500",
    statusClass: "text-on-surface",
    latency: "89ms",
    timestamp: "11:58:10 AM",
  },
  {
    id: "msg_41fK88",
    recipient: "support@amazon.com",
    template: "billing_failed_alert",
    event: "stripe_hook",
    eventClass: "bg-tertiary/10 text-tertiary",
    status: "Bounced",
    statusDot: "bg-error",
    statusClass: "text-error",
    latency: "1.2s",
    timestamp: "11:42:01 AM",
  },
  {
    id: "msg_11qX32",
    recipient: "nina_sky@spotify.com",
    template: "weekly_digest_personal",
    event: "cron_task",
    eventClass: "bg-primary-container/20 text-primary",
    status: "Deferred",
    statusDot: "bg-yellow-500",
    statusClass: "text-on-surface",
    latency: "4.5s",
    timestamp: "11:30:44 AM",
  },
]

const lifecycleSteps = [
  { label: "Delivered", time: "12:04:22", desc: "Message successfully accepted by remote SMTP server.", done: true },
  { label: "Opened", time: "12:04:58", desc: "Recipient opened the email via webmail client.", done: true },
  { label: "Queued", time: "12:04:12", desc: "Event trigger received. Message queued for delivery.", done: true },
  { label: "Dispatched", time: "12:04:15", desc: "SMTP send attempted via primary IP pool.", done: false },
]

const bottomMetrics = [
  { label: "Delivery Success Rate", value: "99.82%", badge: "+0.4%", badgeClass: "text-green-500", icon: CheckmarkCircle01Icon, iconClass: "text-primary" },
  { label: "Avg Delivery Latency", value: "156ms", badge: "-12ms", badgeClass: "text-green-500", icon: GaugeIcon, iconClass: "text-on-secondary-container" },
  { label: "Bounce Count (24h)", value: "42", badge: "+2%", badgeClass: "text-error", icon: Alert01Icon, iconClass: "text-error" },
]

export function EmailExplorerPage() {
  const [selectedRow, setSelectedRow] = useState(0)

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] overflow-hidden">
      {/* Filter Bar */}
      <div className="px-6 py-4 border-b border-outline-variant flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3">
          <button className="px-3 py-1.5 border border-outline-variant rounded-lg text-label-md flex items-center gap-2 hover:bg-surface-variant transition-colors">
            <span>Status: All</span>
          </button>
          <button className="px-3 py-1.5 border border-outline-variant rounded-lg text-label-md flex items-center gap-2 hover:bg-surface-variant transition-colors">
            <Icon icon={BoltIcon} size={14} />
            <span>Trigger: Any</span>
          </button>
          <button className="px-3 py-1.5 border border-outline-variant rounded-lg text-label-md flex items-center gap-2 hover:bg-surface-variant transition-colors">
            <Icon icon={Calendar01Icon} size={14} />
            <span>Time: Last 24h</span>
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 text-on-surface-variant hover:text-on-surface">
            <Icon icon={Refresh01Icon} size={18} />
          </button>
          <button className="p-2 text-on-surface-variant hover:text-on-surface">
            <Icon icon={Download01Icon} size={18} />
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Logs + metrics */}
        <section className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Logs Table */}
          <div className="flex-1 overflow-auto">
            <table className="w-full text-left">
              <thead className="sticky top-0 bg-background z-10">
                <tr className="border-b border-outline-variant">
                  {["Recipient", "Template", "Event", "Status", "Latency", "Timestamp"].map((h, i) => (
                    <th
                      key={h}
                      className={cn(
                        "px-6 py-3 text-label-md text-on-surface-variant uppercase tracking-wider",
                        i === 5 && "text-right"
                      )}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {emailLogs.map((row, i) => (
                  <tr
                    key={row.id}
                    onClick={() => setSelectedRow(i)}
                    className={cn(
                      "cursor-pointer transition-colors",
                      selectedRow === i ? "bg-secondary-container" : "hover:bg-surface-variant/30"
                    )}
                  >
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-body-md text-on-surface">{row.recipient}</span>
                        <span className="text-[10px] text-on-surface-variant">ID: {row.id}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-body-md text-on-surface-variant">{row.template}</td>
                    <td className="px-4 py-4">
                      <span className={cn("px-2 py-0.5 rounded-full text-label-md", row.eventClass)}>
                        {row.event}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <div className={cn("w-1.5 h-1.5 rounded-full", row.statusDot)} />
                        <span className={cn("text-body-md", row.statusClass)}>{row.status}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-body-md text-on-surface-variant">{row.latency}</td>
                    <td className="px-6 py-4 text-body-md text-on-surface-variant text-right">{row.timestamp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Bottom Metrics */}
          <div className="px-6 py-4 border-t border-outline-variant grid grid-cols-3 gap-4 shrink-0">
            {bottomMetrics.map((m) => (
              <div key={m.label} className="p-4 bg-surface-container rounded-xl border border-outline-variant">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-label-md text-on-surface-variant">{m.label}</span>
                  <Icon icon={m.icon} size={18} className={m.iconClass} />
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-[28px] font-semibold leading-none">{m.value}</span>
                  <span className={cn("text-label-md", m.badgeClass)}>{m.badge}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Details Panel */}
        <aside className="w-[380px] border-l border-outline-variant bg-surface-container-low flex flex-col shrink-0">
          <div className="px-6 py-5 border-b border-outline-variant flex items-center justify-between">
            <h2 className="text-headline-sm text-on-surface">Message Details</h2>
            <button className="p-1 hover:bg-surface-variant rounded-md text-on-surface-variant">
              <Icon icon={Cancel01Icon} size={18} />
            </button>
          </div>
          <div className="flex-1 overflow-auto p-6 space-y-6">
            {/* Selected row summary */}
            {emailLogs[selectedRow] && (
              <div className="p-4 bg-surface-container rounded-xl border border-outline-variant">
                <p className="text-label-md text-outline uppercase tracking-widest mb-2">Selected Message</p>
                <p className="text-body-md font-medium text-on-surface">{emailLogs[selectedRow].recipient}</p>
                <p className="text-label-md text-on-surface-variant mt-1">{emailLogs[selectedRow].template}</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className={cn("w-1.5 h-1.5 rounded-full", emailLogs[selectedRow].statusDot)} />
                  <span className="text-label-md">{emailLogs[selectedRow].status}</span>
                  <span className="text-label-md text-outline">·</span>
                  <span className="text-label-md text-outline">{emailLogs[selectedRow].latency}</span>
                </div>
              </div>
            )}

            {/* Lifecycle Timeline */}
            <div>
              <h3 className="text-label-md text-on-surface-variant uppercase tracking-widest mb-4">Event Lifecycle</h3>
              <div className="space-y-4">
                {lifecycleSteps.map((step, i) => (
                  <div key={step.label} className="flex gap-4 relative">
                    {i < lifecycleSteps.length - 1 && (
                      <div className="absolute left-2.5 top-5 bottom-0 w-px bg-outline-variant" />
                    )}
                    <div className={cn(
                      "w-5 h-5 rounded-full flex items-center justify-center shrink-0 z-10",
                      step.done ? "bg-primary" : "bg-surface-container-highest border border-outline-variant"
                    )}>
                      {step.done && <Icon icon={Tick01Icon} size={10} className="text-on-primary" />}
                    </div>
                    <div className="flex-1 pb-4">
                      <div className="flex justify-between items-center">
                        <p className="text-body-md font-semibold text-on-surface">{step.label}</p>
                        <span className="text-label-md text-on-surface-variant">{step.time}</span>
                      </div>
                      <p className="text-label-md text-on-surface-variant">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* JSON Payload */}
            <div>
              <h3 className="text-label-md text-on-surface-variant uppercase tracking-widest mb-3">Event Payload</h3>
              <pre className="bg-surface-container rounded-xl p-4 border border-outline-variant text-[11px] text-on-surface-variant font-mono overflow-auto">
{`{
  "event": "user_signup",
  "user_id": "usr_92kL18",
  "email": "sarah.j@techflow.io",
  "plan": "professional",
  "timestamp": "2024-01-15T12:04:10Z"
}`}
              </pre>
            </div>

            {/* Template Preview */}
            <div>
              <h3 className="text-label-md text-on-surface-variant uppercase tracking-widest mb-3">Template Preview</h3>
              <div className="bg-surface-container rounded-xl border border-outline-variant p-4 space-y-3">
                <div className="flex items-center gap-2 pb-3 border-b border-outline-variant/50">
                  <div className="w-6 h-6 rounded bg-primary/20 flex items-center justify-center">
                    <span className="text-[10px] text-primary font-bold">M</span>
                  </div>
                  <span className="text-label-md text-on-surface-variant">welcome_onboarding_v2</span>
                </div>
                <div className="space-y-2">
                  <div className="h-2 bg-outline-variant/30 rounded w-3/4" />
                  <div className="h-12 bg-primary/5 border border-primary/10 rounded w-full" />
                  <div className="h-2 bg-outline-variant/30 rounded w-1/2" />
                  <div className="h-2 bg-outline-variant/30 rounded w-2/3" />
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
