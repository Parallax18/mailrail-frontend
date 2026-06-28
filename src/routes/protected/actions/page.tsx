import { Icon } from "@/components/icons"
import { Flowchart01Icon, Add01Icon, Mail01Icon, WebhookIcon, BoltIcon, ComputerTerminal01Icon } from "@/components/icons"

const actionTypes = [
  { type: "Send Email", icon: Mail01Icon, desc: "Deliver templated emails via configured SMTP provider.", usedIn: 12 },
  { type: "Webhook", icon: WebhookIcon, desc: "Fire an HTTP request to any external endpoint.", usedIn: 8 },
  { type: "Server-Sent Event", icon: BoltIcon, desc: "Push real-time events to connected SSE subscribers.", usedIn: 5 },
  { type: "Delay", icon: ComputerTerminal01Icon, desc: "Pause workflow execution for a specified duration.", usedIn: 9 },
  { type: "Slack", icon: Flowchart01Icon, desc: "Post messages to Slack channels or users via API.", usedIn: 3 },
  { type: "HTTP Request", icon: WebhookIcon, desc: "Execute arbitrary HTTP requests with custom headers and body.", usedIn: 6 },
  { type: "Transform Payload", icon: Flowchart01Icon, desc: "Reshape or enrich event payload before passing to next action.", usedIn: 4 },
  { type: "Condition", icon: BoltIcon, desc: "Branch workflow execution based on payload expressions.", usedIn: 7 },
]

export function ActionsPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight">Action Library</h1>
          <p className="font-mono text-[12px] text-on-surface-variant mt-1">Reusable action types available across all workflows.</p>
        </div>
        <button className="flex items-center gap-1.5 px-3 py-1.5 bg-primary text-on-primary rounded text-[12px] font-mono font-semibold hover:opacity-90 transition-all">
          <Icon icon={Add01Icon} size={13} />
          New Action Type
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {actionTypes.map((action) => (
          <div key={action.type} className="border border-outline-variant rounded p-4 hover:border-primary/40 transition-colors cursor-pointer group">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 border border-outline-variant rounded flex items-center justify-center shrink-0 group-hover:border-primary transition-colors">
                <Icon icon={action.icon} size={18} className="text-on-surface-variant" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="text-[14px] font-semibold">{action.type}</h3>
                  <span className="font-mono text-[10px] text-outline border border-outline-variant rounded px-2 py-0.5">
                    {action.usedIn} workflows
                  </span>
                </div>
                <p className="text-[12px] text-on-surface-variant mt-1">{action.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
