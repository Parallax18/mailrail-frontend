import { useState } from "react"
import { Icon } from "@/components/icons"
import {
  Clock01Icon,
  ChevronRightIcon,
  BoltIcon,
  Mail01Icon,
  GaugeIcon,
  Add01Icon,
  WebhookIcon,
  Refresh01Icon,
  Copy01Icon,
} from "@/components/icons"

const workflowNodes = [
  { type: "TRIGGER", label: "USER_SIGNUP", subLabel: "Auth Service Events", color: "border-primary text-primary bg-primary/5 ring-4 ring-primary/5", icon: BoltIcon },
  { type: "CONDITION", label: "tier == 'PRO'", subLabel: "TRUE → Onboard · FALSE → Free", color: "border-tertiary/60 text-tertiary", icon: GaugeIcon },
  { type: "DELAY", label: "1h 00m", subLabel: "Wait before notification", color: "border-outline-variant text-on-surface-variant", icon: Clock01Icon },
  { type: "EMAIL", label: "welcome_pro.html", subLabel: "Send Email Action", color: "border-secondary/60 text-on-secondary-container", icon: Mail01Icon },
  { type: "WEBHOOK", label: "analytics.internal", subLabel: "POST Request", color: "border-outline-variant/60 text-outline", icon: WebhookIcon },
]

const workflowYaml = `# Mailrail Workflow Definition
# Auto-generated from visual editor

id: welcome_sequence_v2
name: "Welcome Sequence v2"
version: "2.4.0"
trigger:
  event: USER_SIGNUP
  source: auth-service

actions:
  - id: check_tier
    type: condition
    expression: "payload.tier == 'PRO'"
    branches:
      true: send_welcome_email
      false: send_free_email

  - id: delay_1h
    type: delay
    duration: 1h
    depends_on: check_tier

  - id: send_welcome_email
    type: email
    template: welcome_pro.html
    provider: internal
    priority: high
    retry:
      attempts: 3
      backoff: exponential
    payload_map:
      to: "{{ payload.email }}"
      name: "{{ payload.firstName }}"

  - id: notify_analytics
    type: webhook
    url: https://analytics.internal/events
    method: POST
    timeout: 5000
    retry:
      attempts: 2
      backoff: linear`


