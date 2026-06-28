import { Icon } from "@/components/icons"
import {
  Search01Icon,
  Notification01Icon,
  Add01Icon,
  Activity01Icon,
} from "@/components/icons"
import { useAppStore } from "@/store/app-store"

export function Topbar() {
  const openCreateEventModal = useAppStore((s) => s.openCreateEventModal)

  return (
    <header className="flex items-center justify-between px-6 h-12 w-full border-b border-outline-variant bg-background sticky top-0 z-40">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-64 focus-within:ring-1 focus-within:ring-primary/50 rounded transition-all">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-outline">
            <Icon icon={Search01Icon} size={13} />
          </span>
          <input
            className="w-full bg-surface-container-low border border-outline-variant rounded px-3 pl-8 py-1.5 text-[13px] focus:outline-none placeholder:text-outline/40 font-mono"
            placeholder="Search executions, events…"
            type="text"
          />
        </div>
        <div className="flex items-center gap-2 text-[11px] font-mono text-on-surface-variant">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
          System Operational
        </div>
      </div>

      <div className="flex items-center gap-1">
        <button className="w-8 h-8 flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors hover:bg-surface-container-high rounded">
          <Icon icon={Activity01Icon} size={16} />
        </button>
        <button className="w-8 h-8 flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors hover:bg-surface-container-high rounded">
          <Icon icon={Notification01Icon} size={16} />
        </button>
        <div className="h-6 w-px bg-outline-variant mx-2" />
        <button
          onClick={openCreateEventModal}
          className="flex items-center gap-1.5 bg-primary text-on-primary px-3 py-1.5 rounded text-[12px] font-semibold hover:opacity-90 transition-all active:scale-95"
        >
          <Icon icon={Add01Icon} size={14} />
          Publish Event
        </button>
      </div>
    </header>
  )
}
