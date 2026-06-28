import { Icon } from "@/components/icons"
import { GlobeIcon, Add01Icon, CheckmarkCircle01Icon, Alert01Icon } from "@/components/icons"

const domains = [
  { domain: "mail.techflow.io", status: "Verified", spf: true, dkim: true, dmarc: true },
  { domain: "notifications.startupco.dev", status: "Pending", spf: true, dkim: false, dmarc: false },
  { domain: "alerts.enterprise.com", status: "Error", spf: false, dkim: false, dmarc: false },
]

export function DomainsPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-display leading-none">Sending Domains</h1>
          <p className="text-body-lg text-on-surface-variant mt-2">Manage and verify your email sending domains.</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-on-primary px-5 py-2.5 rounded-lg text-label-md font-bold hover:opacity-90 transition-all">
          <Icon icon={Add01Icon} size={16} />
          Add Domain
        </button>
      </div>

      {/* Domains Table */}
      <div className="bg-surface-container-low border border-outline-variant rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead className="border-b border-outline-variant">
            <tr>
              {["Domain", "Status", "SPF", "DKIM", "DMARC", "Actions"].map((h) => (
                <th key={h} className="px-6 py-4 text-left text-label-md text-on-surface-variant uppercase tracking-wider">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant">
            {domains.map((row) => (
              <tr key={row.domain} className="hover:bg-surface-variant/20 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Icon icon={GlobeIcon} size={18} className="text-on-surface-variant" />
                    <span className="text-body-md text-on-surface font-medium">{row.domain}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-2.5 py-1 rounded-full text-label-md font-medium ${
                      row.status === "Verified"
                        ? "bg-green-500/10 text-green-400"
                        : row.status === "Pending"
                        ? "bg-yellow-500/10 text-yellow-400"
                        : "bg-error/10 text-error"
                    }`}
                  >
                    {row.status}
                  </span>
                </td>
                {[row.spf, row.dkim, row.dmarc].map((val, i) => (
                  <td key={i} className="px-6 py-4">
                    <Icon
                      icon={val ? CheckmarkCircle01Icon : Alert01Icon}
                      size={18}
                      className={val ? "text-green-400" : "text-error"}
                    />
                  </td>
                ))}
                <td className="px-6 py-4">
                  <button className="text-primary text-label-md hover:underline">
                    {row.status === "Verified" ? "View DNS" : "Verify"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* DNS info card */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 flex gap-4">
        <Icon icon={GlobeIcon} size={20} className="text-primary shrink-0 mt-0.5" />
        <div>
          <p className="text-label-md font-bold text-primary uppercase tracking-wider">How DNS Verification Works</p>
          <p className="text-body-md text-on-surface-variant mt-1 leading-relaxed">
            Add the provided SPF, DKIM, and DMARC records to your DNS provider. Verification usually completes within 24–48 hours. All three records are required for optimal deliverability scores.
          </p>
        </div>
      </div>
    </div>
  )
}
