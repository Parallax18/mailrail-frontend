import { useState } from "react"
import { Icon } from "@/components/icons"
import { Cancel01Icon, Alert01Icon } from "@/components/icons"
import { useAppStore } from "@/store/app-store"

const permissions = ["Read", "Write", "Admin"] as const

export function NewApiKeyModal() {
  const { isNewApiKeyModalOpen, closeNewApiKeyModal } = useAppStore()
  const [selectedPerms, setSelectedPerms] = useState<string[]>([])
  const [isGenerating, setIsGenerating] = useState(false)

  function togglePerm(perm: string) {
    setSelectedPerms((prev) =>
      prev.includes(perm) ? prev.filter((p) => p !== perm) : [...prev, perm]
    )
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsGenerating(true)
    setTimeout(() => {
      setIsGenerating(false)
      closeNewApiKeyModal()
    }, 1500)
  }

  if (!isNewApiKeyModalOpen) return null

  return (
    <div
      className="fixed inset-0 z-[60] backdrop-blur-md bg-background/80 flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && closeNewApiKeyModal()}
    >
      <div className="relative w-full max-w-lg bg-surface-container border border-outline-variant p-6 rounded-xl shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-headline-lg text-on-surface">Generate New API Key</h3>
            <p className="text-body-md text-on-surface-variant mt-1">
              Create a unique token to authenticate with the Mailrail API.
            </p>
          </div>
          <button
            onClick={closeNewApiKeyModal}
            className="text-on-surface-variant hover:text-on-surface p-2"
          >
            <Icon icon={Cancel01Icon} size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Key Name */}
          <div className="space-y-2">
            <label className="text-label-md text-on-surface block" htmlFor="key-name">Key Name</label>
            <input
              id="key-name"
              className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-4 py-3 text-body-md text-on-surface focus:border-accent-green transition-colors outline-none"
              placeholder="e.g. Production_Analytics_Server"
              type="text"
              required
            />
          </div>

          {/* Permissions */}
          <div className="space-y-3">
            <label className="text-label-md text-on-surface block">Permissions</label>
            <div className="grid grid-cols-3 gap-4">
              {permissions.map((perm) => (
                <label
                  key={perm}
                  className={`border rounded-lg p-3 flex items-center gap-3 cursor-pointer hover:border-accent-green transition-all group ${
                    selectedPerms.includes(perm) ? "border-accent-green bg-accent-green/5" : "border-outline-variant"
                  }`}
                >
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={selectedPerms.includes(perm)}
                    onChange={() => togglePerm(perm)}
                  />
                  <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                    selectedPerms.includes(perm)
                      ? "bg-accent-green border-accent-green"
                      : "border-outline-variant"
                  }`}>
                    {selectedPerms.includes(perm) && (
                      <svg className="w-2.5 h-2.5 text-background" fill="currentColor" viewBox="0 0 12 12">
                        <path d="M10 3L5 8.5L2 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                      </svg>
                    )}
                  </div>
                  <span className={`text-body-md ${selectedPerms.includes(perm) ? "text-accent-green" : "group-hover:text-accent-green"}`}>
                    {perm}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Expiration */}
          <div className="space-y-2">
            <label className="text-label-md text-on-surface block" htmlFor="expiration">Expiration</label>
            <select
              id="expiration"
              className="w-full appearance-none bg-surface-container-low border border-outline-variant rounded-lg px-4 py-3 text-body-md text-on-surface focus:border-accent-green transition-colors outline-none"
            >
              <option value="7">7 days</option>
              <option value="30">30 days</option>
              <option value="90">90 days</option>
              <option value="0">Never</option>
            </select>
          </div>

          {/* Security Warning */}
          <div className="bg-tertiary/5 border border-tertiary/20 p-4 rounded-lg flex gap-4">
            <Icon icon={Alert01Icon} size={20} className="text-tertiary shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-label-md font-bold text-tertiary uppercase tracking-wider">Security Warning</p>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                For your security, this key will only be shown{" "}
                <span className="font-bold underline">once</span>. Make sure to copy and store it
                in a secure password manager immediately. We cannot recover lost keys.
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-4 pt-4">
            <button
              type="button"
              onClick={closeNewApiKeyModal}
              className="px-6 py-2.5 text-label-md text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isGenerating}
              className="px-8 py-2.5 bg-accent-green text-background rounded-lg font-bold text-label-md hover:brightness-110 active:scale-95 transition-all shadow-[0_0_20px_rgba(125,220,82,0.2)] disabled:opacity-70"
            >
              {isGenerating ? "Generating..." : "Generate Key"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