export function WorkflowsPage() {
  const [activeTab, setActiveTab] = useState<"visual" | "code">("visual")
  const [codeCopied, setCodeCopied] = useState(false)

  function copyCode() {
    navigator.clipboard.writeText(workflowYaml)
    setCodeCopied(true)
    setTimeout(() => setCodeCopied(false), 1500)
  }

  return (
    <div className="flex flex-col h-[calc(100vh-3rem)] overflow-hidden">
      {/* Workflow Topbar */}
      <div className="h-12 border-b border-outline-variant flex items-center justify-between px-4 shrink-0 bg-background">
        <div className="flex items-center gap-2">
          <span className="text-outline text-[13px] font-mono">Workflows</span>
          <Icon icon={ChevronRightIcon} size={13} className="text-outline" />
          <span className="text-on-surface font-semibold text-[13px]">Welcome Sequence v2</span>
          <span className="ml-2 px-2 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-mono font-bold uppercase tracking-widest">LIVE</span>
        </div>
        <div className="flex items-center gap-2">
          {/* View Tabs */}
          <div className="flex bg-surface-container-high rounded p-0.5">
            <button
              onClick={() => setActiveTab("visual")}
              className={`px-3 py-1 text-[12px] font-mono rounded transition-colors ${activeTab === "visual" ? "bg-background text-on-surface shadow-sm" : "text-on-surface-variant hover:text-on-surface"}`}
            >
              Visual
            </button>
            <button
              onClick={() => setActiveTab("code")}
              className={`px-3 py-1 text-[12px] font-mono rounded transition-colors ${activeTab === "code" ? "bg-background text-on-surface shadow-sm" : "text-on-surface-variant hover:text-on-surface"}`}
            >
              Code
            </button>
          </div>

          <div className="h-4 w-px bg-outline-variant" />

          <button className="flex items-center gap-1.5 px-3 py-1.5 border border-outline-variant rounded text-[12px] font-mono hover:bg-surface-container-high transition-colors text-on-surface-variant">
            <Icon icon={Clock01Icon} size={13} />
            History
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 border border-outline-variant rounded text-[12px] font-mono hover:bg-surface-container-high transition-colors text-on-surface-variant">
            Save Draft
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-primary text-on-primary rounded font-mono font-bold text-[12px] hover:opacity-90 transition-all">
            Publish
          </button>
        </div>
      </div>

      {/* Content */}
      {activeTab === "visual" ? (
        <div className="flex-1 flex overflow-hidden">
          {/* Canvas */}
          <div className="flex-1 canvas-grid relative overflow-auto">
            {/* Node Palette */}
            <div className="absolute left-3 top-3 z-10 flex flex-col gap-1">
              {[
                { label: "Trigger", icon: BoltIcon },
                { label: "Email", icon: Mail01Icon },
                { label: "Delay", icon: Clock01Icon },
                { label: "Webhook", icon: WebhookIcon },
                { label: "Condition", icon: GaugeIcon },
              ].map((item) => (
                <button key={item.label} className="flex items-center gap-2 px-3 py-1.5 bg-background/90 border border-outline-variant rounded text-[12px] font-mono hover:border-primary transition-all text-on-surface-variant hover:text-on-surface">
                  <Icon icon={item.icon} size={13} />
                  {item.label}
                </button>
              ))}
              <button className="flex items-center gap-2 px-3 py-1.5 bg-background/90 border border-outline-variant rounded text-[12px] font-mono hover:border-primary transition-all mt-1 text-primary">
                <Icon icon={Add01Icon} size={13} />
                Add Node
              </button>
            </div>

            {/* Nodes */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex flex-col items-center gap-0">
                {workflowNodes.map((node, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div className={`w-52 p-3 border-2 rounded cursor-pointer hover:shadow-lg transition-all ${node.color}`}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[9px] font-mono font-bold uppercase tracking-widest opacity-60">{node.type}</span>
                        <div className="flex gap-0.5">
                          {[0,1,2].map(j => <div key={j} className="w-1 h-1 rounded-full bg-current opacity-30" />)}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded bg-current/10 flex items-center justify-center shrink-0">
                          <Icon icon={node.icon} size={14} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[13px] font-semibold font-mono truncate">{node.label}</p>
                          <p className="text-[10px] opacity-60 truncate">{node.subLabel}</p>
                        </div>
                      </div>
                    </div>
                    {i < workflowNodes.length - 1 && (
                      <div className="w-px h-5 bg-outline-variant" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Zoom controls */}
            <div className="absolute bottom-3 right-3 flex gap-1 bg-background/90 border border-outline-variant rounded p-1">
              {["+", "−", "⤢"].map((c) => (
                <button key={c} className="w-7 h-7 flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors rounded text-[14px]">{c}</button>
              ))}
            </div>
          </div>

          {/* Inspector */}
          <aside className="w-72 border-l border-outline-variant bg-background flex flex-col shrink-0">
            <div className="px-4 py-3 border-b border-outline-variant">
              <h3 className="text-[13px] font-semibold">Node Inspector</h3>
              <p className="font-mono text-[10px] text-outline mt-0.5">ID: email_node_04x</p>
            </div>

            <div className="flex border-b border-outline-variant">
              {["Config", "Retry", "Logs"].map((t, i) => (
                <button key={t} className={`flex-1 py-2.5 text-[12px] font-mono transition-colors ${i === 0 ? "text-primary border-b-2 border-primary" : "text-on-surface-variant hover:text-on-surface"}`}>
                  {t}
                </button>
              ))}
            </div>

            <div className="p-4 space-y-5 flex-1 overflow-auto">
              {/* SMTP */}
              <section className="space-y-3">
                <p className="text-[10px] font-mono uppercase tracking-widest text-outline">SMTP Configuration</p>
                <div className="space-y-2">
                  <label className="text-[12px] text-on-surface-variant block">Provider</label>
                  <select className="w-full bg-surface-container border border-outline-variant rounded px-3 py-2 text-[13px] text-on-surface focus:border-primary outline-none appearance-none">
                    <option>SendGrid Shared</option>
                    <option>AWS SES Production</option>
                    <option>Internal Mailrail</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[12px] text-on-surface-variant block">Priority</label>
                  <div className="grid grid-cols-3 gap-2">
                    {["Low", "High", "Critical"].map((p) => (
                      <button key={p} className={`py-1.5 text-[11px] font-mono border rounded transition-all ${p === "High" ? "bg-secondary-container text-on-secondary-container border-primary" : "border-outline-variant text-on-surface-variant hover:border-outline"}`}>{p}</button>
                    ))}
                  </div>
                </div>
              </section>

              {/* Payload Mapping */}
              <section className="space-y-3">
                <p className="text-[10px] font-mono uppercase tracking-widest text-outline">Payload Mapping</p>
                <div className="bg-surface-container border border-outline-variant rounded p-3 space-y-2">
                  {[
                    { key: "payload.email", to: "→ To" },
                    { key: "payload.firstName", to: "→ Body" },
                    { key: "sys.timestamp", to: "→ Header" },
                  ].map((m) => (
                    <div key={m.key} className="flex items-center justify-between">
                      <code className="text-primary text-[11px] font-mono">{m.key}</code>
                      <span className="text-outline text-[10px]">{m.to}</span>
                    </div>
                  ))}
                </div>
                <button className="w-full py-2 border border-dashed border-outline-variant rounded text-[12px] font-mono text-on-surface-variant hover:text-on-surface hover:border-outline transition-all">
                  + Add Mapping
                </button>
              </section>

              {/* Retries */}
              <section className="space-y-3">
                <p className="text-[10px] font-mono uppercase tracking-widest text-outline">Retries & Failover</p>
                <div className="flex items-center gap-3">
                  <input type="number" defaultValue={3} className="flex-1 bg-surface-container border border-outline-variant rounded px-3 py-2 text-[13px] font-mono text-on-surface outline-none" />
                  <span className="text-[12px] text-on-surface-variant">Attempts</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[13px]">Exponential Backoff</span>
                  <div className="w-9 h-5 bg-primary rounded-full relative cursor-pointer">
                    <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-on-primary rounded-full" />
                  </div>
                </div>
              </section>

              {/* Stats */}
              <section className="pt-3 border-t border-outline-variant space-y-2">
                <p className="text-[10px] font-mono uppercase tracking-widest text-outline">Performance</p>
                {[["Triggered", "12,402"], ["Open Rate", "42.3%"], ["Click Rate", "8.1%"]].map(([k, v]) => (
                  <div key={k} className="flex justify-between">
                    <span className="text-[12px] text-on-surface-variant">{k}</span>
                    <span className="text-[12px] font-semibold font-mono">{v}</span>
                  </div>
                ))}
              </section>
            </div>

            <div className="p-4 border-t border-outline-variant flex gap-2">
              <button className="flex-1 py-2 border border-outline-variant rounded text-[12px] font-mono text-on-surface-variant hover:bg-surface-container-high transition-colors">Delete</button>
              <button className="flex-1 py-2 bg-primary text-on-primary rounded text-[12px] font-mono hover:opacity-90 transition-all">Apply</button>
            </div>
          </aside>
        </div>
      ) : (
        /* Code View */
        <div className="flex-1 flex flex-col overflow-hidden bg-[#0d1117]">
          {/* Code toolbar */}
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-outline-variant/50 bg-surface-container-low/40 shrink-0">
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-mono text-on-surface-variant">workflow.yaml</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-primary/10 text-primary font-mono">YAML</span>
              <span className="text-[10px] text-outline font-mono">Synced with visual editor</span>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={copyCode} className="flex items-center gap-1.5 px-3 py-1.5 border border-outline-variant/50 rounded text-[11px] font-mono text-on-surface-variant hover:text-on-surface hover:border-outline transition-colors">
                <Icon icon={Copy01Icon} size={12} />
                {codeCopied ? "Copied!" : "Copy"}
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 border border-outline-variant/50 rounded text-[11px] font-mono text-on-surface-variant hover:text-on-surface hover:border-outline transition-colors">
                <Icon icon={Refresh01Icon} size={12} />
                Sync to Visual
              </button>
            </div>
          </div>
          {/* Editor */}
          <div className="flex-1 overflow-auto">
            <div className="flex">
              {/* Line numbers */}
              <div className="py-4 px-3 text-right select-none shrink-0 border-r border-outline-variant/20" style={{ minWidth: "2.5rem" }}>
                {workflowYaml.split("\n").map((_, i) => (
                  <div key={i} className="text-[12px] font-mono text-outline/40 leading-6">{i + 1}</div>
                ))}
              </div>
              {/* Code */}
              <pre className="flex-1 p-4 text-[12px] font-mono leading-6 text-on-surface-variant overflow-x-auto whitespace-pre">
                {workflowYaml.split("\n").map((line, i) => {
                  const trimmed = line.trimStart()
                  const indent = line.length - trimmed.length

                  let colorClass = "text-on-surface-variant"
                  if (trimmed.startsWith("#")) colorClass = "text-outline/60"
                  else if (trimmed.match(/^[a-z_]+:/)) colorClass = "text-[#79c0ff]"
                  else if (trimmed.startsWith("- id:") || trimmed.startsWith("- type:")) colorClass = "text-[#ff7b72]"
                  else if (trimmed.startsWith('"') || trimmed.startsWith("'")) colorClass = "text-[#a5d6ff]"

                  return (
                    <div key={i} className={colorClass}>
                      {" ".repeat(indent)}
                      {line.substring(indent)}
                    </div>
                  )
                })}
              </pre>
            </div>
          </div>
          {/* Export notice */}
          <div className="shrink-0 px-4 py-2.5 border-t border-outline-variant/30 bg-surface-container-low/40 flex items-center justify-between">
            <p className="text-[11px] font-mono text-outline">Changes to this file sync bidirectionally with the visual editor.</p>
            <button className="text-[11px] font-mono text-primary hover:underline">Export as JSON →</button>
          </div>
        </div>
      )}
    </div>
  )
}
