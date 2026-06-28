import { useState } from "react"
import { Icon } from "@/components/icons"
import { Add01Icon, Cancel01Icon, EyeIcon, Copy01Icon } from "@/components/icons"
import { useAppStore } from "@/store/app-store"

const defaultSchema = `{
  "user_id": "string",
  "email": "string",
  "timestamp": "iso8601",
  "metadata": {
    "source": "web"
  }
}`

export function CreateEventModal() {
  const { isCreateEventModalOpen, closeCreateEventModal } = useAppStore()
  const [testOnCreate, setTestOnCreate] = useState(true)
  const [copied, setCopied] = useState(false)

  function handleCopy() {
    navigator.clipboard.writeText(defaultSchema).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    })
  }

  if (!isCreateEventModalOpen) return null

  return (
    <div
      className="fixed inset-0 z-[60] bg-background/80 backdrop-blur-md flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && closeCreateEventModal()}
    >
      <div className="w-full max-w-3xl bg-surface-container border border-outline-variant rounded-xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-outline-variant flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent-green/10 flex items-center justify-center">
              <Icon icon={Add01Icon} size={20} className="text-accent-green" />
            </div>
            <div>
              <h2 className="text-headline-sm text-on-surface">Create New Event</h2>
              <p className="text-label-md text-on-surface-variant">Define a custom trigger to automate your emails.</p>
            </div>
          </div>
          <button
            onClick={closeCreateEventModal}
            className="text-on-surface-variant hover:text-on-surface transition-colors p-2"
          >
            <Icon icon={Cancel01Icon} size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-6 overflow-y-auto flex-1 space-y-6">
          {/* Event Identity */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-label-md text-on-surface-variant block uppercase tracking-wider">Event Name</label>
              <input
                className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-4 py-3 text-on-surface text-body-md focus:border-accent-green focus:ring-1 focus:ring-accent-green outline-none transition-all placeholder:text-outline/50"
                placeholder="e.g., USER_REGISTERED"
                type="text"
              />
            </div>
            <div className="space-y-2">
              <label className="text-label-md text-on-surface-variant block uppercase tracking-wider">Category</label>
              <select className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-4 py-3 text-on-surface text-body-md focus:border-accent-green outline-none transition-all appearance-none">
                <option>Authentication</option>
                <option>Billing</option>
                <option>Engagement</option>
                <option>System</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-label-md text-on-surface-variant block uppercase tracking-wider">Description</label>
            <textarea
              className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-4 py-3 text-on-surface text-body-md focus:border-accent-green focus:ring-1 focus:ring-accent-green outline-none transition-all placeholder:text-outline/50 resize-none"
              placeholder="Briefly explain when this event is triggered..."
              rows={2}
            />
          </div>

          {/* Schema Editor */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-label-md text-on-surface-variant block uppercase tracking-wider">Payload Schema (JSON)</label>
              <span className="text-[10px] text-accent-green font-mono bg-accent-green/10 px-2 py-0.5 rounded">VALID JSON</span>
            </div>
            <div className="relative">
              <div className="absolute top-3 left-4 flex gap-1.5 opacity-30">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
              </div>
              <div className="w-full bg-[#0d1117] border border-outline-variant rounded-lg font-mono text-body-md p-4 pt-10 h-48 overflow-y-auto">
                <pre className="text-[#79c0ff] text-[12px] leading-relaxed">
                  <span className="text-on-surface-variant">{"{"}</span>{"\n"}
                  {"  "}<span className="text-[#ff7b72]">"user_id"</span>: <span className="text-[#a5d6ff]">"string"</span>,{"\n"}
                  {"  "}<span className="text-[#ff7b72]">"email"</span>: <span className="text-[#a5d6ff]">"string"</span>,{"\n"}
                  {"  "}<span className="text-[#ff7b72]">"timestamp"</span>: <span className="text-[#a5d6ff]">"iso8601"</span>,{"\n"}
                  {"  "}<span className="text-[#ff7b72]">"metadata"</span>: {"{"}{"\n"}
                  {"    "}<span className="text-[#ff7b72]">"source"</span>: <span className="text-[#a5d6ff]">"web"</span>{"\n"}
                  {"  "}{"}"}{"\n"}
                  <span className="text-on-surface-variant">{"}"}</span>
                </pre>
              </div>
              <button
                onClick={handleCopy}
                className="absolute bottom-3 right-4 text-outline hover:text-on-surface transition-colors flex items-center gap-1 text-label-md"
                type="button"
              >
                <Icon icon={Copy01Icon} size={14} />
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>

          {/* Test Toggle */}
          <div className="p-4 rounded-lg bg-surface-container border border-outline-variant flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center text-on-surface-variant">
                <Icon icon={EyeIcon} size={18} />
              </div>
              <div>
                <div className="text-body-md font-medium">Test Event on Create</div>
                <div className="text-label-md text-on-surface-variant">Fire a sample webhook immediately</div>
              </div>
            </div>
            <button
              onClick={() => setTestOnCreate(!testOnCreate)}
              className={`relative w-11 h-6 rounded-full transition-colors ${testOnCreate ? "bg-accent-green" : "bg-surface-container-highest"}`}
            >
              <span
                className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${testOnCreate ? "translate-x-5" : "translate-x-0.5"}`}
              />
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-6 border-t border-outline-variant flex items-center justify-between bg-surface-container-low/50">
          <button
            onClick={closeCreateEventModal}
            className="px-6 py-2.5 rounded-lg border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-all text-label-md"
          >
            Cancel
          </button>
          <div className="flex items-center gap-4">
            <button className="px-6 py-2.5 rounded-lg border border-outline-variant text-primary hover:bg-primary/5 transition-all text-label-md flex items-center gap-2">
              <Icon icon={EyeIcon} size={14} />
              Preview
            </button>
            <button className="px-8 py-2.5 rounded-lg bg-accent-green text-background font-bold hover:brightness-110 active:scale-95 transition-all text-label-md shadow-lg shadow-accent-green/20">
              Create Event
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
