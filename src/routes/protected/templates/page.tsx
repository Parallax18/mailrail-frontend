import { useState } from "react"
import { useNavigate } from "react-router"
import { Icon } from "@/components/icons"
import { Add01Icon, Clock01Icon, MoreHorizontalIcon, GridIcon } from "@/components/icons"
import { cn } from "@/lib/utils"

const filterTabs = ["All Templates", "Onboarding", "Marketing", "Transactional", "E-commerce"]

const templates = [
  {
    name: "Welcome Email",
    version: "v2.4.0",
    category: "ONBOARDING",
    categoryClass: "text-tertiary",
    description: "The initial sequence sent to new users after registration.",
    lastEdited: "2h ago",
    preview: (
      <div className="w-full h-full bg-gradient-to-br from-surface-container-high to-surface-container flex items-end p-4">
        <div className="space-y-2 w-full">
          <div className="h-2 bg-primary/30 rounded w-3/4" />
          <div className="h-8 bg-primary/10 border border-primary/20 rounded w-full" />
          <div className="h-2 bg-outline-variant/30 rounded w-1/2" />
        </div>
      </div>
    ),
  },
  {
    name: "Password Reset",
    version: "v1.1.2",
    category: "TRANSACTIONAL",
    categoryClass: "text-on-secondary-container",
    description: "Standard transactional reset link with security warnings.",
    lastEdited: "3d ago",
    preview: (
      <div className="w-full h-full flex items-center justify-center p-8 bg-gradient-to-br from-surface-container-high to-surface-container">
        <div className="w-full h-full border border-dashed border-outline-variant rounded flex items-center justify-center flex-col gap-2">
          <span className="text-outline text-3xl font-mono">🔒</span>
          <span className="text-label-md text-outline">SECURITY FLOW</span>
        </div>
      </div>
    ),
  },
  {
    name: "Monthly Newsletter",
    version: "v5.0.0",
    category: "MARKETING",
    categoryClass: "text-primary",
    description: "Recursive grid layout for product updates and blog posts.",
    lastEdited: "1w ago",
    preview: (
      <div className="w-full h-full flex items-center justify-center p-8 bg-gradient-to-br from-surface-container-high to-surface-container">
        <div className="space-y-3 w-full">
          <div className="h-3 bg-outline-variant/20 rounded w-3/4" />
          <div className="h-16 bg-primary/10 rounded w-full border border-primary/20" />
          <div className="grid grid-cols-2 gap-2">
            <div className="h-10 bg-outline-variant/20 rounded" />
            <div className="h-10 bg-outline-variant/20 rounded" />
          </div>
        </div>
      </div>
    ),
  },
]

const analyticsStats = [
  { label: "Open Rate", value: "24.8%", trend: "↑ 2.1%", trendClass: "text-tertiary" },
  { label: "Click Rate", value: "8.4%", trend: "↑ 0.5%", trendClass: "text-tertiary" },
  { label: "Bounce", value: "0.2%", trend: "Stable", trendClass: "text-on-surface-variant" },
  { label: "Sent", value: "142k", trend: "+6k", trendClass: "text-primary" },
]

