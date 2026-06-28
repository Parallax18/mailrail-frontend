import { useState } from "react"
import { Icon } from "@/components/icons"
import {
  Add01Icon,
  FilterIcon,
  Download01Icon,
  MoreVerticalIcon,
  Copy01Icon,
  Shield01Icon,
  ArrowRight01Icon,
} from "@/components/icons"
import { cn } from "@/lib/utils"
import { useAppStore } from "@/store/app-store"

const apiKeys = [
  {
    name: "Production Primary",
    token: "mk_live_••••••••••••e42f",
    active: true,
    permissions: ["READ", "WRITE"],
    lastUsed: "2 mins ago",
  },
  {
    name: "Staging Environment",
    token: "mk_test_••••••••••••a910",
    active: true,
    permissions: ["READ"],
    lastUsed: "14 hours ago",
  },
  {
    name: "Legacy Webhook Key",
    token: "mk_live_••••••••••••f221",
    active: false,
    permissions: ["WRITE"],
    lastUsed: "Never",
  },
]

const securityTips = [
  "Never commit your API keys to version control (Git, SVN, etc.).",
  "Rotate your keys every 90 days to minimize security risks.",
  "Use separate keys for development, staging, and production environments.",
]

export function ApiKeysPage() {
  const openNewApiKeyModal = useAppStore((s) => s.openNewApiKeyModal)
  const [copiedToken, setCopiedToken] = useState<string | null>(null)

  function copyToken(token: string) {
    navigator.clipboard.writeText(token).then(() => {
      setCopiedToken(token)
      setTimeout(() => setCopiedToken(null), 1500)
    })
  }

  return (
    <div className="p-6 max-w-7xl mx-auto w-full space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-headline-lg text-on-background mb-1">API Key Management</h2>
        <p className="text-body-md text-on-surface-variant">
          Securely manage your application credentials and track usage limits across your environment.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-3 gap-6">
        {/* Usage Card */}
        <div className="col-span-2 border border-outline-variant p-6 rounded-xl relative overflow-hidden group">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-headline-sm text-on-background mb-1">Monthly Usage Limit</h3>
              <p className="text-label-md text-outline">Resetting in 12 days</p>
            </div>
            <span className="text-headline-lg font-bold text-primary">84%</span>
          </div>
          <div className="space-y-4">
            <div className="w-full h-3 bg-surface-container-highest rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full transition-all duration-1000 w-[84%]" />
            </div>
            <div className="flex justify-between text-label-md font-medium">
              <span className="text-outline">42,000 / 50,000 Requests</span>
              <span className="text-primary hover:underline cursor-pointer">Upgrade Plan</span>
            </div>
          </div>
          <div className="absolute bottom-0 right-0 opacity-10 pointer-events-none group-hover:opacity-20 transition-opacity text-[120px] text-on-surface-variant leading-none">
            ≡
          </div>
        </div>

        {/* Docs Card */}
        <div className="border border-outline-variant rounded-xl overflow-hidden bg-surface-container-low hover:border-primary transition-all cursor-pointer group">
          <div className="h-32 w-full bg-surface-container-high flex items-center justify-center">
            <div className="w-16 h-16 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
              <Icon icon={ArrowRight01Icon} size={28} />
            </div>
          </div>
          <div className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Icon icon={Shield01Icon} size={20} className="text-primary" />
              <h3 className="text-label-md font-bold text-on-background uppercase tracking-wider">Developer API</h3>
            </div>
            <p className="text-body-md text-on-surface-variant mb-4">
              Integrate Mailrail directly into your existing stack with our RESTful endpoints.
            </p>
            <span className="text-label-md text-primary font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
              View Documentation <Icon icon={ArrowRight01Icon} size={14} />
            </span>
          </div>
        </div>
      </div>

      {/* API Keys Table */}
      <div className="border border-outline-variant rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-outline-variant flex items-center justify-between">
          <h3 className="text-headline-sm text-on-background">Active API Keys</h3>
          <div className="flex items-center gap-2">
            <button className="p-2 border border-outline-variant rounded hover:bg-surface-variant transition-colors text-on-surface-variant">
              <Icon icon={FilterIcon} size={16} />
            </button>
            <button className="p-2 border border-outline-variant rounded hover:bg-surface-variant transition-colors text-on-surface-variant">
              <Icon icon={Download01Icon} size={16} />
            </button>
            <button
              onClick={openNewApiKeyModal}
              className="flex items-center gap-2 bg-primary text-on-primary px-4 py-2 rounded-lg text-label-md hover:opacity-90 active:scale-95 transition-all"
            >
              <Icon icon={Add01Icon} size={16} />
              Generate New API Key
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-surface-container-low">
                {["KEY NAME", "TOKEN", "STATUS", "PERMISSIONS", "LAST USED", "ACTIONS"].map((h, i) => (
                  <th
                    key={h}
                    className={cn(
                      "px-6 py-3 text-left text-label-md text-outline border-b border-outline-variant",
                      i === 5 && "text-right"
                    )}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {apiKeys.map((key) => (
                <tr key={key.name} className="hover:bg-surface-container-highest transition-colors">
                  <td className="px-6 py-4 text-body-md font-medium text-on-background">{key.name}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 group/key">
                      <code className="font-mono text-label-md text-outline">{key.token}</code>
                      <button
                        onClick={() => copyToken(key.token)}
                        className="opacity-0 group-hover/key:opacity-100 transition-opacity hover:text-primary text-on-surface-variant"
                      >
                        <Icon icon={Copy01Icon} size={14} />
                      </button>
                      {copiedToken === key.token && (
                        <span className="text-[10px] text-primary">Copied!</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {key.active ? (
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-label-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-surface-container-highest text-outline text-label-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-outline" />
                        Paused
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-1">
                      {key.permissions.map((p) => (
                        <span key={p} className="px-1.5 py-0.5 border border-outline-variant rounded text-[10px] text-outline">
                          {p}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-body-md text-outline">{key.lastUsed}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-outline hover:text-on-background">
                      <Icon icon={MoreVerticalIcon} size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Security Footer */}
      <footer className="p-6 border border-outline-variant border-dashed rounded-xl flex items-start gap-4">
        <div className="bg-primary/10 p-2 rounded shrink-0">
          <Icon icon={Shield01Icon} size={24} className="text-primary" />
        </div>
        <div>
          <h4 className="text-label-md font-bold text-on-background mb-2">Security Best Practices</h4>
          <ul className="space-y-2 text-body-md text-on-surface-variant">
            {securityTips.map((tip) => (
              <li key={tip} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  )
}
