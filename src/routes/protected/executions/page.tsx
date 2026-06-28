import { useState } from "react"
import { Icon } from "@/components/icons"
import {
  Search01Icon,
  FilterIcon,
  Refresh01Icon,
  Cancel01Icon,
  ReplayIcon,
  Copy01Icon,
  Mail01Icon,
  BoltIcon,
  Notification01Icon,
  WebhookIcon,
  FlowConnectionIcon,
  ApiIcon,
  ChevronRightIcon,
  Alert01Icon,
} from "@/components/icons"
import { cn } from "@/lib/utils"

// ─── Types ────────────────────────────────────────────────────────────────────

type ActionStatus = "COMPLETED" | "FAILED" | "RETRYING" | "PENDING" | "SKIPPED"
type ExecStatus = "COMPLETED" | "FAILED" | "PARTIAL_FAILURE" | "RETRYING" | "SCHEDULED"
type ActionChannel = "email" | "sse" | "push" | "webhook" | "slack" | "http"

interface RetryEntry {
  attempt: number
  at: string
  error: string
}

interface ActionRecord {
  id: string
  channel: ActionChannel
  label: string
  target: string
  worker: string
  status: ActionStatus
  duration: string
  attempts: string
  startedAt: string
  error?: string
  retryHistory?: RetryEntry[]
  meta?: Record<string, string>
}