export function TemplatesPage() {
  const navigate = useNavigate()
  const [activeFilter, setActiveFilter] = useState("All Templates")

  return (
    <div className="p-6 flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-display leading-none">Templates Gallery</h2>
          <p className="text-body-lg text-on-surface-variant mt-2 max-w-2xl">
            Design, manage, and deploy your automated email sequences with our high-fidelity template engine.
          </p>
        </div>
        <button
          onClick={() => navigate("/templates/new")}
          className="bg-primary text-on-primary text-body-md px-6 py-3 rounded-lg flex items-center gap-2 hover:opacity-90 active:scale-95 transition-all self-start md:self-auto"
        >
          <Icon icon={Add01Icon} size={18} />
          Create New Template
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-4 overflow-x-auto pb-1">
        {filterTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveFilter(tab)}
            className={cn(
              "px-4 py-2 rounded-lg text-label-md whitespace-nowrap transition-colors",
              activeFilter === tab
                ? "bg-secondary-container text-on-secondary-container"
                : "text-on-surface-variant hover:text-on-surface"
            )}
          >
            {tab}
          </button>
        ))}
        <div className="flex-1" />
        <div className="flex items-center gap-2 border border-outline-variant rounded-lg p-1 bg-surface-container-low shrink-0">
          <button className="p-1.5 rounded bg-surface-variant text-primary">
            <Icon icon={GridIcon} size={18} />
          </button>
          <button className="p-1.5 rounded text-on-surface-variant hover:bg-surface-variant">
            <Icon icon={GridIcon} size={18} />
          </button>
        </div>
      </div>

      {/* Template Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {templates.map((template) => (
          <div
            key={template.name}
            className="flex flex-col border border-outline-variant rounded-xl overflow-hidden group cursor-pointer hover:border-primary transition-colors duration-200"
          >
            <div className="aspect-[1.41] relative overflow-hidden bg-surface-container-high">
              {template.preview}
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button className="bg-surface-container-highest/90 backdrop-blur-sm text-on-surface px-4 py-2 rounded-lg text-label-md border border-outline-variant">
                  Preview
                </button>
                <button className="bg-primary/90 backdrop-blur-sm text-on-primary px-4 py-2 rounded-lg text-label-md">
                  Edit
                </button>
              </div>
              <div className="absolute top-3 left-3">
                <span className={cn("px-2 py-1 bg-surface-container-highest/80 backdrop-blur-md rounded text-[10px] font-bold tracking-wider border border-outline-variant", template.categoryClass)}>
                  {template.category}
                </span>
              </div>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-headline-sm text-on-surface">{template.name}</h3>
                  <span className="text-label-md text-outline">{template.version}</span>
                </div>
                <p className="text-body-md text-on-surface-variant line-clamp-2">{template.description}</p>
              </div>
              <div className="mt-4 pt-4 border-t border-outline-variant/30 flex items-center justify-between">
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <Icon icon={Clock01Icon} size={14} />
                  <span className="text-label-md">Edited {template.lastEdited}</span>
                </div>
                <button className="text-on-surface-variant hover:text-on-surface">
                  <Icon icon={MoreHorizontalIcon} size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* New Template Placeholder */}
        <div
          onClick={() => navigate("/templates/new")}
          className="flex flex-col border border-dashed border-outline-variant rounded-xl overflow-hidden group cursor-pointer hover:bg-surface-container-low transition-colors items-center justify-center p-8 gap-4 min-h-[300px]"
        >
          <div className="w-16 h-16 rounded-full border border-dashed border-outline flex items-center justify-center group-hover:scale-110 transition-transform">
            <Icon icon={Add01Icon} size={28} className="text-outline" />
          </div>
          <div className="text-center">
            <h3 className="text-headline-sm text-on-surface-variant">New Template</h3>
            <p className="text-body-md text-outline">Start from a blank canvas</p>
          </div>
        </div>
      </div>

      {/* Deployment Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 border border-outline-variant rounded-xl p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-headline-sm text-on-surface">Deployment Analytics</h4>
            <button className="text-primary text-label-md hover:underline">Full Report</button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {analyticsStats.map((stat) => (
              <div key={stat.label} className="bg-surface-container p-4 rounded-lg border border-outline-variant/50">
                <p className="text-label-md text-on-surface-variant uppercase mb-1">{stat.label}</p>
                <p className="text-headline-lg text-on-surface">{stat.value}</p>
                <span className={cn("text-label-md", stat.trendClass)}>{stat.trend}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-outline-variant rounded-xl p-6 bg-surface-container-low">
          <h4 className="text-label-md text-outline uppercase tracking-widest mb-4">Quick Actions</h4>
          <div className="space-y-3">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-surface-container hover:bg-surface-variant transition-colors text-left">
              <Icon icon={Add01Icon} size={18} className="text-primary" />
              <span className="text-body-md">Import from HTML</span>
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-surface-container hover:bg-surface-variant transition-colors text-left">
              <Icon icon={GridIcon} size={18} className="text-primary" />
              <span className="text-body-md">Browse Template Library</span>
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-surface-container hover:bg-surface-variant transition-colors text-left">
              <Icon icon={Clock01Icon} size={18} className="text-primary" />
              <span className="text-body-md">View Version History</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
