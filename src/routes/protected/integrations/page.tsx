import { Icon } from "@/components/icons"
import { FlowConnectionIcon, Add01Icon, CheckmarkCircle01Icon } from "@/components/icons"

const integrations = [
  { name: "SendGrid", category: "Email Provider", status: "connected", desc: "Primary SMTP relay for outbound email delivery." },
  { name: "AWS SES", category: "Email Provider", status: "connected", desc: "High-volume fallback email delivery via Amazon." },
  { name: "Slack", category: "Messaging", status: "connected", desc: "Send structured messages to Slack channels." },
  { name: "Twilio", category: "SMS", status: "disconnected", desc: "SMS delivery for mobile notification actions." },
  { name: "Discord", category: "Messaging", status: "disconnected", desc: "Post events and alerts to Discord servers." },
  { name: "PagerDuty", category: "Incident Management", status: "disconnected", desc: "Trigger PagerDuty incidents from failed executions." },
]

export function IntegrationsPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight">Integrations</h1>
          <p className="font-mono text-[12px] text-on-surface-variant mt-1">External services connected to your Mailrail workspace.</p>
        </div>
        <button className="flex items-center gap-1.5 px-3 py-1.5 bg-primary text-on-primary rounded text-[12px] font-mono font-semibold hover:opacity-90 transition-all">
          <Icon icon={Add01Icon} size={13} />
          Connect Integration
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {integrations.map((intg) => (
          <div key={intg.name} className="border border-outline-variant rounded p-4 hover:border-primary/40 transition-colors group">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border border-outline-variant rounded flex items-center justify-center shrink-0 group-hover:border-primary transition-colors">
                  <Icon icon={FlowConnectionIcon} size={18} className="text-on-surface-variant" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-[14px] font-semibold">{intg.name}</h3>
                    <span className="font-mono text-[10px] text-outline">{intg.category}</span>
                  </div>
                  <p className="text-[12px] text-on-surface-variant mt-0.5">{intg.desc}</p>
                </div>
              </div>
              {intg.status === "connected" ? (
                <span className="flex items-center gap-1 text-[11px] font-mono text-primary shrink-0">
                  <Icon icon={CheckmarkCircle01Icon} size={13} />
                  Connected
                </span>
              ) : (
                <button className="text-[11px] font-mono text-on-surface-variant border border-outline-variant rounded px-2.5 py-1 hover:border-primary hover:text-primary transition-colors shrink-0">
                  Connect
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