interface Execution {
  id: string
  event: string
  workflow: string
  status: ExecStatus
  started: string
  duration: string
  payload: Record<string, unknown>
  actions: ActionRecord[]
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const executions: Execution[] = [
  {
    id: "mr_exec_8f11a",
    event: "ORDER_PLACED",
    workflow: "Order_Dispatch_Flow",
    status: "PARTIAL_FAILURE",
    started: "5 mins ago",
    duration: "--",
    payload: {
      order_id: "ord_9k2x1",
      customer_id: "usr_92kL18",
      email: "sarah.j@example.com",
      shop_id: "shop_thecakelab",
      items: [{ name: "Custom Celebration Cake", qty: 1, price: 48.00 }],
      total: 48.00,
      currency: "GBP",
      timestamp: "2024-01-15T14:42:05Z",
    },
    actions: [
      {
        id: "act_a1b2",
        channel: "email",
        label: "Order Confirmation",
        target: "sarah.j@example.com",
        worker: "worker-01",
        status: "COMPLETED",
        duration: "142ms",
        attempts: "1/3",
        startedAt: "14:42:05.009",
        meta: {
          template: "order_confirmed.html",
          provider: "SendGrid",
          messageId: "sg_msg_8kq2p",
        },
      },
      {
        id: "act_c3d4",
        channel: "sse",
        label: "Admin Dashboard Update",
        target: "admin.orders.feed",
        worker: "worker-02",
        status: "COMPLETED",
        duration: "6ms",
        attempts: "1/3",
        startedAt: "14:42:05.009",
        meta: {
          channel: "admin.order_feed",
          subscribers: "3 active",
          event_type: "new_order",
        },
      },
      {
        id: "act_e5f6",
        channel: "push",
        label: "Shop Notification",
        target: "The Cake Lab — iOS App",
        worker: "worker-03",
        status: "FAILED",
        duration: "1.8s",
        attempts: "3/3",
        startedAt: "14:42:05.009",
        error: "FCM: The registration token is not a valid FCM registration token",
        retryHistory: [
          { attempt: 1, at: "14:42:05.011", error: "FCM: Registration token not registered" },
          { attempt: 2, at: "14:47:05.011", error: "FCM: Registration token not registered" },
          { attempt: 3, at: "14:52:05.011", error: "FCM: The registration token is not a valid FCM registration token" },
        ],
        meta: {
          provider: "Firebase FCM",
          token_prefix: "dG9rZW46…",
        },
      },
      {
        id: "act_g7h8",
        channel: "webhook",
        label: "Shop Order Webhook",
        target: "https://api.thecakelab.io/orders",
        worker: "worker-01",
        status: "RETRYING",
        duration: "--",
        attempts: "2/3",
        startedAt: "14:42:05.009",
        error: "504 Gateway Timeout after 5000ms",
        retryHistory: [
          { attempt: 1, at: "14:42:05.018", error: "504 Gateway Timeout (5000ms)" },
          { attempt: 2, at: "14:47:05.020", error: "504 Gateway Timeout (5000ms)" },
        ],
        meta: {
          method: "POST",
          next_retry: "14:52:05 UTC",
          backoff: "exponential · 5m base",
        },
      },
    ],
  },
  {
    id: "mr_exec_7a92b",
    event: "USER_SIGNUP",
    workflow: "Welcome_Sequence_v2",
    status: "FAILED",
    started: "12 mins ago",
    duration: "678ms",
    payload: {
      user_id: "usr_4bz9x",
      email: "alex.p@example.com",
      plan: "professional",
      timestamp: "2024-01-15T14:32:10Z",
    },
    actions: [
      {
        id: "act_i9j0",
        channel: "email",
        label: "Welcome Email",
        target: "alex.p@example.com",
        worker: "worker-01",
        status: "COMPLETED",
        duration: "178ms",
        attempts: "1/3",
        startedAt: "14:32:10.240",
        meta: { template: "welcome_pro.html", provider: "SendGrid" },
      },
      {
        id: "act_k1l2",
        channel: "slack",
        label: "New Signup → #growth",
        target: "#growth · slack.com",
        worker: "worker-02",
        status: "FAILED",
        duration: "504ms",
        attempts: "3/3",
        startedAt: "14:32:10.240",
        error: "Connection timeout after 504ms — endpoint unreachable",
        retryHistory: [
          { attempt: 1, at: "14:32:10.242", error: "Connection timeout (504ms)" },
          { attempt: 2, at: "14:37:10.242", error: "Connection timeout (504ms)" },
          { attempt: 3, at: "14:42:10.242", error: "Connection timeout (504ms)" },
        ],
        meta: { webhook_url: "hooks.slack.com/…k2Px", channel: "#growth" },
      },
    ],
  },
  {
    id: "mr_exec_2d99x",
    event: "PASS_RESET",
    workflow: "Auth_Guardian_Flow",
    status: "RETRYING",
    started: "22 mins ago",
    duration: "--",
    payload: { user_id: "usr_9mK3z", email: "bob.t@example.com", reset_token: "tok_…9xQ", timestamp: "2024-01-15T14:22:10Z" },
    actions: [
      {
        id: "act_m3n4",
        channel: "email",
        label: "Password Reset Email",
        target: "bob.t@example.com",
        worker: "worker-02",
        status: "RETRYING",
        duration: "--",
        attempts: "2/3",
        startedAt: "14:22:10.110",
        error: "SMTP 421: Service temporarily unavailable",
        retryHistory: [
          { attempt: 1, at: "14:22:10.115", error: "SMTP 421 Service unavailable" },
          { attempt: 2, at: "14:27:10.115", error: "SMTP 421 Service unavailable" },
        ],
        meta: { provider: "AWS SES", next_retry: "14:32:10 UTC" },
      },
    ],
  },
  {
    id: "mr_exec_c042p",
    event: "SUBSCRIPTION_EXP",
    workflow: "Renewal_Nudge_v1",
    status: "SCHEDULED",
    started: "In 4 hours",
    duration: "--",
    payload: { subscription_id: "sub_7xZ2k", plan: "professional", user_id: "usr_1qB8m", expires_at: "2024-01-16T00:00:00Z" },
    actions: [
      {
        id: "act_o5p6",
        channel: "email",
        label: "Renewal Reminder",
        target: "user@example.com",
        worker: "pending",
        status: "PENDING",
        duration: "--",
        attempts: "0/3",
        startedAt: "--",
      },
      {
        id: "act_q7r8",
        channel: "push",
        label: "Renewal Push",
        target: "iOS · Android",
        worker: "pending",
        status: "PENDING",
        duration: "--",
        attempts: "0/3",
        startedAt: "--",
      },
    ],
  },
  {
    id: "mr_exec_bb921",
    event: "TICKET_UPDATE",
    workflow: "Support_Auto_Notify",
    status: "COMPLETED",
    started: "32 mins ago",
    duration: "210ms",
    payload: { ticket_id: "tkt_5nK2z", status: "resolved", agent: "Maya Chen", user_id: "usr_2pQ9b" },
    actions: [
      {
        id: "act_s9t0",
        channel: "email",
        label: "Resolution Email",
        target: "user@example.com",
        worker: "worker-03",
        status: "COMPLETED",
        duration: "168ms",
        attempts: "1/3",
        startedAt: "13:10:22.880",
        meta: { template: "ticket_resolved.html", provider: "SendGrid" },
      },
      {
        id: "act_u1v2",
        channel: "http",
        label: "CRM Status Update",
        target: "POST api.intercom.io/conversations",
        worker: "worker-01",
        status: "COMPLETED",
        duration: "42ms",
        attempts: "1/3",
        startedAt: "13:10:22.880",
        meta: { status_code: "200 OK" },
      },
    ],
  },
  {
    id: "mr_exec_d318k",
    event: "PAYMENT_FAILED",
    workflow: "Billing_Alert_Flow",
    status: "FAILED",
    started: "45 mins ago",
    duration: "1.2s",
    payload: { invoice_id: "inv_8kL3x", amount: 149.00, currency: "USD", error_code: "card_declined", user_id: "usr_3rC8z" },
    actions: [
      {
        id: "act_w3x4",
        channel: "email",
        label: "Payment Failed Notice",
        target: "user@example.com",
        worker: "worker-02",
        status: "COMPLETED",
        duration: "188ms",
        attempts: "1/3",
        startedAt: "13:57:04.330",
        meta: { template: "payment_failed.html", provider: "AWS SES" },
      },
      {
        id: "act_y5z6",
        channel: "webhook",
        label: "Billing Webhook",
        target: "https://api.internal/billing",
        worker: "worker-01",
        status: "FAILED",
        duration: "1.2s",
        attempts: "3/3",
        startedAt: "13:57:04.330",
        error: "POST /billing — 503 Service Unavailable",
        retryHistory: [
          { attempt: 1, at: "13:57:04.335", error: "503 Service Unavailable" },
          { attempt: 2, at: "14:02:04.335", error: "503 Service Unavailable" },
          { attempt: 3, at: "14:07:04.335", error: "503 Service Unavailable" },
        ],
      },
    ],
  },
]

// ─── Components ───────────────────────────────────────────────────────────────

const channelMeta: Record<ActionChannel, { icon: typeof Mail01Icon; label: string; color: string }> = {
  email:   { icon: Mail01Icon,         label: "Email",   color: "text-blue-400" },
  sse:     { icon: BoltIcon,           label: "SSE",     color: "text-yellow-400" },
  push:    { icon: Notification01Icon, label: "Push",    color: "text-purple-400" },
  webhook: { icon: WebhookIcon,        label: "Webhook", color: "text-orange-400" },
  slack:   { icon: FlowConnectionIcon, label: "Slack",   color: "text-green-400" },
  http:    { icon: ApiIcon,            label: "HTTP",    color: "text-cyan-400" },
}

const statusStyle: Record<string, string> = {
  COMPLETED:       "text-primary border-primary/20 bg-primary/5",
  FAILED:          "text-error border-error/20 bg-error/10",
  RETRYING:        "text-tertiary border-tertiary/20 bg-tertiary/5",
  SCHEDULED:       "text-on-surface-variant border-outline bg-surface-container-high",
  PARTIAL_FAILURE: "text-tertiary border-tertiary/20 bg-tertiary/5",
  PENDING:         "text-outline border-outline-variant bg-surface-container",
  SKIPPED:         "text-outline border-outline-variant bg-surface-container",
}
const statusDot: Record<string, string> = {
  COMPLETED:       "bg-primary",
  FAILED:          "bg-error",
  RETRYING:        "bg-tertiary animate-pulse",
  SCHEDULED:       "bg-outline",
  PARTIAL_FAILURE: "bg-tertiary animate-pulse",
  PENDING:         "bg-outline",
  SKIPPED:         "bg-outline",
}

function StatusBadge({ status }: { status: string }) {
  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-[10px] font-mono font-bold tracking-wider uppercase shrink-0",
      statusStyle[status] ?? statusStyle.SCHEDULED
    )}>
      <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", statusDot[status] ?? "bg-outline")} />
      {status.replace(/_/g, " ")}
    </span>
  )
}

