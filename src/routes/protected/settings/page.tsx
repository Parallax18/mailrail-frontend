import { Icon } from "@/components/icons"
import { UserIcon, Key01Icon, Notification01Icon, Shield01Icon, Mail01Icon } from "@/components/icons"

const sections = [
  {
    icon: UserIcon,
    title: "Profile",
    desc: "Update your personal information and avatar.",
    fields: [
      { label: "Full Name", value: "Alex Rivera", type: "text" },
      { label: "Email", value: "alex.rivera@mailrail.io", type: "email" },
      { label: "Role", value: "Admin", type: "text", readonly: true },
    ],
  },
  {
    icon: Mail01Icon,
    title: "Sending Identity",
    desc: "Configure your default sender name and reply-to address.",
    fields: [
      { label: "Default From Name", value: "Mailrail Notifications", type: "text" },
      { label: "Default From Address", value: "noreply@techflow.io", type: "email" },
      { label: "Reply-To Address", value: "support@techflow.io", type: "email" },
    ],
  },
]

export function SettingsPage() {
  return (
    <div className="p-6 max-w-3xl space-y-6">
      <div>
        <h1 className="text-display leading-none">Settings</h1>
        <p className="text-body-lg text-on-surface-variant mt-2">Manage your account and workspace preferences.</p>
      </div>

      {/* Nav tabs */}
      <div className="flex gap-1 border-b border-outline-variant pb-0">
        {[
          { icon: UserIcon, label: "Profile" },
          { icon: Mail01Icon, label: "Sending" },
          { icon: Key01Icon, label: "Security" },
          { icon: Notification01Icon, label: "Notifications" },
          { icon: Shield01Icon, label: "Compliance" },
        ].map((tab, i) => (
          <button
            key={tab.label}
            className={`flex items-center gap-2 px-4 py-3 text-label-md border-b-2 transition-colors -mb-px ${
              i === 0
                ? "border-primary text-primary"
                : "border-transparent text-on-surface-variant hover:text-on-surface"
            }`}
          >
            <Icon icon={tab.icon} size={14} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Form Sections */}
      {sections.map((section) => (
        <div key={section.title} className="bg-surface-container-low border border-outline-variant rounded-2xl p-6 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-secondary-container flex items-center justify-center">
              <Icon icon={section.icon} size={18} className="text-on-secondary-container" />
            </div>
            <div>
              <h3 className="text-headline-sm">{section.title}</h3>
              <p className="text-label-md text-on-surface-variant">{section.desc}</p>
            </div>
          </div>
          <div className="space-y-4">
            {section.fields.map((field) => (
              <div key={field.label} className="grid grid-cols-3 gap-4 items-center">
                <label className="text-body-md text-on-surface-variant">{field.label}</label>
                <div className="col-span-2">
                  <input
                    type={field.type}
                    defaultValue={field.value}
                    readOnly={field.readonly}
                    className={`w-full bg-surface-container border border-outline-variant rounded-lg px-4 py-2.5 text-body-md text-on-surface outline-none transition-colors ${
                      field.readonly
                        ? "opacity-50 cursor-not-allowed"
                        : "focus:border-primary"
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-end pt-2 border-t border-outline-variant">
            <button className="px-6 py-2.5 bg-primary text-on-primary rounded-lg text-label-md font-bold hover:opacity-90 transition-all">
              Save Changes
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