function ActionCard({ action }: { action: ActionRecord }) {
  const [expanded, setExpanded] = useState(false)
  const ch = channelMeta[action.channel]
  const failed = action.status === "FAILED"
  const retrying = action.status === "RETRYING"
  const completed = action.status === "COMPLETED"
  const hasExpand = (action.retryHistory?.length ?? 0) > 0 || !!action.meta

  return (
    <div className={cn(
      "rounded border transition-colors",
      failed   ? "border-error/30 bg-error/[0.03]" :
      retrying ? "border-tertiary/30 bg-tertiary/[0.03]" :
      "border-outline-variant bg-surface-container-low/40"
    )}>
      <div className="px-3 py-3">
        <div className="flex items-start gap-3">
          {/* Channel icon */}
          <div className={cn(
            "w-8 h-8 rounded border flex items-center justify-center shrink-0 mt-0.5",
            failed   ? "border-error/30 bg-error/10" :
            retrying ? "border-tertiary/30 bg-tertiary/10" :
            "border-outline-variant bg-surface-container"
          )}>
            <Icon icon={ch.icon} size={15} className={ch.color} />
          </div>

          <div className="flex-1 min-w-0">
            {/* Label row */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-[12px] font-semibold text-on-surface truncate">{action.label}</span>
                <span className={cn("text-[10px] font-mono shrink-0", ch.color)}>{ch.label}</span>
              </div>
              <StatusBadge status={action.status} />
            </div>

            {/* Target */}
            <p className="font-mono text-[11px] text-on-surface-variant mt-0.5 truncate">{action.target}</p>

            {/* Worker · duration · attempts */}
            <div className="flex items-center gap-3 mt-1.5 text-[10px] font-mono text-outline">
              <span>{action.worker}</span>
              <span className="w-px h-2.5 bg-outline-variant" />
              <span>{action.duration}</span>
              <span className="w-px h-2.5 bg-outline-variant" />
              <span className={cn("font-semibold", parseInt(action.attempts) >= 3 && (failed) ? "text-error" : "")}>
                {action.attempts} attempts
              </span>
            </div>

            {/* Inline error */}
            {action.error && (
              <div className="mt-2 flex items-start gap-2 bg-error/10 border border-error/20 rounded px-2.5 py-1.5">
                <Icon icon={Alert01Icon} size={12} className="text-error shrink-0 mt-0.5" />
                <p className="font-mono text-[11px] text-error leading-snug">{action.error}</p>
              </div>
            )}
          </div>
        </div>

        {/* Buttons row */}
        <div className="flex items-center justify-between mt-3 pl-11">
          <div className="flex gap-1.5">
            {(failed || retrying) && (
              <button className="flex items-center gap-1 px-2.5 py-1 rounded bg-error/10 border border-error/20 text-error text-[11px] font-mono hover:bg-error/20 transition-colors">
                <Icon icon={ReplayIcon} size={11} />
                Retry
              </button>
            )}
            {completed && (
              <button className="flex items-center gap-1 px-2.5 py-1 rounded border border-outline-variant text-on-surface-variant text-[11px] font-mono hover:bg-surface-container-high hover:text-on-surface transition-colors">
                <Icon icon={ReplayIcon} size={11} />
                Resend
              </button>
            )}
          </div>
          {hasExpand && (
            <button
              onClick={() => setExpanded((p) => !p)}
              className="flex items-center gap-1 text-[10px] font-mono text-outline hover:text-on-surface transition-colors"
            >
              <Icon
                icon={ChevronRightIcon}
                size={11}
                className={cn("transition-transform duration-150", expanded && "rotate-90")}
              />
              {expanded ? "Less" : "Details"}
            </button>
          )}
        </div>
      </div>

      {/* Expandable section */}
      {expanded && (
        <div className="border-t border-outline-variant/40 mx-3 pt-3 pb-3 space-y-3">
          {action.meta && (
            <div className="grid grid-cols-2 gap-x-6 gap-y-1">
              {Object.entries(action.meta).map(([k, v]) => (
                <div key={k} className="flex gap-2 items-baseline min-w-0">
                  <span className="text-[10px] font-mono text-outline shrink-0">{k}</span>
                  <span className="text-[11px] font-mono text-on-surface-variant truncate">{v}</span>
                </div>
              ))}
            </div>
          )}
          {(action.retryHistory?.length ?? 0) > 0 && (
            <div>
              <p className="text-[10px] font-mono uppercase tracking-wider text-outline mb-2">Retry History</p>
              <div className="relative pl-5 space-y-3">
                <div className="absolute left-[5px] top-1 bottom-1 w-px bg-outline-variant/60" />
                {action.retryHistory!.map((r) => (
                  <div key={r.attempt} className="relative">
                    <div className="absolute -left-[20px] top-1 w-2.5 h-2.5 rounded-full bg-error border-2 border-background" />
                    <span className="font-mono text-[10px] text-outline">Attempt {r.attempt} · {r.at}</span>
                    <p className="font-mono text-[11px] text-error/80 mt-0.5">{r.error}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function DetailPanel({
  execution,
  onClose,
}: {
  execution: Execution
  onClose: () => void
}) {
  const [payloadOpen, setPayloadOpen] = useState(false)
  const failedCount = execution.actions.filter((a) => a.status === "FAILED" || a.status === "RETRYING").length
  const completedCount = execution.actions.filter((a) => a.status === "COMPLETED").length
  const workerSet = new Set(execution.actions.map((a) => a.worker).filter((w) => w !== "pending"))

  return (
    <aside className="w-[480px] border-l border-outline-variant bg-background flex flex-col shrink-0">
      {/* Header */}
      <div className="px-4 py-3 border-b border-outline-variant bg-surface-container-low flex items-start justify-between gap-3 shrink-0">
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-mono text-[13px] text-primary font-semibold">{execution.id}</span>
            <StatusBadge status={execution.status} />
          </div>
          <p className="text-[12px] text-on-surface-variant mt-0.5">
            <span className="font-mono">{execution.event}</span>
            <span className="text-outline mx-1.5">→</span>
            <span>{execution.workflow}</span>
          </p>
          <div className="flex items-center gap-3 mt-1.5 text-[10px] font-mono text-outline">
            <span>Started {execution.started}</span>
            <span className="w-px h-2.5 bg-outline-variant" />
            <span>{workerSet.size} worker{workerSet.size !== 1 ? "s" : ""}</span>
            <span className="w-px h-2.5 bg-outline-variant" />
            <span className="text-primary">{completedCount} ok</span>
            {failedCount > 0 && (
              <>
                <span className="w-px h-2.5 bg-outline-variant" />
                <span className="text-error">{failedCount} failed</span>
              </>
            )}
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1 hover:bg-surface-container-high rounded transition-colors text-on-surface-variant shrink-0 mt-0.5"
        >
          <Icon icon={Cancel01Icon} size={16} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Dispatch indicator */}
        <div className="px-4 pt-4 pb-2">
          <div className="flex items-center gap-2 text-[10px] font-mono text-outline">
            <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
            <span>
              EVENT_RECEIVED · payload validated · {execution.actions.length} action{execution.actions.length !== 1 ? "s" : ""} dispatched in parallel
            </span>
          </div>
          {/* Fork line */}
          <div className="relative mt-1.5 mb-1 pl-[3px]">
            <div className="w-px h-3 bg-outline-variant" />
            <div className="flex items-center gap-[3px]">
              {execution.actions.map((_, i) => (
                <div key={i} className="w-px h-3 bg-outline-variant" />
              ))}
            </div>
          </div>
        </div>

        {/* Action cards */}
        <div className="px-4 pb-2 space-y-2">
          {execution.actions.map((action) => (
            <ActionCard key={action.id} action={action} />
          ))}
        </div>

        {/* Event Payload (collapsible) */}
        <div className="px-4 py-3 border-t border-outline-variant mt-2">
          <button
            onClick={() => setPayloadOpen((p) => !p)}
            className="w-full flex items-center justify-between text-left"
          >
            <span className="text-[10px] font-mono uppercase tracking-wider text-outline">Event Payload</span>
            <Icon icon={ChevronRightIcon} size={12} className={cn("text-outline transition-transform duration-150", payloadOpen && "rotate-90")} />
          </button>
          {payloadOpen && (
            <pre className="mt-2 bg-surface-container border border-outline-variant rounded p-3 text-[11px] font-mono text-on-surface-variant overflow-auto leading-relaxed whitespace-pre-wrap">
              {JSON.stringify(execution.payload, null, 2)}
            </pre>
          )}
        </div>
      </div>

      {/* Footer actions */}
      <div className="px-4 py-3 border-t border-outline-variant flex gap-2 shrink-0">
        <button className="flex-1 py-1.5 bg-surface-container border border-outline-variant hover:bg-surface-container-high rounded text-[12px] font-mono transition-all">
          View Logs
        </button>
        <button className="flex-1 py-1.5 bg-primary text-on-primary hover:opacity-90 rounded text-[12px] font-mono transition-all flex items-center justify-center gap-1.5">
          <Icon icon={ReplayIcon} size={13} />
          Re-run All
        </button>
      </div>
    </aside>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export function ExecutionsPage() {
  const [selectedId, setSelectedId] = useState<string | null>("mr_exec_8f11a")
  const [copied, setCopied] = useState<string | null>(null)
  const selected = executions.find((e) => e.id === selectedId)

  function copyId(id: string) {
    navigator.clipboard.writeText(id)
    setCopied(id)
    setTimeout(() => setCopied(null), 1200)
  }

  return (
    <div className="flex flex-col h-[calc(100vh-3rem)] overflow-hidden">
      {/* Toolbar */}
      <div className="px-4 py-2.5 border-b border-outline-variant bg-surface-container-low flex items-center gap-3 shrink-0">
        <div className="flex items-center bg-background border border-outline-variant rounded px-3 py-1.5 flex-1 max-w-sm gap-2">
          <Icon icon={Search01Icon} size={13} className="text-outline shrink-0" />
          <input
            className="bg-transparent border-none text-[13px] w-full placeholder:text-outline/40 font-mono outline-none"
            placeholder="Filter by ID, event, or workflow…"
          />
        </div>
        <div className="flex gap-2">
          {["Event Type", "Workflow", "Status"].map((f) => (
            <button key={f} className="flex items-center gap-1.5 px-3 py-1.5 border border-outline-variant bg-background hover:bg-surface-container-high transition-all rounded text-[12px] font-mono">
              <Icon icon={FilterIcon} size={13} className="text-outline" />
              {f}
            </button>
          ))}
        </div>
        <div className="ml-auto">
          <button className="flex items-center gap-1.5 px-3 py-1.5 border border-outline-variant bg-background hover:bg-surface-container-high transition-all rounded text-[12px] font-mono">
            <Icon icon={Refresh01Icon} size={13} />
            Refresh
          </button>
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 flex overflow-hidden">
        {/* Executions table */}
        <div className="flex-1 overflow-auto bg-surface-container-low">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-surface-container-low z-10 border-b border-outline-variant">
              <tr>
                {["Execution ID", "Event", "Workflow", "Status", "Started", "Actions", "Duration"].map((h, i) => (
                  <th
                    key={h}
                    className={cn(
                      "px-4 py-3 text-[10px] font-mono uppercase tracking-wider text-outline font-normal whitespace-nowrap",
                      i === 6 && "text-right"
                    )}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30">
              {executions.map((row) => {
                const failedActions = row.actions.filter((a) => a.status === "FAILED" || a.status === "RETRYING").length
                return (
                  <tr
                    key={row.id}
                    onClick={() => setSelectedId(row.id === selectedId ? null : row.id)}
                    className={cn(
                      "cursor-pointer transition-colors group",
                      selectedId === row.id
                        ? "bg-surface-container-high/60"
                        : "hover:bg-surface-container-high/30"
                    )}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[12px] text-primary">{row.id}</span>
                        <button
                          onClick={(e) => { e.stopPropagation(); copyId(row.id) }}
                          className="opacity-0 group-hover:opacity-100 text-outline hover:text-primary transition-all"
                        >
                          <Icon icon={Copy01Icon} size={12} />
                        </button>
                        {copied === row.id && <span className="text-[10px] font-mono text-primary">copied</span>}
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-on-surface-variant">{row.event}</td>
                    <td className="px-4 py-3 text-[12px] text-on-surface">{row.workflow}</td>
                    <td className="px-4 py-3"><StatusBadge status={row.status} /></td>
                    <td className="px-4 py-3 font-mono text-[12px] text-on-surface-variant whitespace-nowrap">{row.started}</td>
                    {/* Action icon strip */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        {row.actions.map((a) => {
                          const ch = channelMeta[a.channel]
                          return (
                            <span
                              key={a.id}
                              title={`${ch.label}: ${a.status}`}
                              className={cn(
                                "w-5 h-5 rounded flex items-center justify-center border",
                                a.status === "COMPLETED" ? "border-primary/20 bg-primary/5" :
                                a.status === "FAILED"    ? "border-error/30 bg-error/10" :
                                a.status === "RETRYING"  ? "border-tertiary/30 bg-tertiary/10" :
                                "border-outline-variant bg-surface-container"
                              )}
                            >
                              <Icon
                                icon={ch.icon}
                                size={11}
                                className={
                                  a.status === "COMPLETED" ? "text-primary" :
                                  a.status === "FAILED"    ? "text-error" :
                                  a.status === "RETRYING"  ? "text-tertiary" :
                                  "text-outline"
                                }
                              />
                            </span>
                          )
                        })}
                        {failedActions > 0 && (
                          <span className="ml-1 font-mono text-[10px] text-error">{failedActions} failed</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono text-[12px] text-right text-on-surface-variant">{row.duration}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Detail panel */}
        {selectedId && selected && (
          <DetailPanel execution={selected} onClose={() => setSelectedId(null)} />
        )}
      </div>

      {/* Footer */}
      <footer className="h-9 bg-surface-container border-t border-outline-variant px-4 flex items-center justify-between text-on-surface-variant shrink-0">
        <div className="flex items-center gap-6 font-mono text-[11px]">
          <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary" />248 executions (last hr)</span>
          <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-error" />12 failed</span>
          <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-tertiary" />4 retrying</span>
          <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary" />avg 96ms</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span>Auto-refresh in 8s</span>
          <div className="w-20 h-1 bg-surface-container-highest rounded-full overflow-hidden">
            <div className="h-full bg-primary w-2/3" />
          </div>
        </div>
      </footer>
    </div>
  )
}
